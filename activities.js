const textField = (label, value) => ({label, value});
const choice = (label, options) => ({label, options});
const rows = (headers, body, note) => ({headers, body, note});
const list = (values, max = 18) => integers(values, max);

const activities = {
  box: {
    title: 'Проверка типов до запуска',
    fields: [choice('Тип контейнера', ['String', 'Integer', 'Number']),
      choice('Аргумент set', ['"42"', '42', '3.5'])],
    calculate([type, value]) {
      const actual = {'"42"': 'String', '42': 'Integer', '3.5': 'Double'}[value];
      const accepted = type === actual || type === 'Number' && actual !== 'String';
      return rows(['Выражение', 'Тип аргумента', 'Решение компилятора'],
        [[`Box<${type}>.set(${value})`, actual, accepted ? 'Допустимо' : 'Ошибка типов']],
        'Литералы int и double получают объектные обёртки Integer и Double.');
    }
  },
  comparator: {
    title: 'Как компаратор разрешает ничью',
    fields: [textField('Первая запись: ID и число признаков', 'S-103 128'), textField('Вторая запись: ID и число признаков', 'S-101 128')],
    calculate(input) {
      const [a, b] = input.map(value => {
        const [id, number, extra] = value.trim().split(/\s+/);
        if (!id || !/^\d+$/.test(number) || extra) throw Error('Введи ID и неотрицательное целое через пробел.');
        return {id, n: scalar(number)};
      });
      const primary = Math.sign(a.n - b.n);
      const secondary = javaStringCompare(a.id, b.id);
      const result = primary || secondary;
      return rows(['Шаг', 'Результат'], [
        ['Integer.compare', primary],
        ['Сравнение ID', primary ? 'Не выполняется' : secondary],
        ['Порядок', result < 0 ? a.id + ' раньше ' + b.id : result > 0 ? b.id + ' раньше ' + a.id : 'Ключи равны']
      ], 'Отрицательное значение ставит первый аргумент раньше второго.');
    }
  },
  lazy: {
    title: 'Посмотри, какие элементы успевает обработать Stream',
    fields: [textField('Числа', '1 2 3 4 5 6'),
      choice('Терминальная операция', ['findFirst', 'toList', 'Без терминальной операции'])],
    calculate([input, operation]) {
      const trace = [], result = [];
      if (operation !== 'Без терминальной операции') {
        for (const n of list(input)) {
          if (n % 2 !== 0) { trace.push([n, 'false', '—']); continue; }
          const mapped = n * 10;
          trace.push([n, 'true', mapped]);
          result.push(mapped);
          if (operation === 'findFirst') break;
        }
      }
      return rows(['Число', 'filter: чётное?', 'map: ×10'], trace,
        operation === 'Без терминальной операции' ? 'Ни один элемент не прошёл через лямбды.' :
          operation === 'findFirst' ? (result.length ? 'Optional[' + result[0] + ']' : 'Optional.empty') :
            'Получили [' + result.join(', ') + '].');
    }
  },
  normalize: {
    title: 'Порядок нормализации и distinct',
    fields: [textField('Метки через запятую', ' Cat ,CAT,dog, Dog '),
      choice('Когда убрать повторы?', ['После нормализации', 'Перед нормализацией', 'Не убирать'])],
    calculate([input, mode]) {
      const before = input.split(',');
      const stage = mode === 'Перед нормализацией' ? [...new Set(before)] : before;
      const normalized = stage.map(s => s.trim().toLowerCase());
      const result = (mode === 'После нормализации' ? [...new Set(normalized)] : normalized.slice()).sort(javaStringCompare);
      const display = values => JSON.stringify(values);
      return rows(['Стадия', 'Значения'], [
        ['Исходные метки', display(before)], ['Перед map', display(stage)],
        ['После map', display(normalized)], ['Результат', display(result)]
      ], 'Равенство строк проверяется в том виде, в каком они пришли в distinct.');
    }
  },
  interruption: {
    title: 'Проследи исключение и остановку',
    fields: [choice('Событие', ['Прикладная ошибка в B', 'Клиента прервали на get(A)', 'Задача A игнорирует interrupt'])],
    calculate([mode]) {
      const flow = {
        'Прикладная ошибка в B': [
          ['runTask(B)', 'catch Exception создаёт TaskResult.failure для B.'],
          ['Клиент читает Future', 'get(B) возвращает объект ошибки; A и C сохраняются.'],
          ['Владелец', 'Нормальный выход из processParts, затем shutdown в finally.']
        ],
        'Клиента прервали на get(A)': [
          ['future.get(A)', 'InterruptedException возникает у ожидающего клиента.'],
          ['finally процессора', 'Для ещё незавершённых future запрашивается cancel(true).'],
          ['Владелец', 'Исключение доходит до processParts; пул закрывается его finally.']
        ],
        'Задача A игнорирует interrupt': [
          ['Клиент', 'Получает InterruptedException во время ожидания.'],
          ['future.cancel(true)', 'Запрашивает прерывание рабочего потока и отменяет Future.'],
          ['Прикладной код', 'Может продолжить вычисление, если не реагирует на interrupt.']
        ]
      };
      return rows(['Где', 'Что происходит'], flow[mode], 'Во всех трёх случаях объект Future и сам рабочий поток — разные сущности.');
    }
  },
  race: {
    title: 'Как count++ теряет обновление',
    fields: [choice('Расписание операций', ['Сначала оба чтения', 'Потоки выполняются по очереди', 'Атомарный инкремент'])],
    calculate([mode]) {
      const variants = {
        'Сначала оба чтения': [
          ['A читает 0', 0], ['B читает 0', 0], ['A записывает 1', 1], ['B записывает 1', 1]],
        'Потоки выполняются по очереди': [
          ['A читает 0', 0], ['A записывает 1', 1], ['B читает 1', 1], ['B записывает 2', 2]],
        'Атомарный инкремент': [['A увеличивает целиком', 1], ['B увеличивает целиком', 2]]
      };
      return rows(['Операция', 'Общий count'], variants[mode], 'Две задачи должны увеличить счётчик с 0 до 2.');
    }
  },
  summaries: {
    title: 'Пакет с частичной ошибкой',
    fields: [textField('Части массива через точку с запятой', '2 4; ; -3 0 9')],
    calculate([input]) {
      const parts = input.split(';');
      if (parts.length > 10) throw Error('Укажи до 10 частей.');
      return rows(['Индекс', 'Вход', 'TaskResult'], parts.map((part, i) => {
        try {
          const values = list(part);
          if (!values.length) return [i, '[]', 'Ошибка: пустая часть'];
          const sum = values.reduce((total, n) => total + n, 0);
          return [i, '[' + values + ']', 'sum=' + sum + ', mean=' + Number((sum / values.length).toFixed(4))];
        } catch { return [i, part, 'Ошибка: ожидались целые числа']; }
      }), 'Каждая часть имеет собственную позицию и результат. В этом примере ввод ограничен целыми числами.');
    }
  },
  prefix: {
    title: 'Построй π по частям',
    fields: [textField('Шаблон', 'ababaca')],
    calculate([input]) {
      const p = Array.from(input), pi = Array(p.length).fill(0);
      if (p.length > 16) throw Error('Укажи до 16 символов.');
      const trace = [];
      if (p.length) trace.push([0, p[0], '—', 0]);
      for (let i = 1; i < p.length; i++) {
        let j = pi[i - 1];
        const attempts = [j];
        while (j && p[i] !== p[j]) { j = pi[j - 1]; attempts.push(j); }
        if (p[i] === p[j]) j++;
        pi[i] = j;
        trace.push([i, p.slice(0, i + 1).join(''), attempts.join(' → '), j]);
      }
      return rows(['i', 'Префикс', 'Проверенные длины j', 'π[i]'], trace, 'Итоговая таблица [' + pi.join(', ') + '].');
    }
  },
  rolling: {
    title: 'Посмотри на коллизии скользящего хеша',
    fields: [textField('Текст', 'acdbab'), textField('Шаблон', 'ab'), textField('Модуль', '2')],
    calculate([text, pattern, modulus]) {
      const t = Array.from(text), p = Array.from(pattern), mod = scalar(modulus);
      if (!p.length || p.length > 12 || t.length > 30 || mod < 1) throw Error('Нужны шаблон 1–12 символов, текст до 30 и положительный модуль.');
      const hash = a => a.reduce((h, char) => (h * 256 + char.codePointAt(0)) % mod, 0);
      const target = hash(p), out = [];
      for (let i = 0; i + p.length <= t.length; i++) {
        const slice = t.slice(i, i + p.length), digest = hash(slice);
        const decision = digest !== target ? 'Отброшено по хешу' :
          slice.join('') === pattern ? 'Подтверждённое совпадение' : 'Коллизия';
        out.push([i, slice.join(''), digest, decision]);
      }
      return rows(['Начало', 'Окно', 'Хеш', 'Итог'], out, 'Хеш шаблона = ' + target + '. При mod=1 все хеши равны нулю.');
    }
  },
  distribution: {
    title: 'Сравни две хеш-функции на тех же ключах',
    fields: [textField('Ключи через пробел', 'ant ape arc bat bag bee cat car'),
      textField('Число бакетов', '8')],
    calculate([input, size]) {
      const keys = [...new Set(input.trim().split(/\s+/).filter(Boolean))], n = scalar(size);
      if (keys.length > 24 || n < 1 || n > 24) throw Error('Укажи до 24 ключей и от 1 до 24 бакетов.');
      const poly = Array.from({length: n}, () => []), bad = Array.from({length: n}, () => []);
      for (const key of keys) {
        const h = Array.from(key).reduce((value, char) => (value * 31 + char.codePointAt(0)) % n, 0);
        poly[h].push(key);
        bad[key.codePointAt(0) % n].push(key);
      }
      return rows(['Бакет', 'Полиномиальный', 'По первому символу'],
        poly.map((chain, i) => [i, chain.join(' → ') || '∅', bad[i].join(' → ') || '∅']),
        'Максимальная длина цепочки: ' + Math.max(...poly.map(a => a.length)) + ' и ' + Math.max(...bad.map(a => a.length)) + '. Ёмкость фиксирована.');
    }
  },
  load: {
    title: 'На какой вставке таблица вырастет?',
    fields: [textField('Начальная ёмкость', '4'), textField('Число новых уникальных ключей', '12')],
    calculate([size, inserts]) {
      let capacity = scalar(size);
      const count = scalar(inserts);
      if (capacity < 1 || capacity > 64 || count < 0 || count > 40) throw Error('Ёмкость 1–64, число ключей 0–40.');
      const table = [];
      for (let n = 1; n <= count; n++) {
        const before = capacity;
        if (n / capacity > .75) capacity *= 2;
        table.push([n, (n / before).toFixed(3), before === capacity ? '—' : before + ' → ' + capacity, (n / capacity).toFixed(3)]);
      }
      return rows(['Число ключей', 'α сразу после вставки', 'Рост', 'Итоговый α'], table, 'Равенство α=0,75 не запускает rehash.');
    }
  }
};

Object.assign(activities, {
  invariants: {
    title: 'Проверь чужой результат сортировки',
    fields: [textField('Исходные числа', '3 1 3 3'), textField('Предложенный результат', '1 3')],
    calculate([input, output]) {
      const a = list(input), b = list(output), expected = a.slice().sort((x, y) => x - y);
      const ordered = b.every((n, i) => i === 0 || b[i - 1] <= n);
      const sortedOutput = b.slice().sort((x, y) => x - y);
      const same = expected.length === b.length && expected.every((n, i) => sortedOutput[i] === n);
      const counts = [...new Set([...a, ...b])].sort((x, y) => x - y).map(n =>
        [n, a.filter(v => v === n).length, b.filter(v => v === n).length]);
      return rows(['Значение', 'Кратность во входе', 'Кратность в результате'], counts,
        'Порядок: ' + (ordered ? 'верный' : 'нарушен') + '. Кратности: ' + (same ? 'сохранены' : 'нарушены') +
        '. Эталон: [' + expected.join(', ') + '].');
    }
  },
  partitions: {
    title: 'Сравни цены двух правил выбора опоры',
    fields: [textField('Входные числа', '1 2 3 4 5 6 7 8 9'),
      choice('Опора', ['Первый элемент', 'Средняя позиция'])],
    calculate([input, mode]) {
      const table = [];
      let work = 0, depth = 0;
      function visit(part, level) {
        if (part.length < 2) return;
        const pivot = part[mode === 'Первый элемент' ? 0 : Math.floor(part.length / 2)];
        const left = part.filter(n => n < pivot), right = part.filter(n => n > pivot);
        work += part.length;
        depth = Math.max(depth, level);
        table.push([level, pivot, part.length, left.length, part.length - left.length - right.length, right.length]);
        visit(left, level + 1);
        visit(right, level + 1);
      }
      visit(list(input), 1);
      return rows(['Уровень', 'Опора', 'Размер', 'Меньше', 'Равно', 'Больше'], table,
        'Просмотрено ' + work + ' элементов в разбиениях, высота обработки ' + depth + '. Обе модели сохраняют повторы.');
    }
  },
  paths: {
    title: 'Посчитай стоимость одного поиска в BST',
    fields: [textField('Порядок вставки', '4 2 6 1 3 5 7'), textField('Искомый ключ', '7')],
    calculate([input, key]) {
      let node = makeTree(list(input));
      const target = scalar(key), chain = [];
      while (node) {
        if (node.key === target) { chain.push([node.key, 'Найден']); break; }
        const left = target < node.key;
        chain.push([node.key, left ? 'Влево' : 'Вправо']);
        node = left ? node.left : node.right;
      }
      return rows(['Узел', 'Следующий шаг'], chain,
        'Посещений: ' + chain.length + '. ' + (node ? 'Ключ найден.' : 'Дошли до пустой ссылки.'));
    }
  },
  rotation: {
    title: 'Проиграй четыре случая балансировки AVL',
    fields: [choice('Тип нарушения', ['LL', 'RR', 'LR', 'RL'])],
    calculate([type]) {
      const examples = {
        LL: [['3 →л 2 →л 1', 'Правый поворот вокруг 3', '2; слева 1, справа 3']],
        RR: [['1 →п 2 →п 3', 'Левый поворот вокруг 1', '2; слева 1, справа 3']],
        LR: [['3 →л 1 →п 2', 'Левый поворот вокруг 1, затем правый вокруг 3', '2; слева 1, справа 3']],
        RL: [['1 →п 3 →л 2', 'Правый поворот вокруг 3, затем левый вокруг 1', '2; слева 1, справа 3']]
      };
      return rows(['Перед балансировкой', 'Действие', 'После'], examples[type],
        'Во всех случаях in-order сохраняет [1, 2, 3]. В опыте ДЗ 2 обычное BST эти повороты не выполняет.');
    }
  },
  quality: {
    title: 'Разложи результат детектора на TP, FP и FN',
    fields: [textField('Отмеченные строки', '2 3 7 9'), textField('Эталонные строки', '2 7 8')],
    calculate([detected, reference]) {
      const found = new Set(list(detected)), truth = new Set(list(reference));
      const tp = [...found].filter(i => truth.has(i)), fp = [...found].filter(i => !truth.has(i));
      const fn = [...truth].filter(i => !found.has(i));
      const ratio = (x, y) => y ? (100 * x / y).toFixed(1) + '%' : 'нет знаменателя';
      return rows(['Класс', 'Номера строк', 'Количество'],
        [['TP', tp.join(', ') || '∅', tp.length], ['FP', fp.join(', ') || '∅', fp.length],
          ['FN', fn.join(', ') || '∅', fn.length]],
        'Precision: ' + ratio(tp.length, found.size) + '. Recall: ' + ratio(tp.length, truth.size) + '.');
    }
  },
  frequencies: {
    title: 'Собери частоты по паре «процесс и тип»',
    fields: [textField('События «процесс:тип» через пробел', 'app:login ssh:login app:logout app:login ssh:login')],
    calculate([input]) {
      const parts = input.trim().split(/\s+/).filter(Boolean);
      if (parts.length > 20 || parts.some(value => !/^[^:\s]+:[^:\s]+$/.test(value))) {
        throw Error('Укажи до 20 событий формата «процесс:тип».');
      }
      const freq = new Map(), trace = [];
      for (const [i, part] of parts.entries()) {
        const [process, type] = part.split(':'), previous = freq.get(part) || 0;
        freq.set(part, previous + 1);
        trace.push([i, process, type, previous, previous + 1]);
      }
      return rows(['Строка', 'Процесс', 'Тип', 'Было', 'Стало'], trace, 'Итог: ' +
        [...freq].map(([key, n]) => key + ' → ' + n).join(', ') + '.');
    }
  },
  cosine: {
    title: 'Посчитай косинус по координатам',
    fields: [textField('Запрос: две координаты', '1 1'), textField('Кандидат: две координаты', '2 0')],
    calculate(input) {
      const [a, b] = input.map(value => list(value, 2));
      if (a.length !== 2 || b.length !== 2 || !Math.hypot(...a) || !Math.hypot(...b)) {
        throw Error('Нужны два ненулевых двумерных вектора.');
      }
      const products = a.map((n, i) => n * b[i]), dot = products[0] + products[1];
      const firstNorm = Math.hypot(...a), secondNorm = Math.hypot(...b);
      return rows(['Действие', 'Значение'], [
        ['Произведения координат', products.join(' + ')], ['Скалярное произведение', dot],
        ['Норма запроса', firstNorm.toFixed(5)], ['Норма кандидата', secondNorm.toFixed(5)],
        ['Косинус', (dot / (firstNorm * secondNorm)).toFixed(5)]
      ], 'Умножь координаты попарно, сложи и подели на произведение длин.');
    }
  },
  recall: {
    title: 'Сверь два списка top-k',
    fields: [textField('Точные ID', '4 8 1'), textField('ID из LSH', '8 2')],
    calculate([first, second]) {
      const exact = [...new Set(list(first))], approx = [...new Set(list(second))];
      const hits = exact.filter(id => approx.includes(id));
      return rows(['ID точного ответа', 'Есть в LSH?'], exact.map(id => [id, approx.includes(id) ? 'Да' : 'Нет']),
        exact.length ? 'Recall = ' + hits.length + '/' + exact.length + ' = ' + (100 * hits.length / exact.length).toFixed(1) + '%.' :
          'У пустого точного списка нет знаменателя для доли.');
    }
  }
});

function mountActivity(element, activity) {
  const title = document.createElement('figcaption');
  title.textContent = activity.title;
  const form = document.createElement('form');
  form.className = 'activity-inputs';
  const fields = activity.fields.map(({label, value, options}) => {
    const field = document.createElement('label');
    field.textContent = label;
    const input = document.createElement(options ? 'select' : 'input');
    if (options) {
      for (const option of options) input.add(new Option(option));
    } else {
      input.type = 'text';
      input.value = value;
      input.maxLength = 180;
      input.spellcheck = false;
      input.autocapitalize = 'off';
    }
    field.append(input);
    form.append(field);
    return input;
  });
  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'primary';
  button.textContent = 'Показать результат';
  form.append(button);
  const output = document.createElement('div');
  output.className = 'activity-result';
  output.setAttribute('aria-live', 'polite');
  element.append(title, form, output);

  form.onsubmit = event => {
    event.preventDefault();
    output.replaceChildren();
    try {
      const {headers, body, note} = activity.calculate(fields.map(field => field.value));
      if (body.length) {
        const table = document.createElement('table');
        const head = table.createTHead().insertRow();
        for (const header of headers) {
          const cell = document.createElement('th');
          cell.scope = 'col';
          cell.textContent = header;
          head.append(cell);
        }
        const target = table.createTBody();
        for (const entry of body) {
          const row = target.insertRow();
          for (const value of entry) row.insertCell().textContent = value;
        }
        output.append(table);
      }
      const detail = document.createElement('p');
      detail.textContent = note;
      output.append(detail);
    } catch (error) {
      output.textContent = error.message;
    }
  };
}

document.querySelectorAll('[data-activity]').forEach(element => {
  mountActivity(element, activities[element.dataset.activity]);
});
