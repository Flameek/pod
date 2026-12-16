const $ = selector => document.querySelector(selector);
const main = $('#main');
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

const courses = {
  java: {name: 'Java / ИТиП', description: 'Коллекции, обработка данных и потоки исполнения.', lessons: javaLessons},
  siaod: {name: 'СИАОД', description: 'Алгоритмы и структуры данных, вариант 39.', lessons: L}
};
const courseIds = Object.keys(courses);

function loadProgress() {
  const initial = {done: [], drafts: {}, exams: {}, last: {}, rehearsals: {}, applied: {}};
  try {
    const saved = JSON.parse(localStorage.getItem('pod-progress-v2'));
    if (saved && Array.isArray(saved.done)) return {...initial, ...saved};
    const legacy = JSON.parse(localStorage.getItem('pod-done') || '[]');
    if (Array.isArray(legacy)) {
      initial.done = legacy.filter(i => Number.isInteger(i) && i >= 0 && i < L.length)
        .map(i => 'siaod/' + (i + 1));
    }
  } catch {
    // The lesson remains usable when storage is disabled.
  }
  return initial;
}

const progress = loadProgress();
function save() {
  try {
    localStorage.setItem('pod-progress-v2', JSON.stringify(progress));
  } catch {
    $('#storage-status').hidden = false;
  }
}

const lessonKey = (course, i) => course + '/' + (i + 1);
const lessonId = (course, i) => course === 'java' ? 'ЛР ' + (i + 6) : i < 8 ? 'ЛР ' + (i + 1) : 'ДЗ ' + (i - 7);
const escape = escapeHTML;

function isDone(course, i) {
  return progress.done.includes(lessonKey(course, i));
}

function visibleCourse() {
  const hash = location.hash.slice(1);
  if (/^lesson-(?:[0-9]|1[01])$/.test(hash)) return ['siaod', Number(hash.slice(7)) + 1];
  if (['exam', 'review'].includes(hash)) return ['siaod', hash];
  return hash.split('/');
}

function countDone(course) {
  return courses[course].lessons.filter((_, i) => isDone(course, i)).length;
}

function refreshSidebar(course, selected) {
  const that = courses[course];
  const query = $('#filter').value.trim().toLocaleLowerCase('ru');
  const current = countDone(course);
  $('#course-name').textContent = that.name;
  $('#progress').style.width = current / that.lessons.length * 100 + '%';
  $('#percent').textContent = current + ' / ' + that.lessons.length;
  $('#open-exam').href = '#' + course + '/exam';
  $('#open-review').href = '#' + course + '/review';
  $('#nav').innerHTML = that.lessons.map((lesson, i) => {
    const label = lessonId(course, i);
    if (!`${label} ${lesson.t} ${lesson.tag}`.toLocaleLowerCase('ru').includes(query)) return '';
    const active = selected === i;
    return `<a class="navitem${active ? ' active' : ''}"${active ? ' aria-current="page"' : ''} href="#${lessonKey(course, i)}"><span class="num">${isDone(course, i) ? '✓ ' : ''}${label}</span>${escape(lesson.t)}</a>`;
  }).join('') || '<p class="muted">По этому запросу тем нет.</p>';
}

function home() {
  main.innerHTML = `<div class="hero">
    <h1>Понимай.<br><span class="accent">Объясняй.</span></h1>
    <p>Разбирай исходники своих работ, проверяй ход алгоритма и тренируйся отвечать преподавателю.</p>
  </div>
  <div class="cards">${courseIds.map(course => `<a class="lesson-card" href="#${course}">
    <strong>${courses[course].name}</strong><small>${courses[course].description}</small>
    <span class="muted">${countDone(course)} / ${courses[course].lessons.length} пройдено</span>
  </a>`).join('')}</div>
  <p class="muted">Прогресс, ответы к упражнениям и лучшие результаты экзаменов сохраняются в этом браузере.</p>`;
}

function courseHome(course) {
  const {name, description, lessons} = courses[course];
  const unfinished = lessons.findIndex((_, i) => !isDone(course, i));
  const last = progress.last[course];
  const next = Number.isInteger(last) && lessons[last] && !isDone(course, last) ? last : Math.max(unfinished, 0);
  main.innerHTML = `<div class="hero"><h1>${name}</h1><p>${description}</p>
    <a class="action primary" href="#${lessonKey(course, next)}">${countDone(course) || Number.isInteger(last) ? 'Продолжить обучение' : 'Начать обучение'}</a></div>
    <h2>Работы</h2><div class="cards">${lessons.map((lesson, i) => `<a class="lesson-card" href="#${lessonKey(course, i)}">
      <span class="muted">${lessonId(course, i)}${isDone(course, i) ? ' / пройдено' : ''}</span>
      <strong>${escape(lesson.t)}</strong><small>${escape(lesson.tag)}</small>
    </a>`).join('')}</div>`;
}

function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function quizzes(questions) {
  return questions.map((question, i) => `<div class="quiz" data-q="${i}"><h3>${escape(question[0])}</h3>
    ${shuffle([1, 2, 3]).map(option => `<button data-answer="${option}">${escape(question[option])}</button>`).join('')}
    <div class="feedback" aria-live="polite"></div></div>`).join('');
}

function wireQuiz(questions, report) {
  let score = 0;
  let answered = 0;
  main.querySelectorAll('.quiz').forEach(box => {
    box.addEventListener('click', event => {
      const button = event.target.closest('button[data-answer]');
      if (!button || button.disabled) return;
      const correct = button.dataset.answer === '1';
      answered++;
      if (correct) score++;
      box.querySelectorAll('button').forEach(option => {
        option.disabled = true;
        if (option.dataset.answer === '1') option.classList.add('correct');
      });
      if (!correct) button.classList.add('wrong');
      box.querySelector('.feedback').textContent = correct ? 'Верно.' :
        'Правильный ответ — ' + questions[Number(box.dataset.q)][1];
      report(score, answered);
    });
  });
}

function sourceLinks(bundle) {
  const first = bundle.files[0];
  return `<div class="links">${first.url ? `<a href="${first.url}" target="_blank" rel="noopener">Репозиторий</a>` : ''}
    ${bundle.report ? `<a href="${bundle.report}" target="_blank" rel="noopener">PDF-отчёт</a>` : ''}
    ${bundle.method ? `<a href="${bundle.method}" target="_blank" rel="noopener">Методичка</a>` : ''}</div>`;
}

function walkSources(course, i, lesson, bundle) {
  const walk = course === 'java' ? lesson.walk : (workshops[lessonKey(course, i)].walk || siaodWalk[i] || []).map(([needle, note, fileName]) => [fileName, needle, note]);
  const annotations = walk.map(([fileName, needle, note]) => {
    const file = fileName ? bundle.files.find(source => source.name === fileName) : bundle.files[0];
    const lines = file.code.split('\n');
    const line = lines.findIndex(content => content.includes(needle)) + 1;
    return `<div class="theory"><h3><button data-source="${bundle.files.indexOf(file)}" data-line="${line}">${escape(file.name)}${line ? ' · строка ' + line : ''}</button></h3>
      <pre class="source-preview"><code>${escape(lines.slice(Math.max(0, line - 2), line + 2).join('\n'))}</code></pre>
      <p class="source-note">${escape(note)}</p></div>`;
  }).join('');
  return `${annotations || `<p class="reading">${escape(lesson.explain)}</p>`}
    <div class="source-list">${bundle.files.map((file, index) => `<details id="file-${index}"><summary>${escape(file.name)}</summary>
      ${file.url ? `<p><a href="${file.url}" rel="noopener" target="_blank">Открыть файл на GitHub</a></p>` : ''}
      <div class="source-view" data-index="${index}"></div></details>`).join('')}</div>`;
}

function wireSources(bundle) {
  main.querySelectorAll('.source-list details').forEach(details => {
    details.addEventListener('toggle', () => showSource(details, bundle));
  });
  main.querySelectorAll('[data-source]').forEach(button => button.onclick = () => {
    const details = $('#file-' + button.dataset.source);
    details.open = true;
    showSource(details, bundle);
    const line = details.querySelector('[data-number="' + button.dataset.line + '"]');
    details.querySelector('.line-focus')?.classList.remove('line-focus');
    if (line) line.classList.add('line-focus');
    (line || details).scrollIntoView({block: 'center'});
  });
}

function showSource(details, bundle) {
  const target = details.querySelector('.source-view');
  if (!details.open || target.childElementCount) return;
  const file = bundle.files[Number(target.dataset.index)];
  target.innerHTML = `<pre class="code-block" tabindex="0" aria-label="${escape(file.name)}"><code>${file.code.trimEnd().split('\n').map((line, i) =>
    `<span class="code-line" data-number="${i + 1}"><span class="line-number" aria-hidden="true">${i + 1}</span>${escape(line)}</span>`).join('')}</code></pre>`;
}

function promptAnswer(item) {
  return `<details><summary>Пример устного ответа</summary><p class="reading">${escape(item[1])}</p></details>`;
}

function openLesson(course, i) {
  const {lessons} = courses[course];
  const lesson = lessons[i];
  const key = lessonKey(course, i);
  const bundle = sourceBundles[key];
  const practice = lesson.practice || siaodPractice[i];
  const workshop = workshops[key];
  const defense = lesson.defense || siaodDefense[i];
  const theory = course === 'siaod' && siaodIntro[i] ? [siaodIntro[i], ...lesson.theory] : lesson.theory;
  progress.last[course] = i;

  main.innerHTML = `<p class="muted">${lessonId(course, i)} · ${escape(lesson.tag)}</p><h1>${escape(lesson.t)}</h1>
    ${sourceLinks(bundle)}<p class="quick reading">${escape(lesson.quick)}</p>
    <nav class="lesson-jump" aria-label="Разделы работы">
      <a href="#theory" data-section="theory">Теория</a><a href="#simulation" data-section="simulation">Тренажёр</a><a href="#source" data-section="source">Исходник</a>
     <a href="#practice" data-section="practice">Практика</a>
      <a href="#defense" data-section="defense">Защита</a>
    </nav>
    <section class="section" id="theory"><h2>С нуля</h2>
      ${workshopTheory(workshop)}
      <details class="theory-more"><summary>Определения и детали реализации</summary>
      ${theory.map(([title, body]) => `<div class="theory reading"><h3>${escape(title)}</h3><p>${escape(body)}</p></div>`).join('')}
      </details>
    </section>
    <section class="section" id="simulation"><h2>Пошаговый тренажёр</h2>
      <div id="workshop" class="demo"></div>
      <details class="theory-more"><summary>${course === 'java' && i === 1 ? 'Все семь методов DataAnalytics' : 'Дополнительная демонстрация'}</summary>
        <div id="demo" class="demo"></div></details>
    </section>
    <section class="section" id="source"><h2>Разбор исходника</h2>${walkSources(course, i, lesson, bundle)}
      <p class="reading">${escape(lesson.result)}</p></section>
    <section class="section practice" id="practice"><h2>Реши самостоятельно</h2>
      <form class="applied-challenge" id="new-challenge">
        <label for="applied-draft">${escape(workshop.challenge[0])}</label>
        <input id="applied-draft" type="text" autocomplete="off" spellcheck="false">
        <button class="primary" type="submit">Проверить задачу</button>
        <output aria-live="polite"></output>
        <details><summary>Объяснение</summary><p>${escape(workshop.challenge[2])}</p></details>
      </form>
      <h3>Ещё один пример</h3>
      <label for="draft">${escape(practice[0])}</label><textarea id="draft" rows="2"></textarea>
      <button id="check-practice">Проверить ответ</button><output id="practice-result" aria-live="polite"></output>
      <details><summary>Ход решения</summary><p>${escape(practice[2])}</p></details>
    </section>
    <section class="section" id="defense">${defenseCases[key] ? defenseLab(key) : `<h2>Вопрос преподавателя</h2><p class="reading">${escape(defense[0])}</p>${promptAnswer(defense)}`}
      <h2>Проверка понимания</h2><p class="muted">Тема пройдена после правильных ответов на все вопросы.</p>
      ${quizzes(lesson.qa)}<p id="score" aria-live="polite"></p><button id="retry">Повторить вопросы</button></section>
    <div class="bottom"><a class="action" href="#${i ? lessonKey(course, i - 1) : course}">Назад</a>
      <a class="action primary" href="#${i + 1 === lessons.length ? course + '/exam' : lessonKey(course, i + 1)}">
      ${i + 1 === lessons.length ? 'К экзамену' : 'Следующая тема'}</a></div>`;

  save();
  wireSources(bundle);
  wireDefense(key);
  main.querySelectorAll('[data-section]').forEach(link => link.onclick = event => {
    event.preventDefault();
    $('#' + link.dataset.section).scrollIntoView({block: 'start'});
  });
  mountWorkshop($('#workshop'), workshop);
  mountChallenge(workshop, key);
  demos[lesson.demo]($('#demo'));
  $('#draft').value = progress.drafts[key] || '';
  $('#draft').oninput = () => {
    progress.drafts[key] = $('#draft').value;
    save();
  };
  const normalize = value => value.trim().replace(/[,;\s]+/g, ' ').toLocaleLowerCase('ru');
  $('#check-practice').onclick = () => {
    const answer = normalize($('#draft').value);
    $('#practice-result').textContent = !answer ? 'Введи свой ответ.' :
      answer === normalize(practice[1]) ? 'Верно. ' + practice[2] : 'Пока расходится. Проверь пример в тренажёре или открой ход решения.';
  };
  $('#retry').onclick = () => {
    openLesson(course, i);
    $('#defense').scrollIntoView({block: 'start'});
  };
  wireQuiz(lesson.qa, (score, answered) => {
    if (answered !== lesson.qa.length) return;
    if (score === answered && !isDone(course, i)) {
      progress.done.push(key);
      save();
      refreshSidebar(course, i);
    }
    $('#score').textContent = `${score} / ${answered}${score === answered ? ' · Тема пройдена' : ''}`;
  });
}

function review(course) {
  const {lessons} = courses[course];
  main.innerHTML = `<h1>Подготовка к защите</h1><p class="reading">Объясни задачу, пройди небольшой пример и покажи в коде, где соблюдается контракт. Затем сравни ответ с примером.</p>
    <div class="detail-list">${lessons.map((lesson, i) => {
      const key = lessonKey(course, i);
      const cases = defenseCases[key];
      const defense = lesson.defense || siaodDefense[i];
      return `<section class="section"><h2>${lessonId(course, i)} · ${escape(lesson.t)}</h2>
        ${cases ? `<ul>${cases.map(item => `<li>${escape(item.title)}</li>`).join('')}</ul>` :
          `<p>${escape(defense[0])}</p>${promptAnswer(defense)}`}
        <p><a href="#${key}${cases ? '/defense' : ''}">${cases ? 'Тренировка защиты' : 'Разбор работы'}</a></p></section>`;
    }).join('')}</div>`;
}

function exam(course) {
  const {lessons} = courses[course];
  const questions = shuffle(lessons.flatMap(lesson => lesson.qa));
  const oralIndex = Math.floor(Math.random() * lessons.length);
  const oralKey = lessonKey(course, oralIndex);
  const candidates = defenseCases[oralKey];
  const oralCase = candidates && shuffle(candidates)[0];
  const oral = oralCase ? [oralCase.prompt, oralCase.answer] : lessons[oralIndex].defense || siaodDefense[oralIndex];
  const best = () => Number.isFinite(progress.exams[course]) ? `${progress.exams[course]} / ${questions.length}` : 'пока нет';
  main.innerHTML = `<h1>Экзамен</h1>
    <p class="reading">Выбери ответы на ${questions.length} вопросов. Затем проговори устную задачу и сам оцени, можешь ли показать нужные строки в коде.</p>
    <section id="exam-ticket" class="section"></section>
    <p id="exam-best">Лучший результат в этом браузере · ${best()}</p>
    <p id="exam-score" aria-live="polite">Отвечено 0 / ${questions.length}</p>
    <div class="section">${quizzes(questions)}<button id="restart">Новая попытка</button></div>
    <section class="section"><h2>Устная часть · ${escape(lessons[oralIndex].t)}</h2>
      <p>${escape(oral[0])}</p>${promptAnswer(oral)}
      <p><a href="#${oralKey}">Сверить с исходником</a></p></section>`;
  mountTicket($('#exam-ticket'), course);
  wireQuiz(questions, (score, answered) => {
    $('#exam-score').textContent = `Верных ${score} · отвечено ${answered} / ${questions.length}`;
    if (answered === questions.length) {
      progress.exams[course] = Math.max(progress.exams[course] || 0, score);
      save();
      $('#exam-best').textContent = 'Лучший результат в этом браузере · ' + best();
    }
  });
  $('#restart').onclick = () => { exam(course); main.focus(); window.scrollTo(0, 0); };
}

function route() {
  const [course, sub, section] = visibleCourse();
  const valid = courseIds.includes(course);
  const lessonIndex = valid && /^\d+$/.test(sub) && courses[course].lessons[Number(sub) - 1] ? Number(sub) - 1 : -1;
  $('#sidebar').hidden = !valid;
  $('#layout').classList.toggle('catalog', !valid);
  document.querySelectorAll('.subject').forEach(link => {
    if (valid && link.hash === '#' + course) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  if (!valid) home();
  else if (lessonIndex >= 0) openLesson(course, lessonIndex);
  else if (sub === 'exam') exam(course);
  else if (sub === 'review') review(course);
  else courseHome(course);
  if (valid) refreshSidebar(course, lessonIndex);
  $('#course-nav').open = !matchMedia('(max-width: 760px)').matches || (valid && !sub);
  document.title = valid ? `${main.querySelector('h1').textContent} · POD` : 'POD — учебник FLAMEEK';
  window.scrollTo(0, 0);
  main.focus({preventScroll: true});
  if (lessonIndex >= 0 && section === 'defense') $('#defense').scrollIntoView({block: 'start'});
}

$('#filter').oninput = () => {
  const [course, sub] = visibleCourse();
  if (courseIds.includes(course)) refreshSidebar(course, Number(sub) - 1);
};
$('.skip').onclick = event => { event.preventDefault(); main.focus(); };
window.addEventListener('hashchange', route);
route();
