function integers(text, max = 14) {
  const values = text.trim() ? text.trim().split(/[\s,]+/).map(Number) : [];
  if (values.length > max || values.some(n => !Number.isSafeInteger(n) || Math.abs(n) > 10000)) {
    throw new Error('Введи до ' + max + ' целых чисел от −10000 до 10000.');
  }
  return values;
}

function twoParts(text) {
  const parts = text.split(';').map(value => value.trim());
  if (parts.length !== 2) throw new Error('Раздели вход и аргумент точкой с запятой.');
  return parts;
}

function scalar(text) {
  const values = integers(text, 1);
  if (!values.length) throw new Error('Укажи одно целое число.');
  return values[0];
}

function sortedInput(values) {
  if (values.some((value, i) => i > 0 && value < values[i - 1])) {
    throw new Error('Введи массив по неубыванию.');
  }
  return values;
}

const traceBuilders = {
  collections(text, mode, frame) {
    const rows = text.trim() ? text.trim().split(/\s+/).map(item => item.split(':')) : [];
    if (rows.length > 12 || rows.some(([id, status, source, n], i) =>
      rows[i].length !== 4 || !id || !source || !['READY', 'NEW', 'REJECT'].includes(status)
        || !/^\d+$/.test(n) || Number(n) <= 0 || Number(n) > 2147483647)) {
      throw new Error('Укажи до 12 записей. Статус READY, NEW или REJECT, число признаков — положительный int.');
    }
    const counts = new Map(), sources = new Set();
    for (const [id, status, source] of rows) {
      counts.set(status, (counts.get(status) || 0) + 1);
      sources.add(source);
      frame('Обработали ' + id, [...counts].map(([key, n]) => key + ' → ' + n),
        'Уникальные источники · ' + [...sources].join(', '));
    }
    const sorted = rows.slice().sort((a, b) => Number(a[3]) - Number(b[3]) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    frame('Сортировка копии по признакам и ID', sorted.map(row => row[0]), 'Порядок исходных ID · ' + rows.map(row => row[0]).join(', '));
  },
  batch(text, mode, frame) {
    const values = integers(text, 10);
    if (values.some(n => n < 1 || n > 20)) throw new Error('Длительность каждой задачи от 1 до 20.');
    const slots = new Array([2, 1, 3][mode]).fill(0);
    const tasks = values.map((n, i) => {
      const slot = slots.indexOf(Math.min(...slots));
      const start = slots[slot], end = start + n;
      slots[slot] = end;
      return {id: String.fromCharCode(65 + i), start, end, slot};
    });
    frame('Отправка', tasks.map(t => 'Future<' + t.id + '>'), 'Слоты моделируют фиксированный пул. Длительности условные.');
    for (const t of tasks.slice().sort((a, b) => a.end - b.end)) {
      frame('Задача ' + t.id + ' завершилась в t=' + t.end,
        tasks.map(task => task.id + ' · поток ' + (task.slot + 1) + ' · ' + task.start + ' → ' + task.end),
        'При одинаковом времени завершения возможна ничья.');
    }
    let time = 0;
    frame('get в порядке входа', tasks.map(t => t.id + ' получен в t=' + (time = Math.max(time, t.end))),
      'Создание всех futures происходит до чтения результатов.');
  },
};

function makeTree(keys) {
  let root = null;
  for (const key of keys) {
    if (!root) { root = {key}; continue; }
    let node = root;
    while (node.key !== key) {
      const side = key < node.key ? 'left' : 'right';
      if (!node[side]) { node[side] = {key}; break; }
      node = node[side];
    }
  }
  return root;
}

function treeRows(root) {
  const rows = [];
  function visit(node, depth) {
    if (!node) return;
    (rows[depth] ??= []).push(node.key + ' [л:' + (node.left?.key ?? '∅') + ', п:' + (node.right?.key ?? '∅') + ']');
    visit(node.left, depth + 1);
    visit(node.right, depth + 1);
  }
  visit(root, 0);
  return rows;
}

Object.assign(traceBuilders, {
  substring(input, mode, frame) {
    const [text, pattern] = twoParts(input);
    const t = Array.from(text), p = Array.from(pattern), n = t.length, m = p.length, found = [];
    if (!m || m > n) { frame('Нет допустимых окон', [], 'Результат [] · сравнений 0.'); return; }
    if (n > 40 || m > 16) throw new Error('Укажи текст до 40 и шаблон до 16 символов.');
    let comparisons = 0;
    if (mode === 0) {
      const pi = Array(m).fill(0);
      for (let i = 1; i < m; i++) {
        let j = pi[i - 1];
        for (;;) {
          comparisons++;
          if (p[i] === p[j]) { j++; break; }
          if (!j) break;
          j = pi[j - 1];
        }
        pi[i] = j;
      }
      frame('Префикс-функция π', pi, 'π[i] — длина собственной границы до индекса i.');
      let j = 0;
      for (let i = 0; i < n; i++) {
        for (;;) {
          comparisons++;
          if (t[i] === p[j]) { j++; break; }
          if (!j) break;
          const previous = j;
          j = pi[j - 1];
          frame('Откат j: ' + previous + ' → ' + j, t, 'Индекс текста не меняется.', [i]);
        }
        if (j === m) {
          found.push(i - j + 1);
          j = pi[j - 1];
        }
        frame('Прочитали символ ' + i, t, 'j=' + j + ' · вхождения [' + found + ']', [i]);
      }
    } else if (mode === 4) {
      const last = new Map(p.map((char, i) => [char, i]));
      const shift = Array(m + 1).fill(0), border = Array(m + 1).fill(0);
      let i = m, j = m + 1;
      border[i] = j;
      while (i > 0) {
        while (j <= m) {
          comparisons++;
          if (p[i - 1] === p[j - 1]) break;
          if (!shift[j]) shift[j] = j - i;
          j = border[j];
        }
        i--; j--;
        border[i] = j;
      }
      j = border[0];
      for (i = 0; i <= m; i++) {
        if (!shift[i]) shift[i] = j;
        if (i === j) j = border[j];
      }
      for (let start = 0; start <= n - m;) {
        j = m - 1;
        while (j >= 0) {
          comparisons++;
          if (t[start + j] !== p[j]) break;
          j--;
        }
        const offset = j < 0 ? shift[0] : Math.max(1, j - (last.get(t[start + j]) ?? -1), shift[j + 1]);
        if (j < 0) found.push(start);
        frame('Окно ' + start, t, (j < 0 ? 'Совпадение' : 'Несовпадение на j=' + j) + ' · сдвиг ' + offset, [start + Math.max(j, 0)]);
        start += offset;
      }
    } else {
      const mod = mode === 3 ? 1n : 1000000007n;
      const base = 256n;
      const code = char => BigInt(char.codePointAt(0));
      const hash = data => data.reduce((h, char) => (h * base + code(char)) % mod, 0n);
      const target = hash(p);
      const high = base ** BigInt(m - 1) % mod;
      let window = hash(t.slice(0, m));
      for (let start = 0; start <= n - m; start++) {
        let same = false;
        const check = mode === 1 || window === target;
        if (check) {
          let j = 0;
          while (j < m) {
            comparisons++;
            if (t[start + j] !== p[j]) break;
            j++;
          }
          same = j === m;
        }
        if (same) found.push(start);
        frame('Окно ' + start, t, check ? (same ? 'Подтверждённое совпадение.' : 'Строки разошлись.') : 'Хеши различаются.',
          Array.from({length: m}, (_, i) => start + i));
        if (start + m < n) window = (((window - code(t[start]) * high) * base + code(t[start + m])) % mod + mod) % mod;
      }
    }
    frame('Все позиции', found, 'Сравнений символов · ' + comparisons);
  },
  hashOps(text, mode, frame) {
    const [size, input] = twoParts(text);
    let capacity = scalar(size), count = 0;
    const commands = input ? input.split(/\s+/) : [];
    if (capacity < 1 || capacity > 16 || commands.length > 14) throw new Error('Ёмкость от 1 до 16, до 14 операций.');
    let buckets = Array.from({length: capacity}, () => []);
    const hash = key => mode ? key.codePointAt(0) % capacity :
      Array.from(key).reduce((h, char) => (h * 31 + char.codePointAt(0)) % capacity, 0);
    function snapshot(title, note) {
      frame(title, buckets.flatMap((bucket, i) => bucket.length ? [i + ': ' + bucket.map(pair => pair.join('=')).join(' → ')] : []),
        'n=' + count + ' · m=' + capacity + ' · α=' + (count / capacity).toFixed(3) + '. ' + note);
    }
    snapshot('Пустая таблица', 'Показаны только непустые бакеты.');
    for (const command of commands) {
      const match = command.match(/^(?:([?-])([^?=\s]+)|([^?=\s]+)=(-?\d+))$/u);
      if (!match) throw new Error('Операция ' + command + ' не распознана.');
      const [, operation, query, insertKey, value] = match;
      const key = query ?? insertKey;
      const index = hash(key), bucket = buckets[index], position = bucket.findIndex(pair => pair[0] === key);
      if (operation === '?') snapshot(command, position < 0 ? 'Ключ отсутствует, возвращается default.' : 'Значение ' + bucket[position][1]);
      else if (operation === '-') {
        if (position < 0) snapshot(command, 'KeyError: ключ отсутствует.');
        else { bucket.splice(position, 1); count--; snapshot(command, 'Удалена одна пара.'); }
      } else {
        if (position >= 0) bucket[position][1] = value;
        else { bucket.push([key, value]); count++; }
        snapshot(command, position >= 0 ? 'Обновление в бакете ' + index : 'Вставка в бакет ' + index);
        if (count / capacity > 0.75) {
          const old = buckets.flat();
          capacity *= 2;
          buckets = Array.from({length: capacity}, () => []);
          for (const pair of old) buckets[hash(pair[0])].push(pair);
          snapshot('Перехеширование', 'Индексы пересчитаны при новой ёмкости.');
        }
      }
    }
  },
  audit(text, mode, frame) {
    const a = integers(text);
    function quick(list, fixed) {
      if (list.length < 2) return list.slice();
      const p = fixed ? list[Math.floor(list.length / 2)] : list[0];
      const low = list.filter(n => n < p), high = list.filter(n => n > p);
      const equal = fixed ? list.filter(n => n === p) : [p];
      frame((fixed ? 'Исправление' : 'Исходник') + ' · опора ' + p,
        ['меньше [' + low + ']', 'равно в результате [' + equal + ']', 'больше [' + high + ']'], 'Выполняем рекурсивно обе крайние части.');
      return [...quick(low, fixed), ...equal, ...quick(high, fixed)];
    }
    const expected = a.slice().sort((x, y) => x - y);
    for (const [label, fixed] of [['Исходник', false], ['Исправление', true]]) {
      const out = quick(a, fixed);
      frame(label + ' · результат', out, 'Ожидалось [' + expected + '] · проверка кратности ' +
        (out.length === expected.length && out.every((n, i) => n === expected[i]) ? 'прошла' : 'не прошла'));
    }
  },
  treeCompare(text, mode, frame) {
    const keys = integers(text);
    for (const [title, order] of [['Введённый порядок', keys], ['Возрастающий порядок', keys.slice().sort((a, b) => a - b)]]) {
      const rows = treeRows(makeTree(order));
      const sum = rows.reduce((total, row, depth) => total + row.length * depth, 0);
      const nodes = rows.flat().length;
      frame(title, rows.map((row, depth) => 'Глубина ' + depth + ' · ' + row.join(', ')),
        'Высота ' + (rows.length - 1) + ' · средняя глубина ' + (nodes ? (sum / nodes).toFixed(3) : '0') + ' · узлов ' + nodes);
    }
  },
  window(text, mode, frame) {
    const [input, count] = twoParts(text);
    const times = sortedInput(integers(input)), threshold = scalar(count);
    if (threshold < 0) throw new Error('Порог должен быть неотрицательным.');
    let right = 0;
    for (let left = 0; left < times.length;) {
      const start = times[left], stop = start + 10;
      while (right < times.length && times[right] < stop) right++;
      const n = right - left;
      frame('Окно [' + start + ', ' + stop + ')', times, 'left=' + left + ' · right=' + right + ' · число строк=' + n +
        (n > threshold ? ' · порог превышен' : ' · порог не превышен'), Array.from({length: n}, (_, i) => left + i));
      while (left < times.length && times[left] === start) left++;
    }
    frame('Проверка границы', times, 'На визуализации одинаковые начала показаны одним кадром; порядок строк сохранён.');
  },
  vectors(text, mode, frame) {
    function normalize(value) {
      const a = integers(value, 2);
      if (a.length !== 2 || !Math.hypot(...a)) throw new Error('Вектор должен содержать две координаты и быть ненулевым.');
      return a.map(x => x / Math.hypot(...a));
    }
    const parts = text.split(';');
    if (parts.length < 2 || parts.length > 11) throw new Error('Укажи запрос и от 1 до 10 вакансий, разделённых точкой с запятой.');
    const q = normalize(parts.shift());
    const planes = [[1, 0], [0, 1], [1, -1]].slice(0, mode + 1);
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
    const signature = v => planes.map(p => Number(dot(v, p) >= 0)).join('');
    const queries = parts.map((value, i) => {
      const vector = normalize(value);
      return {id: i, score: dot(q, vector), bits: signature(vector)};
    });
    const exact = queries.slice().sort((a, b) => b.score - a.score || a.id - b.id).slice(0, 3);
    const qsig = signature(q);
    const approximate = queries.filter(row => row.bits === qsig).sort((a, b) => b.score - a.score || a.id - b.id).slice(0, 3);
    const hits = exact.filter(a => approximate.some(b => a.id === b.id)).length;
    frame('Косинусы и подписи', queries.map(row => row.id + ': ' + row.score.toFixed(3) + ' · ' + row.bits), 'Используем фиксированные нормали для учебного примера.');
    frame('Точный top-3', exact.map(row => row.id), 'Ранжирование по всем векторам.');
    frame('LSH top-3', approximate.map(row => row.id), 'Подпись запроса ' + qsig + ' · recall = ' + hits + '/' + exact.length);
  }
});
