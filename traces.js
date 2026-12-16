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
  pipeline(text, mode, frame) {
    const values = integers(text);
    const kept = values.filter(n => mode === 1 || (mode === 0 ? n >= 100 : n < 100));
    frame('List<Integer>', values, 'Входные элементы перечислены в порядке списка.');
    frame('filter · решение по каждому числу', values.map(n => n + (mode === 1 || (mode === 0 ? n >= 100 : n < 100) ? ' ✓' : ' ×')), 'Условие проверяется для каждого значения.');
    frame('Оставшиеся элементы', kept, 'Терминальная операция агрегирует только эти числа.');
    const sum = kept.reduce((total, n) => total + n, 0);
    frame('average()', kept.length ? [sum + ' / ' + kept.length + ' = ' + sum / kept.length] : ['OptionalDouble.empty'], 'Этот конвейер тренирует изменение фильтра и граничный случай пустого потока.');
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
  complexity(text, mode, frame) {
    const a = integers(text, 12);
    if (mode === 2) {
      if (a.length !== 2 || a[1] < 0 || a[1] > 24) throw new Error('Для степени укажи основание и показатель от 0 до 24.');
      let base = BigInt(a[0]), exp = a[1], result = 1n;
      while (exp > 0) {
        const odd = exp % 2;
        if (odd) result *= base;
        frame('Младший бит ' + odd, ['n=' + exp, 'base=' + base, 'result=' + result], 'Затем возводим base в квадрат и делим n на 2.');
        base *= base;
        exp = Math.floor(exp / 2);
      }
      frame('Результат', [String(result)], 'Одна итерация на разряд показателя.');
    } else if (mode === 1) {
      let sum = 0;
      a.forEach((value, i) => frame('Индекс ' + i, a, 'total = ' + (sum += value), [i]));
      frame('Сумма', [sum], 'Сложений · ' + a.length);
    } else {
      let count = 0, comparisons = 0;
      for (let i = 0; i < a.length; i++) {
        for (let j = i + 1; j < a.length; j++) {
          comparisons++;
          if (a[i] === a[j]) count++;
          frame('Пара (' + i + ', ' + j + ')', a, 'Сравнений ' + comparisons + ' · равных ' + count, [i, j]);
        }
      }
      frame('Итог', [comparisons + ' сравнений', count + ' равных пар'], 'Пары (i,j) с j > i покрывают все различные пары индексов.');
    }
  },
  buffer(text, mode, frame) {
    const count = scalar(text);
    if (count < 0 || count > 24) throw new Error('Укажи количество от 0 до 24.');
    let capacity = 4, copies = 0, shifts = 0;
    const values = [];
    function snapshot(title) {
      frame(title, [...values, ...Array(capacity - values.length).fill('·')],
        'size=' + values.length + ' · capacity=' + capacity + ' · копирований при росте=' + copies + ' · сдвигов=' + shifts);
    }
    snapshot('Пустой массив');
    for (let i = 1; i <= count; i++) {
      if (values.length === capacity) {
        copies += values.length;
        capacity *= 2;
      }
      if (mode) {
        shifts += values.length;
        values.unshift(i);
      } else values.push(i);
      snapshot('Вставили ' + i);
    }
  },
  sorts(text, mode, frame) {
    const a = integers(text, 12).map((key, index) => ({key, label: String.fromCharCode(97 + index)}));
    const show = (title, detail, on = []) => frame(title, a.map(v => v.key + v.label), detail, on);
    const swap = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; };
    let comparisons = 0, moves = 0;
    show('Вход', 'Метка показывает исходную позицию, сравниваются только ключи.');
    if (mode === 0) {
      for (let end = a.length - 1; end > 0; end--) {
        let changed = false;
        for (let i = 0; i < end; i++) {
          comparisons++;
          if (a[i].key > a[i + 1].key) {
            swap(i, i + 1);
            moves++;
            changed = true;
          }
          show('Сравнили соседей', 'Сравнений ' + comparisons + ' · обменов ' + moves, [i, i + 1]);
        }
        if (!changed) break;
      }
    } else if (mode === 1) {
      for (let i = 1; i < a.length; i++) {
        const value = a[i];
        let j = i - 1;
        while (j >= 0) {
          comparisons++;
          if (a[j].key <= value.key) break;
          a[j + 1] = a[j];
          moves++;
          show('Сдвиг вправо', 'Ключ сохранён отдельно: ' + value.key + value.label, [j, j + 1]);
          j--;
        }
        a[j + 1] = value;
        moves++;
        show('Вписали ключ', 'Сравнений ' + comparisons + ' · перемещений ' + moves, [j + 1]);
      }
    } else if (mode === 2) {
      for (let i = 0; i + 1 < a.length; i++) {
        let min = i;
        for (let j = i + 1; j < a.length; j++) {
          comparisons++;
          if (a[j].key < a[min].key) min = j;
          show('Ищем минимум суффикса', 'Текущий минимум в позиции ' + min + ' · сравнений ' + comparisons, [j, min]);
        }
        if (min !== i) { swap(i, min); moves++; }
        show('Зафиксировали позицию ' + i, 'Обменов ' + moves, [i]);
      }
    } else {
      const ranges = [[0, a.length - 1]];
      while (ranges.length) {
        const [lo, hi] = ranges.pop();
        if (lo >= hi) continue;
        const pivot = a[Math.floor((lo + hi) / 2)].key;
        let lt = lo, i = lo, gt = hi;
        while (i <= gt) {
          if (a[i].key < pivot) swap(lt++, i++);
          else if (a[i].key > pivot) swap(i, gt--);
          else i++;
          show('Разбиение, опора ' + pivot, 'lt=' + lt + ' · i=' + i + ' · gt=' + gt + '. Здесь опора фиксирована для воспроизводимости.', [lt, i, gt]);
        }
        const left = [lo, lt - 1], right = [gt + 1, hi];
        if (left[1] - left[0] < right[1] - right[0]) ranges.push(right, left);
        else ranges.push(left, right);
      }
    }
    show('Результат', 'Проверь порядок ключей и относительное положение меток при равных ключах.');
  },
  fastSort(text, mode, frame) {
    const a = integers(text, 12);
    if (a.some(n => n < 0 || n > 999)) throw new Error('Для этого тренажёра ключи от 0 до 999.');
    function mergeSort(list) {
      if (list.length < 2) return list;
      const middle = Math.floor(list.length / 2);
      const left = mergeSort(list.slice(0, middle)), right = mergeSort(list.slice(middle));
      const out = [];
      let i = 0, j = 0;
      while (i < left.length && j < right.length) {
        const value = left[i] <= right[j] ? left[i++] : right[j++];
        out.push(value);
        frame('Слияние: добавили ' + value, out, 'Остатки · [' + left.slice(i) + '] и [' + right.slice(j) + ']');
      }
      return out.concat(left.slice(i), right.slice(j));
    }
    function count(list, range, key, label) {
      const counts = Array(range).fill(0);
      for (const n of list) counts[key(n)]++;
      frame('Частоты · ' + label, counts.flatMap((n, i) => n ? [i + ' → ' + n] : []), 'Нулевые группы пропущены.');
      for (let i = 1; i < range; i++) counts[i] += counts[i - 1];
      const out = Array(list.length);
      for (const n of list.slice().reverse()) {
        const position = --counts[key(n)];
        out[position] = n;
        frame('Записали ' + n + ' в ' + position, Array.from(out, value => value ?? '·'), 'Вход просматривается справа налево.', [position]);
      }
      return out;
    }
    function sift(i, limit) {
      while (2 * i + 1 < limit) {
        let j = 2 * i + 1;
        if (j + 1 < limit && a[j + 1] > a[j]) j++;
        if (a[i] >= a[j]) return;
        [a[i], a[j]] = [a[j], a[i]];
        frame('Просейка', a, 'Больший ребёнок поднялся. Граница кучи ' + limit, [i, j]);
        i = j;
      }
    }
    let out = a;
    if (mode === 0) out = mergeSort(a);
    else if (mode === 1) out = count(a, Math.max(0, ...a) + 1, n => n, 'весь ключ');
    else if (mode === 2) {
      for (let exp = 1; exp <= Math.max(0, ...a); exp *= 10) out = count(out, 10, n => Math.floor(n / exp) % 10, 'разряд ' + exp);
    } else {
      for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) sift(i, a.length);
      for (let j = a.length - 1; j > 0; j--) {
        [a[0], a[j]] = [a[j], a[0]];
        frame('Максимум перемещён в хвост', a, 'Закреплена позиция ' + j, [j]);
        sift(0, j);
      }
    }
    frame('Результат', out, 'Проверь отсортированный порядок и сохранение всех значений.');
  }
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
  treeOps(text, mode, frame) {
    const keys = integers(text);
    if (!keys.length) throw new Error('Введи ключ операции последним.');
    const key = keys.pop();
    let root = makeTree(keys);
    const describe = () => treeRows(root).map((row, i) => i + ': ' + row.join('  '));
    frame('Уровни после вставок', describe(), 'Для узла показаны его левый и правый ребёнок.');
    if (mode === 2) {
      const order = [[], [], []];
      function visit(node) {
        if (!node) return;
        order[0].push(node.key);
        visit(node.left);
        order[1].push(node.key);
        visit(node.right);
        order[2].push(node.key);
      }
      visit(root);
      ['Pre-order', 'In-order', 'Post-order'].forEach((label, i) => frame(label, order[i], 'Позиция корня в порядке обхода меняет результат.'));
      return;
    }
    let node = root, parent;
    while (node) {
      frame('Посетили узел ' + node.key, [node.key], key === node.key ? 'Ключ найден.' : 'Идём ' + (key < node.key ? 'влево.' : 'вправо.'));
      if (key === node.key) break;
      parent = node;
      node = key < node.key ? node.left : node.right;
    }
    if (!node) { frame('Ключ отсутствует', describe(), 'Дошли до пустой ссылки.'); return; }
    if (mode === 1) return;
    if (node.left && node.right) {
      let successor = node.right, previous = node;
      while (successor.left) {
        previous = successor;
        successor = successor.left;
      }
      frame('Преемник ' + successor.key, [node.key, successor.key], 'Заменяем ключ минимумом правого поддерева.');
      node.key = successor.key;
      node = successor;
      parent = previous;
    }
    const child = node.left || node.right;
    if (!parent) root = child;
    else if (parent.left === node) parent.left = child;
    else parent.right = child;
    frame('После удаления', describe(), 'У физически удаляемого узла максимум один ребёнок.');
  },
  lookup(text, mode, frame) {
    const [input, query] = twoParts(text);
    const a = integers(input), key = scalar(query);
    if (mode !== 2) sortedInput(a);
    let lo = 0, hi = a.length - 1, comparisons = 0, found = -1;
    while (lo <= hi) {
      if (mode === 1) {
        comparisons++;
        if (key < a[lo]) break;
        comparisons++;
        if (key > a[hi]) break;
        if (a[lo] === a[hi]) { found = lo; break; }
      }
      const mid = mode === 2 ? lo : mode === 0 ? Math.floor((lo + hi) / 2) :
        lo + Math.floor((key - a[lo]) * (hi - lo) / (a[hi] - a[lo]));
      comparisons++;
      const equal = key === a[mid];
      if (!equal && mode !== 2) comparisons++;
      frame('Проверяем индекс ' + mid, a, 'lo=' + lo + ' · hi=' + hi + ' · ключ=' + key + ' · сравнений=' + comparisons, [mid]);
      if (equal) { found = mid; break; }
      if (mode !== 2 && key < a[mid]) hi = mid - 1;
      else lo = mid + 1;
    }
    frame('Итог поиска', ['Индекс ' + found, 'Сравнений ' + comparisons], found < 0 ? 'Ключ отсутствует.' : 'Значение по индексу равно ключу.');
  },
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
