const models = {
  'java/1': {
    title: 'Поля объекта Stack и его список',
    relation: 'В ЛР 6 класс Stack<T> хранит ссылку items на ArrayList<T>. Ячейки показывают содержимое именно одного объекта. Подсветка отмечает вершину, а стрелка связывает объект Stack с его полем.',
    label: 'Команды push:число, peek и pop', input: 'push:10 push:20 peek pop push:30 pop pop pop',
    run(input) {
      const file = 'Stack.java', values = [];
      const result = [flow('Создаём пустой объект', 'Поле items уже ссылается на пустой список.', [{label:'Stack<Integer>', values:['items → ArrayList']}, {label:'ArrayList · размер 0',values:[]}], file, 'private final List<T> items')];
      const commands = input.trim().split(/\s+/).filter(Boolean);
      if (commands.length > 12) throw Error('Укажи до 12 команд.');
      for (const command of commands) {
        const insert = command.match(/^push:(-?\d+)$/);
        const before = values.slice();
        let needle, explanation;
        if (insert) {
          const value = scalar(insert[1]);
          values.push(value);
          needle = 'items.add(value)';
          explanation = 'Новое значение ' + value + ' записано в последний индекс ' + (values.length - 1) + '.';
        } else if (command === 'pop' || command === 'peek') {
          if (!values.length) {
            needle = 'throw new NoSuchElementException';
            explanation = 'Список пуст. Проверка останавливает метод до обращения к индексу −1.';
          } else {
            const value = values.at(-1);
            if (command === 'pop') values.pop();
            needle = command === 'pop' ? 'return items.remove' : 'return items.get';
            explanation = command + ' возвращает ' + value + '. Размер теперь ' + values.length + '.';
          }
        } else throw Error('Команда ' + command + ' не распознана.');
        result.push(flow(command, explanation, [
          {label:'До',values:before,active:[before.length-1]},
          {label:'После',values:values.slice(),active:[values.length-1]}
        ], file, needle));
      }
      return result;
    }
  },
  'java/2': {
    title: 'Как слово проходит через Stream',
    relation: 'В prepareWords исходный список остаётся на месте. Стрелки показывают, какие значения переходят к следующей операции: фильтр отбрасывает пустые, map меняет регистр, sorted меняет порядок.',
    label: 'Слова через запятую, пустое место означает пустую строку', input: 'go,,java,git,api',
    run(input) {
      const words = input.split(',');
      if (words.length > 12) throw Error('Укажи до 12 слов.');
      const frames = javaStreamFrames('prepareWords', words, '');
      const lines = ['return words.stream()', '.filter(word', '.map(word', '.sorted(Comparator'];
      return frames.map(([title, values, note], i) => flow(title, note, frames.slice(0, i+1).map(([label, row]) =>
        ({label, values:row.map(value => JSON.stringify(value))})), 'DataAnalytics.java', lines[i]));
    }
  },
  'java/3': {
    title: 'Задачи, рабочие потоки и выдача',
    relation: 'Каждая полоса — один рабочий поток пула, каждый прямоугольник — задача на отрезке условного времени. Последний шаг показывает, когда клиент сможет получить каждый Future в порядке входа.',
    label: 'Длительности задач A, B, C…', input: '5 1 2', options:['2 потока','1 поток','3 потока'],
    run(input, mode) {
      const durations = integers(input, 8);
      if (!durations.length || durations.some(x => x < 1 || x > 20)) throw Error('Укажи 1–8 длительностей от 1 до 20.');
      const slots = new Array([2,1,3][mode]).fill(0);
      const tasks = durations.map((duration, i) => {
        const slot = slots.indexOf(Math.min(...slots)), start = slots[slot], end = start + duration;
        slots[slot] = end;
        return {id:String.fromCharCode(65+i), slot, start, end};
      });
      const file = 'BatchProcessor.java';
      const chart = (title, explain, needle, time) => ({title, explain, file, needle, timeline:tasks, slots:slots.length, time});
      const result = [chart('Отправка задач', 'Все задачи отправлены по порядку. Свободные потоки начинают работу.', 'futures.add(executor.submit(task))', 0)];
      for (const end of [...new Set(tasks.map(task => task.end))].sort((a,b)=>a-b)) {
        const finished = tasks.filter(task=>task.end===end).map(task=>task.id).join(', ');
        result.push(chart('В момент ' + end + ' готово: ' + finished, 'Рабочий поток освободился. Итоговый список заполняет вызывающий поток, проходящий по futures.', 'results.add(future.get())', end));
      }
      let time = 0;
      const reads = tasks.map(task => task.id + ' в t=' + (time=Math.max(time, task.end)));
      result.push(chart('Выдача: ' + reads.join(', '), 'Каждый вызов get ждёт, если следующий по входу результат ещё не готов.', 'results.add(future.get())', time));
      return result;
    }
  },
  'siaod/7': {
    title: 'Текст, шаблон и граница КМП',
    relation: 'Строка текста изображена ячейками. Лаймовая ячейка — текущий символ текста. Строка π хранит, сколько символов можно оставить совпавшими после отката j.',
    label: 'Текст и шаблон через точку с запятой', input: 'ababab; abab',
    run(input) {
      const [text, pattern] = twoParts(input);
      const result = []; let pi = [], hits = "";
      traceBuilders.substring(input, 0, (title, values, note, active = []) => {
        if (title.startsWith('Префикс')) pi = values.slice();
        const final = title === 'Все позиции';
        const groups = [{label:'Текст', values:Array.from(text), active:final ? values : active},
          {label:'Шаблон',values:Array.from(pattern)}, {label:'π',values:pi}];
        if (final) groups.push({label:'Индексы вхождений',values});
        const currentHits = note.match(/вхождения \[([^\]]*)\]/)?.[1];
        const newHit = !!currentHits && currentHits !== hits;
        if (currentHits != null) hits = currentHits;
        result.push(flow(title, note, groups, 'lab07-substring-search-completed.py',
          title.startsWith('Префикс') ? 'pi[i] = j' : title.startsWith('Откат') ? 'j = pi[j - 1]' :
          newHit ? 'occurrences.append(i - j + 1)' : final ? 'return occurrences, comparisons' : 'if char == pattern[j]'));
      });
      return result;
    }
  },
  'siaod/8': {
    title: 'Ключи внутри бакетов и перенос при росте',
    relation: 'Прямоугольник слева обозначает номер бакета. Справа — цепочка его пар. В ЛР 8 рост меняет число бакетов и поэтому может изменить индекс того же ключа.',
    label:'Ёмкость; команды ключ=число, ?ключ, -ключ', input:'2; b=1 d=2 b=7 ?b -d ?d',
    run(input) {
      return fromTrace('hashOps', input, (title, values, note) => {
        const groups = values.map(value => {
          const [index, chain] = String(value).split(': ');
          return {label:'Бакет ' + index, values:chain.split(' → ')};
        });
        return flow(title, note + ' Пустые бакеты не показаны.', groups, 'lab08-hash-table-completed.py',
          title === 'Перехеширование' ? 'self._buckets[self._bucket_index(key)].append' :
          title === 'Пустая таблица' ? 'self._buckets: list' :
          title.startsWith('?') ? (note.includes('отсутствует') ? 'return default' : 'return value') :
          title.startsWith('-') ? (note.includes('KeyError') ? 'raise KeyError(key)' : 'del bucket[i]') :
          note.includes('Обновление') ? 'bucket[i] = (key, value)' : 'bucket.append((key, value))', 'parallel');
      });
    }
  },
  'siaod/9': {
    title: 'Опора и три ветки QuickSort',
    relation: 'В ДЗ 1 обе версии проверяют на одинаковом входе. Схема показывает группы относительно опоры. Посмотри, сколько элементов лежит в средней ветке исходника и после исправления.',
    label:'Числа массива', input:'3 1 3 3',
    run(input) {
      return fromTrace('audit', input, (title, values, note) => {
        const original = title.startsWith('Исходник');
        const groups = title.endsWith('результат') ? [{label:'Выходной массив', values}] : values.map(value => ({
          label:String(value).split(' [')[0],
          values:String(value).match(/\[(.*)\]/)?.[1].split(',').filter(Boolean) || []
        }));
        return flow(title, note, groups, original ? 'dz01-ai-code.py' : 'solution.py',
          original ? 'return quicksort(smaller)' : 'return quicksort(less)', 'branch');
      });
    }
  },
  'siaod/10': {
    title: 'Куда указывает каждый ребёнок BST',
    relation: 'Стрелка — сохранённая ссылка left или right, а не просто соседство на рисунке. Лаймовый узел сейчас сравнивается с новым ключом. ДЗ 2 измеряет форму дерева, которую создают именно эти присваивания.',
    label:'Порядок вставки ключей', input:'8 3 10 6', options:['Введённый порядок','По возрастанию','По убыванию'],
    run(input, mode) {
      const keys = integers(input, 10);
      if (mode) keys.sort((a,b)=>mode===1?a-b:b-a);
      let root = null;
      const result = [];
      const file = 'bst.py';
      const add = (title, explain, needle, active) => result.push({title, explain, file, needle,
        tree:root ? JSON.parse(JSON.stringify(root)) : null, active});
      add('Пустое дерево','BST хранит корень. Пока в root записано None.','self.root: Node | None = None',null);
      for (const key of keys) {
        if (!root) {
          root = {key};
          add('Корень ' + key, 'Первый объект Node получает две пустые ссылки. BST сохраняет ссылку на него в root.', 'self.root = Node(key)', key);
          continue;
        }
        let node = root;
        for (;;) {
          if (node.key === key) {
            add('Ключ ' + key + ' уже есть', 'Равенство останавливает цикл. Ещё один объект с тем же ключом не создаётся.', 'while node.key != key', node.key);
            break;
          }
          const side = key < node.key ? 'left' : 'right';
          const word = side === 'left' ? 'влево' : 'вправо';
          add(key + (side === 'left' ? ' < ' : ' > ') + node.key + ' · ' + word,
            node[side] ? 'Ссылка ' + side + ' указывает на ' + node[side].key + '. Следующая проверка будет там.' :
              'В поле ' + side + ' пока None. Здесь можно присоединить ребёнка.',
            node[side] ? 'node = node.' + side : 'if node.' + side + ' is None:', node.key);
          if (!node[side]) {
            node[side] = {key};
            add('Появился узел ' + key, 'Поле ' + side + ' объекта ' + node.key + ' теперь хранит ссылку на новый объект.', 'node.' + side + ' = Node(key)', key);
            break;
          }
          node = node[side];
        }
      }
      const levels = treeRows(root);
      add('Глубины готовы для измерения', 'Высота в рёбрах: ' + (levels.length - 1) + '. В solution.py metrics передаёт ребёнку глубину родителя плюс один.',
        'def height', null);
      const measure = result.at(-1);
      measure.file = 'solution.py';
      measure.needle = 'node,d=stack.pop()';
      return result;
    }
  },
  'siaod/11': {
    title: 'Как два указателя ограничивают окно',
    relation: 'Каждая ячейка — отдельная строка журнала с выбранным типом события. Даже при равном времени это разные записи. Лаймовые ячейки попали в полуинтервал, правая граница исключена.',
    label:'Времена по возрастанию; порог', input:'5 5 10 15 15; 2',
    run(input) {
      return fromTrace('window', input, (title, values, note, active) =>
        flow(title, note, [{label:'Строки: время события',values,active}], 'solution.py',
          title.startsWith('Окно') ? 'while j<len(selected)' : 'return out,selected'));
    }
  },
  'siaod/12': {
    title: 'От координат до кандидатов и recall',
    relation: 'В ДЗ 4 подпись выбирает корзину кандидатов. Точный поиск оценивает все вакансии, а LSH сравнивает только выбранные. В схеме ID — индекс строки во входе.',
    label:'Запрос; затем пары координат вакансий', input:'1 1; 2 0; -1 3; 1 1', options:['1 плоскость','2 плоскости','3 плоскости'],
    run(input, mode) {
      const result = [];
      traceBuilders.vectors(input, mode, (title, values, note) => result.push(flow(title, note,
        [{label:'Входные векторы',values:input.split(';').map(x=>x.trim())}, {label:title, values}], 'solution.py',
        title.startsWith('Косинусы') ? 'bits=(planes@v>=0)' : title.startsWith('Точный') ? 'scores=base[ids]@q' : 'def candidates(q)')));
      return result;
    }
  },
};

function flow(title, explain, groups, file, needle, layout = 'flow') {
  return {title, explain, groups, file, needle, layout};
}

function fromTrace(builder, text, transform) {
  const result = [];
  traceBuilders[builder](text, 0, (title, values, note, active = []) => {
    result.push(transform(title, values, note, active));
  });
  return result;
}

function treePicture(root, active) {
  if (!root) return '<div class="diagram-empty">root → None</div>';
  const positioned = [];
  let depth = 0;
  function place(node, level) {
    if (!node) return null;
    const left = place(node.left, level + 1);
    const item = {key:node.key, x:32 + positioned.length * 52, y:38 + level * 63, left};
    positioned.push(item);
    depth = Math.max(depth, level);
    item.right = place(node.right, level + 1);
    return item;
  }
  place(root, 0);
  const links = positioned.flatMap(parent => [parent.left, parent.right].map((child, right) => {
    if (!child) return '';
    const x = (parent.x + child.x) / 2, y = (parent.y + child.y) / 2;
    return `<path class="tree-link" marker-end="url(#bst-arrow)" d="M${parent.x} ${parent.y + 19} L${child.x} ${child.y - 20}"/>
      <text class="tree-label" x="${x}" y="${y - 2}">${right ? 'R' : 'L'}</text>`;
  })).join('');
  const nodes = positioned.map(({key,x,y}) => `<g class="tree-node ${key === active ? 'current' : ''}">
    <circle cx="${x}" cy="${y}" r="18"/><text x="${x}" y="${y}">${key}</text></g>`).join('');
  const width = Math.max(220, positioned.length * 52 + 16), height = 72 + depth * 63;
  return `<div class="diagram-canvas"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Дерево. L — левый ребёнок, R — правый."><defs><marker id="bst-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="currentColor"/></marker></defs>${links}${nodes}</svg></div>
    <p class="diagram-legend">L — ссылка left. R — ссылка right. Лайм — текущий узел.</p>`;
}

function timelinePicture({timeline, slots, time}) {
  const end = Math.max(...timeline.map(task=>task.end));
  const scale = 275 / end;
  const x = t => 55 + t * scale;
  const height = 37 + slots * 46;
  const lanes = Array.from({length:slots}, (_,i) => `<text class="time-label" x="5" y="${36+i*46}">Поток ${i+1}</text>
    <path class="tree-link" d="M55 ${33+i*46} H330"/>`).join('');
  const rects = timeline.map(task => `<g class="timeline-task ${task.end <= time ? 'current' : ''}">
    <rect x="${x(task.start)}" y="${19+task.slot*46}" width="${Math.max(3, (task.end-task.start)*scale-2)}" height="27" rx="3"/>
    <text x="${x(task.start)+(task.end-task.start)*scale/2}" y="${33+task.slot*46}">${task.id}</text></g>`).join('');
  return `<div class="diagram-canvas"><svg viewBox="0 0 345 ${height}" role="img" aria-label="Временная шкала задач на потоках">
    ${lanes}${rects}<path class="time-marker" d="M${x(time)} 9 V${height-16}"/><text class="time-label" x="${x(time)-8}" y="${height-2}">t=${time}</text>
    </svg></div><p class="diagram-legend">Горизонталь — время. Лаймовая задача уже завершилась. Пунктир — текущий момент.</p>`;
}

function flowPicture({groups, layout}) {
  const branch = layout === 'branch' && groups.length > 1;
  const blocks = groups.map(group => `<div class="flow-block">
    <strong>${escapeHTML(group.label)}</strong>
    ${group.values.length ? cells(group.values, group.active || []) : '<span class="flow-empty">∅</span>'}
    </div>`).join('');
  return `<div class="flow-picture ${branch ? 'branch' : layout === 'parallel' ? 'parallel' : 'serial'}">
    ${branch ? '<div class="flow-root">Разбиение относительно опоры</div>' : ''}${blocks}</div>`;
}

function findLine(key, fileName, needle) {
  const files = sourceBook[key];
  const file = files.find(item => item.name === fileName);
  if (!file) return null;
  let index = file.rows.findIndex(([line]) => needle && line.includes(needle));
  if (fileName.startsWith('lab07-') && needle) {
    const start = needle.includes('pi[i]') ? 60 : 77;
    const tail = file.rows.findIndex(([line], i) => i >= start && line.includes(needle));
    if (tail >= 0) index = tail;
  }
  return index < 0 ? null : {file, index, line:file.rows[index][0], note:file.rows[index][1]};
}

function proseNote(value) {
  return escapeHTML(value).replace(/`([^`]+)`/g, '<code>$1</code>');
}

const presets = {
  'java/1': [['Два значения', 'push:10 push:20 peek pop'], ['Пустой стек', 'pop']],
  'java/2': [['Разная длина', 'go,,java,git,api'], ['Только пустая строка', '']],
  'java/3': [['Быстрые B и C', '5 1 2'], ['Долгая B', '1 6 2']],
  'siaod/7': [['Перекрытия', 'ababab; abab'], ['Много повторов', 'aaaaaa; aaa']],
  'siaod/8': [['Рост таблицы', '2; b=1 d=2 b=7 ?b -d ?d'], ['Коллизия', '4; a=1 e=2 ?e']],
  'siaod/9': [['Повторы опоры', '3 1 3 3'], ['Без повторов', '3 1 4 2']],
  'siaod/10': [['Ветвистое дерево', '8 3 10 6'], ['Цепочка', '3 6 8 10']],
  'siaod/11': [['Есть всплеск', '5 5 10 15 15; 2'], ['Ровно порог', '5 5 15 15; 2']],
  'siaod/12': [['Теряется сосед', '1 1; 2 0; -1 3; 1 1'], ['Все в одном бакете', '1 1; 2 0; 1 2; 1 1']]
};

function mountDiagram(element) {
  const key = element.dataset.diagram, model = models[key];
  element.innerHTML = `<h3>${escapeHTML(model.title)}</h3><p>${escapeHTML(model.relation)}</p>
    <div class="diagram-examples" aria-label="Готовые примеры">${presets[key].map(([label],i)=>`<button data-diagram-example="${i}">${escapeHTML(label)}</button>`).join('')}</div>
    ${key === 'java/1' ? `<form class="stack-actions"><label>Число для стека<input name="stack-value" type="number" step="1" value="10"></label>
      <div class="demo-controls"><button type="submit" class="primary">Положить</button>
      <button type="button" data-stack-command="peek">Посмотреть верхнее</button>
      <button type="button" data-stack-command="pop">Снять верхнее</button></div></form>` : ''}
    <details class="diagram-input"><summary>Ввести свои данные</summary><form class="diagram-form"><label>${escapeHTML(model.label)}
      <input name="input" type="text" maxlength="160" value="${escapeHTML(model.input)}" spellcheck="false" autocapitalize="off"></label>
      ${model.options ? `<label>Вариант<select name="mode">${model.options.map((option,i)=>`<option value="${i}">${escapeHTML(option)}</option>`).join('')}</select></label>` : ''}
      <button class="primary" type="submit">Построить схему</button>
    </form></details>
    <p data-diagram-error role="status" hidden></p>
    <div data-diagram-panel>
      <div class="diagram-playback"><div class="demo-controls"><button data-diagram-prev>Назад</button><button class="primary" data-diagram-next>Дальше</button><button data-diagram-reset>Сначала</button></div>
        <label class="step-scrubber"><span data-diagram-position>Шаг 1</span><input data-diagram-seek type="range" min="0" max="0" value="0" aria-label="Шаг схемы"></label>
      </div>
      <div data-diagram-frame aria-live="polite"></div>
    </div>`;
  const form = element.querySelector('.diagram-form');
  const error = element.querySelector('[data-diagram-error]');
  const frame = element.querySelector('[data-diagram-frame]');
  const panel = element.querySelector('[data-diagram-panel]');
  const prev = element.querySelector('[data-diagram-prev]'), next = element.querySelector('[data-diagram-next]');
  const scrubber = element.querySelector('[data-diagram-seek]');
  const position = element.querySelector('[data-diagram-position]');
  let frames = [], index = 0;
  function show() {
    const state = frames[index];
    const reference = findLine(key, state.file, state.needle);
    const picture = 'tree' in state ? treePicture(state.tree, state.active) :
      state.timeline ? timelinePicture(state) : flowPicture(state);
    frame.innerHTML = `<div class="diagram-state"><h4>${escapeHTML(state.title)}</h4>${picture}<p>${escapeHTML(state.explain)}</p></div>
      ${reference ? `<div class="diagram-source"><span>${escapeHTML(reference.file.name)} · строка ${reference.index + 1}</span>
      <pre><code>${escapeHTML(reference.line.trim())}</code></pre><p>${proseNote(reference.note)}</p>
      <button data-open-line>Открыть файл на этой строке</button></div>` : ''}`;
    frame.querySelector('[data-open-line]')?.addEventListener('click', () => openSourceAt(key, reference.file.name, reference.index + 1));
    const stepLabel = 'Шаг ' + (index + 1) + ' из ' + frames.length;
    position.textContent = stepLabel;
    scrubber.max = frames.length - 1;
    scrubber.value = index;
    scrubber.setAttribute('aria-valuetext', stepLabel);
    scrubber.disabled = frames.length < 2;
    prev.disabled = index === 0;
    next.disabled = index === frames.length - 1;
  }
  function run(atEnd = false) {
    try {
      frames = model.run(form.elements.input.value, Number(form.elements.mode?.value || 0));
      index = atEnd ? frames.length - 1 : 0;
      panel.hidden = false;
      error.hidden = true;
      show();
    } catch (problem) {
      panel.hidden = true;
      error.hidden = false;
      error.textContent = problem.message;
    }
  }
  form.onsubmit = event => {event.preventDefault(); run();};
  form.elements.mode?.addEventListener('change', () => run());
  element.querySelectorAll('[data-diagram-example]').forEach(button => button.onclick = () => {
    form.elements.input.value = presets[key][Number(button.dataset.diagramExample)][1];
    if (form.elements.mode) form.elements.mode.value = 0;
    run();
  });
  const stack = element.querySelector('.stack-actions');
  if (stack) {
    function applyCommand(command) {
      const current = form.elements.input.value.trim().split(/\s+/).filter(Boolean).slice(0, index);
      if (current.length >= 12) {
        error.textContent = 'Пример заполнен. Нажми «Сначала», чтобы начать с пустого стека.';
        error.hidden = false;
        return;
      }
      form.elements.input.value = [...current, command].join(' ');
      run(true);
    }
    stack.onsubmit = event => {
      event.preventDefault();
      applyCommand('push:' + stack.elements['stack-value'].value);
    };
    stack.querySelectorAll('[data-stack-command]').forEach(button => button.onclick = () => applyCommand(button.dataset.stackCommand));
  }
  scrubber.oninput = () => {index = scrubber.valueAsNumber; show();};
  prev.onclick = () => {index--;show();};
  next.onclick = () => {index++;show();};
  element.querySelector('[data-diagram-reset]').onclick = () => {index=0;show();};
  element.addEventListener('pod-lesson-step', event => {
    form.elements.input.value = model.input;
    if (form.elements.mode) form.elements.mode.value = 0;
    run();
    if (frames.length && !panel.hidden) {
      index = Math.min(Math.max(0, event.detail), frames.length - 1);
      show();
    }
  });
  run();
}
