const workMaps = {
  'java/1': ['Box.java', [
    ['Тип и состояние','Box<T> и Stack<T> дают два примера параметра типа. Первый объект хранит одно поле value, второй хранит последовательность в поле items. Параметр T связывает вход, поле и тип результата.'],
    ['Модель данных','DataSample.java описывает отдельное наблюдение. Конструктор принимает ID, метку, источник, число признаков и статус. SampleStatus.java задаёт допустимые состояния.'],
    ['Аналитика','SampleAnalytics.java получает список таких наблюдений. Он распределяет работу между Map для счётчиков, Set для уникальных источников и List для упорядоченной копии. SampleComparator.java задаёт два ключа сортировки.'],
    ['Проверка','BoxTest, StackTest и SampleAnalyticsTest проверяют области отдельно: работу с разными типами, LIFO и пустой стек, а затем подсчёт, порядок и неизменность входа.']
  ]],
  'java/2': ['DataAnalytics.java', [
    ['Объекты до конвейера','DataSample.java — запись с фиксированными компонентами. Статус берётся из SampleStatus.java. Методы аналитики читают поля уже проверенных объектов.'],
    ['Строковые операции','prepareWords тренирует filter, map и два ключа sorted. normalizedLabels делает аналогичное преобразование уже внутри наблюдений: извлекает строку, снимает пробелы, меняет регистр.'],
    ['Объекты и группы','filterByStatus оставляет DataSample. countBySource и averageFeaturesBySource выбирают один ключ группы, но разные накопители. maxFeatures и sortedSamples используют похожий компаратор, но разные терминальные операции.'],
    ['Контрольные входы','DataAnalyticsTest даёт пустой и одноэлементный входы, записи с равным числом признаков и одинаковые источники. По каждому тесту можно увидеть, какой порядок или тип результата проверяется.']
  ]],
  'java/3': ['BatchProcessor.java', [
    ['Как описана задача','TaskFunction<T,R> задаёт одно действие над входом T. TaskResult<R> сообщает позицию, значение или ошибку. Это слой прикладной логики.'],
    ['Кто запускает и собирает','BatchProcessor.java использует одну функцию runTask в двух версиях. Последовательная сразу вызывает её, конкурентная передаёт Callable пулу и сохраняет Future. Порядок ответа определяется списком futures.'],
    ['Кто владеет ресурсом','BatchDemo.java создаёт пул, передаёт его в процессор и закрывает. Там же функция summarize задаёт реальное вычисление, позволяющее увидеть успех и отказ на соседних позициях.'],
    ['Как проверяется конкуренция','BatchProcessorTest.java отдельно проверяет пустой вход, локальную ошибку, обратный порядок завершения и прерывание клиента. Защёлка управляет порядком событий, поэтому случайные задержки машины не определяют исход теста.']
  ]],
  'siaod/7': ['lab07-substring-search-completed.py', [
    ['Общий договор','Все четыре поиска получают текст и шаблон, возвращают список начал и число сравнений. Одна форма ответа позволяет проверять алгоритмы на одинаковых входах.'],
    ['Четыре пути','Наивный проверяет каждое окно. КМП использует π. Рабин–Карп экономит проверки символов за счёт хеша. Бойер–Мур двигает окно по двум таблицам. Их вспомогательные функции строятся до основной петли соответствующего поиска.'],
    ['Верификация','reference_occurrences строит эталон через str.find. self_check сверяет ответ на граничных и типовых случаях. В main добавлены принудительные коллизии и случайные строки с Unicode.'],
    ['Эксперимент','Последние функции создают тексты двух типов, подбирают длины шаблонов, делают прогрев и повторы, сохраняют замеры. Этот код отвечает на вопрос о времени, а не определяет, где найден шаблон.']
  ]],
  'siaod/8': ['lab08-hash-table-completed.py', [
    ['Состояние объекта','HashTable хранит свой массив бакетов, число пар, функцию хеширования и порог загрузки. У каждого объекта таблицы свои цепочки. Ключ определяет бакет, а равенство строк определяет пару внутри цепочки.'],
    ['Операции','put создаёт пару или обновляет её. get ищет значение. delete убирает пару и уменьшает размер. _rehash меняет ёмкость, переносит пары и сохраняет число ключей.'],
    ['Условия корректности','check_invariants проверяет положение, уникальность и счётчик. В self_check таблица сравнивается с привычным dict. Это проверяет именно поведение операций, а не совпадение внутреннего устройства.'],
    ['Два эксперимента','chain_length_experiment сравнивает плохой и полиномиальный хеш на одних ключах. run_benchmarks сравнивает get, обновление и вставки на разных загрузках. main запускает проверки и передаёт seed эксперимента.']
  ]],
  'siaod/9': ['solution.py', [
    ['Исходная программа','dz01-ai-code.py заявляет быстрое корректное поведение. Её функция нужна как объект проверки. Исходник хранится отдельно, чтобы его результаты можно было воспроизвести.'],
    ['Исправленная версия','В solution.py quicksort сохраняет группу равных значений и меняет правило выбора опоры. Это исправляет потерю повторов и снижает деградацию на прямом и обратном вводе.'],
    ['Контракт и эксперимент','verify передаёт каждой версии одинаковые входы. Он отдельно смотрит порядок, кратности, эталон и исходный список. bench измеряет оба решения на нескольких размерах и учитывает RecursionError.']
  ]],
  'siaod/10': ['solution.py', [
    ['Структура из ЛР 5','У каждого Node есть key, left и right. BST хранит root, методы прохода следуют по этим ссылкам. ДЗ 2 переиспользует готовый класс дерева, поэтому его исходник тоже включён в разбор.'],
    ['Измерение формы','metrics собирает максимум, сумму глубин и число узлов за один DFS. inorder даёт независимую проверку набора и порядка ключей. build связывает эксперимент с операцией insert исходного класса.'],
    ['Сравнение порядков','main строит из одинаковых диапазонов случайный и возрастающий варианты. Для цепи сравнивает с формулами, затем записывает высоту, глубины и время запроса. Внутренний run прогоняет выбранные ключи.']
  ]],
  'siaod/11': ['solution.py', [
    ['Откуда вход','Из CSV читаются время, процесс, тип и описание. Временная метка нужна для окна, процесс и тип образуют ключ частот, описание используется при поиске подстрок.'],
    ['Три пути обработки','frequencies вызывает HashTable из ЛР 8. windows и burst_lines отмечают всплески и сохраняют исходные номера строк. signatures вызывает kmp_search из ЛР 7. Разбор обеих зависимостей доступен в соответствующих главах.'],
    ['Проверка и отчёт','main проверяет упорядоченность времени, пересчитывает частоты через Counter, сравнивает окна с наивным вариантом и сигнатуры со str.find. Истина из файла генератора открывается после поиска и нужна для TP, FP и FN.']
  ]],
  'siaod/12': ['solution.py', [
    ['Откуда берутся числа','load читает ID и координаты из CSV. normalize делает длины равными 1, чтобы top вычислял косинус обычным произведением. Точная выдача используется как эталон для recall.'],
    ['Как строится индекс','sign считает стороны гиперплоскостей, index складывает индексы с одной подписью под одним ключом. Для этой карты берётся HashTable из ЛР 8. Коллизия ключей таблицы и равенство подписи — разные уровни работы.'],
    ['Как сравниваются методы','main строит индексы для нескольких значений m. Каждый режим использует тот же запрос и точную оценку внутри выбранного набора. В таблицу попадают время, полнота, количество кандидатов и отдельная метрика по разметке.']
  ]],
};

const testPurposes = {
  'BoxTest.java': 'Проверяет одну и ту же коробку со строками и целыми числами, включая замену значения.',
  'StackTest.java': 'Проверяет, что стек снимает последнего добавленного и одинаково работает с разными типами.',
  'SampleAnalyticsTest.java': 'Сверяет счётчики и источники, проверяет два ключа сортировки и сохранность исходного списка.',
  'DataAnalyticsTest.java': 'Проверяет результаты Stream на пустом входе, одном наблюдении и наборе с повторами.',
  'BatchProcessorTest.java': 'Проверяет порядок выдачи, частичную ошибку, владение пулом и прерывание ожидающего потока.'
};
function filePurpose(file) {
  return file.description || testPurposes[file.name] || 'Вспомогательный исходник этой работы.';
}

const openedSources = new Map();

function sourceId(key) {
  return 'code-' + key.replace('/', '-');
}

function mountSourceReader(element) {
  const key = element.dataset.sources, files = sourceBook[key];
  const [first, map] = workMaps[key];
  const compact = element.hasAttribute('data-compact');
  const overview = `<h3>Как устроен код этой работы</h3>
    <dl class="work-map">${map.map(([title, detail]) => `<div><dt>${escapeHTML(title)}</dt><dd>${escapeHTML(detail)}</dd></div>`).join('')}</dl>
    <h3 id="files-${key.replace('/', '-')}">Зачем нужен каждый файл</h3>
    <ul class="file-catalog">${files.map((file, i) => `<li><button data-file-pick="${i}">${escapeHTML(file.name)} <span aria-hidden="true">→</span></button>
      <p>${escapeHTML(filePurpose(file))}</p></li>`).join('')}</ul>
    <h3>Построчный разбор</h3>`;
  element.innerHTML = `${compact ? '' : overview}
    <p>Выбери файл или сразу перейди к нужной функции. Пояснение находится под каждой строкой кода.</p>
    <form class="source-controls"><label>Файл<select name="file">${files.map((file,i)=>`<option value="${i}">${escapeHTML(file.name)} · ${file.rows.length} строк</option>`).join('')}</select></label>
      <label data-source-sections>Перейти к разделу<select name="section"></select></label>
      <label>Строка<input name="line" type="number" step="1" min="1" value="1"></label>
      <button class="primary" type="submit">К строке</button></form>
    <div data-file-context></div>
    <div data-file-lines class="file-lines"></div>`;
  const form = element.querySelector('form'), output = element.querySelector('[data-file-lines]');
  const context = element.querySelector('[data-file-context]');
  function renderFile() {
    const file = files[Number(form.elements.file.value)];
    form.elements.line.max = file.rows.length;
    const sections = file.rows.flatMap(([line], i) => {
      const match = line.match(/^\s*(?:def|class)\s+(\w+)|^\s*(?:public|private|protected|static|\s)+(?:[\w<>, .\[\]?]+\s+)(\w+)\(/);
      return match ? [[i + 1, match[1] || match[2]]] : [];
    });
    element.querySelector('[data-source-sections]').hidden = !sections.length;
    form.elements.section.innerHTML = '<option value="">Выбери раздел</option>' +
      sections.map(([line, name]) => `<option value="${line}">${escapeHTML(name)} · ${line}</option>`).join('');
    context.innerHTML = `<p>${escapeHTML(filePurpose(file))}
      ${file.url ? ` <a href="${escapeHTML(file.url)}">Посмотреть оригинал на GitHub</a>` : ''}</p>`;
    output.innerHTML = file.rows.map(([code, note], i) => `<div class="file-row${!code.trim() ? ' blank' : ''}" data-line="${i+1}">
      <span class="line-counter">${i+1}</span><div><pre><code>${escapeHTML(code || ' ')}</code></pre>
      ${note ? `<p>${proseNote(note)}</p>` : ''}</div></div>`).join('');
  }
  function focus(line) {
    const row = output.querySelector('[data-line="' + line + '"]');
    if (!row) return;
    output.querySelector('.line-current')?.classList.remove('line-current');
    row.classList.add('line-current');
    row.scrollIntoView({block:'start'});
  }
  form.onchange = event => {
    if (event.target.name === 'file') {form.elements.line.value = 1;renderFile();}
    if (event.target.name === 'section' && event.target.value) {
      form.elements.line.value=event.target.value;
      focus(Number(event.target.value));
    }
  };
  form.onsubmit = event => {event.preventDefault();focus(form.elements.line.valueAsNumber);};
  element.querySelectorAll('[data-file-pick]').forEach(button => button.onclick = () => {
    form.elements.file.value = button.dataset.filePick;
    form.elements.line.value = 1;
    renderFile();
    form.scrollIntoView({block:'start'});
  });
  form.elements.file.value = Math.max(0, files.findIndex(file => file.name === first));
  renderFile();
  const disclosure = compact ? element.closest('details') : null;
  if (disclosure) {
    function revealOnLink() {
      if (location.hash === '#' + disclosure.id) disclosure.open = true;
    }
    window.addEventListener('hashchange', revealOnLink);
    revealOnLink();
  }
  openedSources.set(key, (fileName, line) => {
    if (disclosure) disclosure.open = true;
    form.elements.file.value = Math.max(0, files.findIndex(file => file.name === fileName));
    renderFile();
    form.elements.line.value = line;
    focus(line);
  });
}

function openSourceAt(key, file, line) {
  const viewer = openedSources.get(key);
  if (viewer) viewer(file, line);
}

document.querySelectorAll('[data-sources]').forEach(mountSourceReader);
document.querySelectorAll('[data-diagram]').forEach(mountDiagram);
