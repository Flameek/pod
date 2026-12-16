const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

const cells=(a,on=[],off=[])=>'<div class="cells">'+a.map((n,i)=>'<div class="cell '+(on.includes(i)?'on':'')+' '+(off.includes(i)?'off':'')+'">'+escapeHTML(n)+'</div>').join('')+'</div>';
function steps(el,frames){let i=0;el.innerHTML='<div id="frame"></div><div class="demo-controls"><button id="prev">←</button><button id="next" class="primary">Следующий шаг</button><button id="reset">Сначала</button></div>';function draw(){el.querySelector('#frame').innerHTML=frames[i]+'<p class="notice">Шаг '+(i+1)+' / '+frames.length+'</p>';el.querySelector('#prev').disabled=i===0;el.querySelector('#next').disabled=i===frames.length-1}el.querySelector('#prev').onclick=()=>{if(i>0)i--;draw()};el.querySelector('#next').onclick=()=>{if(i<frames.length-1)i++;draw()};el.querySelector('#reset').onclick=()=>{i=0;draw()};draw()}
const demos = {};

demos.javaStack = function (element) {
  const values = [];
  element.innerHTML = `<label>Значение типа Integer <input id="stack-value" type="number" step="1" value="10"></label>
    <div class="demo-controls"><button id="push" class="primary">push</button><button id="peek">peek</button><button id="pop">pop</button></div>
    <div id="stack-view"></div><output aria-live="polite"></output>`;
  const value = element.querySelector('input');
  const output = element.querySelector('output');
  function draw() {
    $('#stack-view').innerHTML = cells(values, values.length ? [values.length - 1] : '') +
      '<p>size = ' + values.length + ' · isEmpty = ' + !values.length + '</p>';
  }
  $('#push').onclick = () => {
    const n = value.valueAsNumber;
    if (!Number.isInteger(n) || n < -2147483648 || n > 2147483647) {
      output.textContent = 'Введи целое число в диапазоне int.';
      return;
    }
    values.push(n);
    output.textContent = 'Добавлено ' + n;
    draw();
  };
  $('#peek').onclick = () => { output.textContent = values.length ? 'peek → ' + values.at(-1) : 'NoSuchElementException'; };
  $('#pop').onclick = () => {
    output.textContent = values.length ? 'pop → ' + values.pop() : 'NoSuchElementException';
    draw();
  };
  draw();
};

const streamOperations = {
  prepareWords: 'Слова · prepareWords',
  filterByStatus: 'Отбор по статусу · filterByStatus',
  normalizedLabels: 'Нормализация · normalizedLabels',
  countBySource: 'Число по источнику · countBySource',
  maxFeatures: 'Максимум · maxFeatures',
  sortedSamples: 'Два ключа сортировки · sortedSamples',
  averageFeaturesBySource: 'Среднее по источнику · averageFeaturesBySource'
};

function javaStringCompare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function readStreamSamples(text) {
  return text.split('\n').filter(line => line.trim()).map((line, i) => {
    const columns = line.split('|');
    const [id, label, source, status, rawCount] = columns;
    const features = Number(rawCount);
    if (columns.length !== 5 || !id.trim() || !label.trim() || !source.trim()
      || !['NEW', 'READY', 'REJECT'].includes(status) || !/^\d+$/.test(rawCount)
      || features < 1 || features > 2147483647) {
      throw new Error('Строка ' + (i + 1) + ': нужны ID, метка, источник, статус и положительное целое число.');
    }
    return {id, label, source, status, features};
  });
}

function javaStreamFrames(operation, input, status) {
  const view = (title, value, note) => [title, value, note];
  if (operation === 'prepareWords') {
    const kept = input.filter(word => word !== '');
    const upper = kept.map(word => word.toUpperCase());
    const sorted = upper.slice().sort((a, b) => a.length - b.length || javaStringCompare(a, b));
    return [
      view('List<String> words', input, 'Пробелы внутри значения видны в кавычках.'),
      view('filter', kept, 'isEmpty проверяет нулевую длину. Строка из пробелов проходит.'),
      view('map', upper, 'Меняем регистр. Пробелы сохраняются.'),
      view('sorted → toList()', sorted, 'Сначала длина, затем строковый порядок. toList собирает результат.')
    ];
  }
  const projects = input.map(({id, label, source, status, features}) =>
    id + ' | ' + JSON.stringify(label) + ' | ' + source + ' | ' + status + ' | ' + features);
  const frames = [view('List<DataSample> samples', projects, 'Исходный порядок наблюдений.')];
  const compare = (a, b) => Math.sign(a.features - b.features) || javaStringCompare(a.id, b.id);

  if (operation === 'filterByStatus') {
    const checks = input.map(item => item.id + ' · ' + item.status + ' == ' + status + ' → ' + (item.status === status));
    const selected = input.filter(item => item.status === status).map(item => item.id);
    frames.push(view('filter(sample → sample.status() == status)', checks, 'Предикат возвращает boolean для каждого наблюдения.'));
    frames.push(view('toList()', selected, 'Показываем ID оставшихся объектов в порядке входа.'));
  } else if (operation === 'normalizedLabels') {
    const labels = input.map(item => item.label.trim().toLowerCase());
    frames.push(view('map → strip + toLowerCase', labels, 'Каждый DataSample превращается в строку.'));
    frames.push(view('sorted → toList()', labels.slice().sort(javaStringCompare), 'Две одинаковые метки сохраняются, потому что distinct отсутствует.'));
  } else if (operation === 'countBySource' || operation === 'averageFeaturesBySource') {
    const groups = new Map();
    for (const item of input) {
      const existing = groups.get(item.source) || [];
      existing.push(item.features);
      groups.set(item.source, existing);
    }
    const show = fn => [...groups.entries()].map(([source, values]) => source + ' → ' + fn(values));
    frames.push(view('groupingBy(DataSample::source, …)', show(values => '[' + values.join(', ') + ']'),
      'Визуализируем принадлежность к группе. Коллектору не требуется создавать такие списки.'));
    const counting = operation === 'countBySource';
    const result = counting ? show(values => values.length + 'L') :
      show(values => String(values.reduce((sum, n) => sum + n, 0) / values.length));
    frames.push(view(counting ? 'counting() · Map<String, Long>' : 'averagingInt() · Map<String, Double>',
      result, 'Порядок вывода групп здесь учебный. Метод не обещает порядок ключей карты.'));
  } else if (operation === 'maxFeatures') {
    let best;
    for (const item of input) {
      const previous = best;
      if (!best || compare(item, best) > 0) best = item;
      frames.push(view('max · очередной кандидат', ['Кандидат: ' + item.id,
        'Прежний максимум: ' + (previous?.id || '∅'), 'Новый максимум: ' + best.id],
      'Сравниваем число признаков. Если они равны, сравниваем ID.'));
    }
    frames.push(view('Optional<DataSample>', [best ? 'Optional[' + best.id + ']' : 'Optional.empty'],
      'Пустой вход даёт пустой Optional.'));
  } else if (operation === 'sortedSamples') {
    frames.push(view('Ключи Comparator', input.map(item => item.id + ' → (' + item.features + ', ' + item.id + ')'),
      'Слева основной числовой ключ, справа дополнительный строковый.'));
    frames.push(view('sorted → toList()', input.slice().sort(compare).map(item => item.id),
      'ID показаны в результирующем порядке. Исходная последовательность остаётся на первом шаге.'));
  }
  return frames;
}

demos.javaStream = function (element) {
  element.innerHTML = `<label class="trace-method">Метод <select id="stream-method">${Object.entries(streamOperations)
    .map(([key, title]) => `<option value="${key}">${escapeHTML(title)}</option>`).join('')}</select></label>
    <div class="practice trace-controls" id="words-input"><label for="stream-words">Слова через запятую</label>
      <input id="stream-words" type="text" value="go,,java,git,api, js " maxlength="160"></div>
    <div class="practice trace-controls" id="samples-input" hidden>
      <label for="stream-samples">Наблюдения в формате «ID | Метка | Источник | Статус | Число признаков»</label>
      <textarea id="stream-samples" rows="4" maxlength="1600" spellcheck="false">S-103| Cat |A|READY|128
S-102|DOG|B|NEW|64
S-101|Cat|A|READY|128</textarea><button id="empty-samples">Очистить вход</button></div>
    <label class="trace-controls" id="status-input" hidden>Искомый статус <select id="stream-status">
      <option>READY</option><option>NEW</option><option>REJECT</option></select></label>
    <div class="demo-controls"><button id="stream-start" class="primary">Построить трассу</button></div>
    <p id="stream-error" role="status"></p><div id="stream-steps"></div>`;
  function run() {
    const operation = $('#stream-method').value;
    $('#words-input').hidden = operation !== 'prepareWords';
    $('#samples-input').hidden = operation === 'prepareWords';
    $('#status-input').hidden = operation !== 'filterByStatus';
    $('#stream-error').textContent = '';
    try {
      const input = operation === 'prepareWords' ? $('#stream-words').value.split(',') :
        readStreamSamples($('#stream-samples').value);
      const frames = javaStreamFrames(operation, input, $('#stream-status').value);
      steps($('#stream-steps'), frames.map(([title, values, note]) =>
        '<h3>' + escapeHTML(title) + '</h3><pre>' + escapeHTML(values.length ? values.map(v =>
          operation === 'prepareWords' ? JSON.stringify(v) : v).join('\n') : '[]') + '</pre><p>' + escapeHTML(note) + '</p>'));
    } catch (error) {
      $('#stream-steps').replaceChildren();
      $('#stream-error').textContent = error.message;
    }
  }
  $('#stream-start').onclick = run;
  $('#stream-method').onchange = run;
  $('#stream-status').onchange = run;
  $('#empty-samples').onclick = () => {
    $('#stream-samples').value = '';
    run();
  };
  run();
};

const readerLabs = {
  'java/1': ['Наблюдения «ID:статус:источник:признаки» через пробел', 'S-103:READY:camera-1:128 S-102:NEW:camera-2:64 S-101:READY:camera-1:128 S-104:REJECT:camera-3:256', 'collections'],
  'java/3': ['Длительности задач A, B, C… через пробел', '5 1 2 3', 'batch', ['2 потока', '1 поток', '3 потока']],
  'siaod/7': ['Текст; шаблон', 'ababab; abab', 'substring', ['КМП', 'Наивный', 'Рабин–Карп', 'Рабин–Карп с mod=1', 'Бойер–Мур']],
  'siaod/8': ['Ёмкость; операции «ключ=число», «?ключ» и «-ключ» через пробел', '2; b=1 d=2 b=7 ?b -d ?d', 'hashOps', ['Полиномиальный хеш', 'Первый символ']],
  'siaod/9': ['Массив для сравнения исходника и исправления', '3 1 3 3', 'audit'],
  'siaod/10': ['Ключи в порядке вставки', '4 2 6 1 3 5 7', 'treeCompare'],
  'siaod/11': ['Отсортированные времена; порог числа событий', '5 5 10 15 15; 2', 'window'],
  'siaod/12': ['Запрос; затем векторы вакансий. В каждом векторе два числа через пробел', '1 1; 2 0; -1 3; 1 1; 0 -2', 'vectors', ['1 гиперплоскость', '2 гиперплоскости', '3 гиперплоскости']],
};

function mountWorkshop(element, lab) {
  const [label, initial, id, options] = lab;
  element.innerHTML = `<form class="workshop-form">
    <label> ${escapeHTML(label)}<input name="input" type="text" maxlength="400" value="${escapeHTML(initial)}" spellcheck="false" autocapitalize="off"></label>
    ${options ? `<label>Режим<select name="mode">${options.map((option, i) => `<option value="${i}">${escapeHTML(option)}</option>`).join('')}</select></label>` : ''}
    <div class="demo-controls"><button class="primary" type="submit">Построить шаги</button><button type="button" data-example>Вернуть пример</button></div>
  </form>
  <p data-trace-error role="status" hidden></p>
  <div data-trace-panel>
    <div class="demo-controls trace-buttons"><button data-prev>Назад</button><button class="primary" data-next>Дальше</button><button data-end>К результату</button></div>
    <div data-trace-frame aria-live="polite"></div>
  </div>`;
  const form = element.querySelector('form');
  const input = form.elements.input;
  const previous = element.querySelector('[data-prev]');
  const next = element.querySelector('[data-next]');
  const end = element.querySelector('[data-end]');
  const panel = element.querySelector('[data-trace-panel]');
  const error = element.querySelector('[data-trace-error]');
  let frames = [], step = 0;
  function show() {
    const {title, values, detail, active} = frames[step];
    const wide = values.some(value => String(value).length > 28);
    element.querySelector('[data-trace-frame]').innerHTML = `<p class="notice">Шаг ${step + 1} из ${frames.length}</p>
      <h3>${escapeHTML(title)}</h3>
      ${wide ? `<ul class="trace-list">${values.map((value, i) =>
        `<li class="${active.includes(i) ? 'active' : ''}">${escapeHTML(value)}</li>`).join('')}</ul>` :
        values.length ? cells(values, active) : '<p class="muted">Пусто</p>'}
      <p>${escapeHTML(detail)}</p>`;
    previous.disabled = step === 0;
    next.disabled = end.disabled = step === frames.length - 1;
  }
  function run() {
    frames = [];
    step = 0;
    try {
      traceBuilders[id](input.value, Number(form.elements.mode?.value || 0), (title, values, detail, active = []) =>
        frames.push({title, values: values.slice(), detail, active: active.slice()}));
      if (!frames.length) throw new Error('Введи данные для трассировки.');
      error.hidden = true;
      panel.hidden = false;
      show();
    } catch (problem) {
      panel.hidden = true;
      error.hidden = false;
      error.textContent = problem.message;
    }
  }
  form.onsubmit = event => { event.preventDefault(); run(); };
  form.elements.mode?.addEventListener('change', run);
  element.querySelector('[data-example]').onclick = () => { input.value = initial; run(); };
  previous.onclick = () => { step--; show(); };
  next.onclick = () => { step++; show(); };
  end.onclick = () => { step = frames.length - 1; show(); };
  run();
}


document.querySelectorAll('[data-lab]').forEach(element => {
  mountWorkshop(element, readerLabs[element.dataset.lab]);
});

const stackDemo = document.querySelector('[data-demo="stack"]');
const streamDemo = document.querySelector('[data-demo="stream"]');
if (stackDemo) demos.javaStack(stackDemo);
if (streamDemo) demos.javaStream(streamDemo);

const oldLessonLinks = {
  '#lesson-6': '#siaod/7', '#lesson-7': '#siaod/8', '#lesson-8': '#siaod/9',
  '#lesson-9': '#siaod/10', '#lesson-10': '#siaod/11', '#lesson-11': '#siaod/12'
};

function bringChapterIntoView() {
  const hash = oldLessonLinks[location.hash] || location.hash;
  const target = document.getElementById(hash.slice(1));
  if (target) target.scrollIntoView({block: 'start'});
}

window.addEventListener('hashchange', bringChapterIntoView);
if (location.hash) requestAnimationFrame(bringChapterIntoView);
