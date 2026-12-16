"""Render the study, practice, and assessment sections shared by chapters."""

from html import escape

from assessment import ORAL_PRACTICE, QUESTIONS, REQUIREMENTS, TESTS
from practice_lessons import PRACTICE
from theory_curriculum import CARDS, THEORY


ARCHITECTURE = {
    "java-6": [("Box<T>", "Поле значения и два метода доступа"), ("Stack<T>", "Список items, операции с концом"), ("DataSample", "Поля наблюдения и допустимый SampleStatus"), ("SampleAnalytics", "Карта статусов, множество источников, сортировка через SampleComparator")],
    "java-7": [("DataSample", "Готовые наблюдения со статусом, меткой и источником"), ("DataAnalytics", "Отбор, преобразование, группировка или сравнение"), ("Результат", "List, Map или Optional по контракту метода")],
    "java-8": [("BatchDemo", "Создаёт пул и задаёт summarize для одной части"), ("BatchProcessor", "Связывает номер с Callable, отправляет и собирает Future"), ("TaskResult", "Передаёт значение или отдельную ошибку"), ("Владелец пула", "Закрывает executor в finally")],
    "siaod-7": [("Текст и шаблон", "Одна пара входов для всех методов"), ("Таблицы или хеш", "π в КМП, скользящий хеш в Рабине–Карпе, сдвиги в Бойере–Муре"), ("Позиции и сравнения", "Ответ каждого метода и сверка со str.find"), ("benchmark.csv", "Сопоставление на одинаковых входах после проверки")],
    "siaod-8": [("Ключ", "Передаётся выбранной хеш-функции"), ("Числовой индекс", "Указывает на бакет по текущей ёмкости"), ("Цепочка", "Поиск конкретной пары по полному ключу"), ("Рост и проверки", "Повторный хеш при росте, сверка инвариантов и dict")],
    "task-1": [("Оригинал", "Загружается из dz01-ai-code.py"), ("Входы", "Крайние, вырожденные и заданные seed случайные примеры"), ("Верификация", "Порядок, Counter, sorted и неизменность входа"), ("Исправление", "Отдельный QuickSort с группой equal и повторным прогоном")],
    "task-2": [("Ключи", "Те же значения в случайном и возрастающем порядке"), ("BST", "Класс из ЛР 5, хранит корень и связи Node"), ("metrics", "Измеряет глубины, используя независимый стек"), ("benchmark.csv", "Высота, средняя глубина и замер успешных поисков")],
    "task-3": [("read_log", "Разбирает CSV в строки с временем и деталями"), ("frequencies / windows / signatures", "Хеш-таблица, два указателя и КМП"), ("burst_lines и found", "Объединяют индексы без повторов"), ("Оценка", "Разметка открывается после построения found")],
    "task-4": [("load / normalize", "Читают ID и нормализуют координаты"), ("Точный top", "Оценивает все вакансии. Его ID служат эталоном recall"), ("sign / index", "Группируют векторы в собственной хеш-таблице"), ("Приближённый top", "Оценивает только один бакет кандидатов")],
}


def requirement_html(name):
    path, required, extra = REQUIREMENTS[name]
    if name.startswith("java-"):
        branch = {"java-6": "lab/06-generics", "java-7": "lab/07-streams", "java-8": "main"}[name]
        base = f"https://github.com/Flameek/java-labs-flameek/blob/{branch}/"
    else:
        base = "https://github.com/mel0d1an/data-structures-and-algorithms/blob/main/"
    return f'''<details class="learning-note"><summary>Что требует задание и что выбрано в реализации</summary>
      <p><strong>Требования задания.</strong> {escape(required)}</p>
      <p><strong>Решения в коде.</strong> {escape(extra)}</p><p><a href="{base}{path}">Открыть текст задания</a></p></details>'''


def theory_html(name):
    blocks = []
    for key in THEORY[name]:
        title, mental, example, use, trap = CARDS[key]
        blocks.append(f'''<details class="learning-note">
          <summary>{escape(title)}</summary>
          <p>{escape(mental)}</p><pre><code>{escape(example)}</code></pre>
          <p><strong>Как применить.</strong> {escape(use)}</p><p><strong>Частая ошибка.</strong> {escape(trap)}</p>
          <label class="track-check"><input type="checkbox" data-learning="read:{key}"> Прочитал и разобрал пример</label>
        </details>''')
    return f'''<div class="foundation"><h3>Теория перед кодом</h3>
      <p>Открывай понятия по порядку. В каждом есть объяснение, небольшой пример и ошибка, которую он помогает заметить.</p>
      {"".join(blocks)}</div>'''


def architecture_html(name, anchor):
    nodes = "".join(f"<li><strong>{escape(title)}</strong><span>{escape(detail)}</span></li>"
                    for title, detail in ARCHITECTURE[name])
    return f'''<section class="learning-section" id="architecture-{name}">
      <h3>Как связаны части программы</h3>
      <ol class="data-route">{nodes}</ol>
      <a class="file-index-link" href="#files-{anchor.replace('/', '-')}">Назначение каждого файла</a>
    </section>'''


def practice_html(name):
    units = []
    for i, (title, theory, sample, task, hint, answer, detail) in enumerate(PRACTICE[name], 1):
        units.append(f'''<section class="practice-unit">
          <h4>{i}. {escape(title)}</h4><p>{escape(theory)}</p><pre><code>{escape(sample)}</code></pre>
          <p><strong>Твоя задача.</strong> {escape(task)}</p>
          <details class="learning-note"><summary>Подсказка</summary><p>{escape(hint)}</p></details>
          <label class="draft-label">Моё решение<textarea rows="5" spellcheck="false" autocapitalize="off" data-draft="practice:{i}"></textarea></label>
          <details class="learning-note"><summary>Показать решение и разбор</summary><pre><code>{escape(answer)}</code></pre><p>{escape(detail)}</p></details>
          <label class="track-check"><input type="checkbox" data-learning="made:{i}"> Написал сам и сверил своё решение</label>
        </section>''')
    return f'''<section class="learning-section" id="practice-{name}"><h3>Напиши основные части сам</h3>
      <p>Введи свой вариант в черновик. Затем открой решение и сопоставь поведение по шагам. Для выполнения Java и Python используй команды запуска работы.</p>
      {"".join(units)}</section>'''


def tests_html(name, sources):
    tests = "".join(f'''<li><strong>{escape(title)}</strong><p><b>Вход.</b> {escape(data)}</p>
        <p><b>Проверка.</b> {escape(purpose)}</p></li>''' for title, data, purpose in TESTS[name])
    checks = []
    for file in sources:
        file_checks = []
        for i, (line, note) in enumerate(file["rows"], 1):
            stripped = line.strip()
            if not (stripped.startswith(("assert", "raise AssertionError"))
                    or (stripped.startswith(("if ", "for ")) and ": assert " in stripped)):
                continue
            file_checks.append(f'<li><pre><code>{escape(stripped)}</code></pre>'
                               f'<p>{escape(note).replace(chr(96), "")}</p>'
                               f'<button type="button" class="route-action" data-test-code="{escape(file["name"])}" '
                               f'data-test-line="{i}">Посмотреть входы и соседние строки · {i}</button></li>')
        if file_checks:
            checks.append(f'<details class="learning-note"><summary>{escape(file["name"])} · {len(file_checks)} проверок</summary>'
                          f'<ul class="test-cases">{"".join(file_checks)}</ul></details>')
    return f'''<section class="learning-section" id="tests-{name}"><h3>Зачем нужны тесты</h3>
      <p>Сначала попробуй предсказать результат по входу. Потом сопоставь его с эталоном. Сообщение об ошибке показывает, какой договор нарушен.</p>
      <ul class="test-cases">{tests}</ul><h4>Утверждения из исходников</h4>
      <p>Открой конкретную проверку и перейди к соседним строкам, чтобы увидеть исходные значения и вызов метода.</p>
      {"".join(checks)}</section>'''


def defense_html(name):
    questions, recap = [], []
    for i, (kind, question, expected, wrong_1, wrong_2, reason) in enumerate(QUESTIONS[name], 1):
        options = [(answer, index == 0) for index, answer in enumerate((expected, wrong_1, wrong_2))]
        shift = (sum(ord(c) for c in name) + i) % 3
        options = options[shift:] + options[:shift]
        labels = "".join(f'''<label><input type="radio" name="q{i}" value="{int(correct)}"> {escape(answer)}</label>'''
                         for answer, correct in options)
        questions.append(f'''<fieldset class="defense-question" data-question="{i}">
          <legend><span>{escape(kind)}</span> {escape(question)}</legend>{labels}
          <details class="learning-note"><summary>Короткий ответ и почему</summary>
            <p><strong>{escape(expected)}.</strong> {escape(reason)}</p></details>
          <label class="track-check"><input type="checkbox" data-learning="explain:{i}"> Могу объяснить без ответа</label>
        </fieldset>''')
        recap.append(f'<li><strong>{escape(question)}</strong> {escape(expected)}. {escape(reason)}</li>')
    recall = f'''<section class="learning-section" id="review-{name}"><h3>Быстрое повторение перед сдачей</h3>
      <ol class="recap">{"".join(recap)}</ol><p>Открой <a href="#walk-{name}">пример от входа до результата</a> и попробуй провести его голосом, объяснив каждую переменную, от которой зависит результат.</p></section>'''
    oral_task, oral_answer = ORAL_PRACTICE[name]
    return f'''<section class="learning-section" id="defense-{name}"><h3>Пробная защита</h3>
      <p>Сначала произнеси ответы вслух и отметь выбранные варианты. Автоматический балл проверяет выбор ответа. Устное объяснение оцени по своему пересказу и отметке рядом с вопросом.</p>
      <form class="mock-defense">{"".join(questions)}<button class="primary learning-button" type="submit">Проверить билет</button>
        <button class="learning-button" type="reset">Новая попытка</button>
        <output class="mock-result" aria-live="polite"></output></form>
      <section class="practice-unit"><h4>Практическая часть билета</h4>
        <p>{escape(oral_task)}</p>
        <label class="draft-label">Мой ответ<textarea rows="4" spellcheck="false" autocapitalize="off" data-draft="oral"></textarea></label>
        <details class="learning-note"><summary>Показать разбор практической части</summary><p>{escape(oral_answer)}</p></details>
        <label class="track-check"><input type="checkbox" data-learning="explain:oral"> Объяснил причину, решил задачу и проверил на примере</label>
      </section>
    </section>{recall}'''
