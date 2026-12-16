const learningStorageKey = 'pod-learning-v1';
let learningProgress = {};
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(learningStorageKey) || '{}');
  if (saved && typeof saved === 'object') learningProgress = saved;
} catch {
  storageAvailable = false;
}

function persistLearning() {
  try {
    localStorage.setItem(learningStorageKey, JSON.stringify(learningProgress));
  } catch {
    storageAvailable = false;
  }
}

document.querySelectorAll('.chapter').forEach(chapter => {
  const panel = chapter.querySelector('[data-knowledge]');
  if (!panel) return;
  const state = learningProgress[chapter.id] ??= {checks: {}, drafts: {}, best: null};
  const checks = [...chapter.querySelectorAll('[data-learning]')];
  const mock = chapter.querySelector('.mock-defense');
  const questions = [...mock.querySelectorAll('[data-question]')];
  const result = mock.querySelector('.mock-result');

  function updatePanel() {
    const groups = [['read', 'Теория прочитана'], ['made', 'Код написал сам'], ['explain', 'Могу объяснить']];
    const cells = groups.map(([kind, label]) => {
      const items = checks.filter(input => input.dataset.learning.startsWith(kind + ':'));
      return `<div><dt>${label}</dt><dd>${items.filter(input => input.checked).length} / ${items.length}</dd></div>`;
    });
    const best = Number.isInteger(state.best) ? `${state.best} / ${questions.length}` : '—';
    panel.innerHTML = `<h3>Моё прохождение</h3><dl>${cells.join('')}<div><dt>Лучший билет</dt><dd>${best}</dd></div></dl>
      <p>${storageAvailable ? 'Отметки и черновики сохраняются в этом браузере.' : 'Браузер заблокировал сохранение. Отметки доступны до закрытия страницы.'}</p>`;
  }

  checks.forEach(input => {
    input.checked = !!state.checks[input.dataset.learning];
    input.onchange = () => {
      state.checks[input.dataset.learning] = input.checked;
      persistLearning();
      updatePanel();
    };
  });

  chapter.querySelectorAll('[data-draft]').forEach(input => {
    input.value = state.drafts[input.dataset.draft] || '';
    input.maxLength = 5000;
    input.oninput = () => {
      state.drafts[input.dataset.draft] = input.value;
      persistLearning();
      if (!storageAvailable) updatePanel();
    };
  });

  mock.onsubmit = event => {
    event.preventDefault();
    const answers = questions.map(question => question.querySelector('input[type=radio]:checked'));
    if (answers.some(answer => !answer)) {
      result.textContent = 'Выбери ответ на каждый вопрос, чтобы получить балл.';
      return;
    }
    const score = answers.filter(answer => answer.value === '1').length;
    state.best = Math.max(state.best || 0, score);
    persistLearning();
    questions.forEach((question, i) => {
      question.dataset.result = answers[i].value === '1' ? 'верно' : 'проверь объяснение';
    });
    result.textContent = `${score} из ${questions.length}. Для каждого вопроса можно открыть объяснение.`;
    updatePanel();
  };
  mock.addEventListener('reset', event => {
    event.preventDefault();
    mock.querySelectorAll('input[type=radio]').forEach(radio => {radio.checked = false;});
    questions.forEach(question => {delete question.dataset.result; question.querySelector('details').open = false;});
    result.textContent = '';
  });
  updatePanel();
});
