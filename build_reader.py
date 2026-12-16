"""Render the reading edition with Markdown-it.

Run with: uv run --with markdown-it-py python build_reader.py
"""
from html import escape
from pathlib import Path
import base64
import json
import re

from markdown_it import MarkdownIt
from chapter_guides import GUIDES
from lesson_routes import ROUTES
from learning_sections import architecture_html, defense_html, practice_html, requirement_html, tests_html, theory_html

ROOT = Path(__file__).parent
MD = MarkdownIt("commonmark", {"html": True}).enable("table")
CHAPTERS = (
    ("java-6", "java/1", "ЛР 6", "Дженерики и коллекции", "Выбрать тип, стек и коллекцию под задачу."),
    ("java-7", "java/2", "ЛР 7", "Лямбды и Stream API", "Проследить, как меняются данные в конвейере."),
    ("java-8", "java/3", "ЛР 8", "Задачи, потоки и Future", "Разобраться, кто выполняет задачу и когда готов ответ."),
    ("siaod-7", "siaod/7", "ЛР 7", "Поиск подстрок", "Найти все вхождения и понять безопасные сдвиги."),
    ("siaod-8", "siaod/8", "ЛР 8", "Хеш-таблица с цепочками", "Пройти путь от ключа к бакету и обратно."),
    ("task-1", "siaod/9", "ДЗ 1", "Как проверить QuickSort", "Найти контрпример и объяснить сложность."),
    ("task-2", "siaod/10", "ДЗ 2", "Высота дерева поиска", "Связать порядок вставок со стоимостью поиска."),
    ("task-3", "siaod/11", "ДЗ 3", "Аномалии в журнале", "Соединить хеш-таблицу, окно и поиск подстрок."),
    ("task-4", "siaod/12", "ДЗ 4", "Косинусная близость и LSH", "Понять, как быстрый поиск теряет часть точных соседей."),
)
GROUPS = (
    ("java", "Java / ИТиП", "Учись читать Java-код", "От типов и коллекций к конвейерам, затем к задачам в пуле.", CHAPTERS[:3]),
    ("siaod", "СИАОД · лабораторные", "Разберись с поиском", "Сначала поиск в строке, затем быстрый доступ к записи по ключу.", CHAPTERS[3:5]),
    ("tasks", "СИАОД · задачи", "Примени алгоритмы к данным", "От проверки сортировки и формы дерева к журналам и поиску похожих векторов.", CHAPTERS[5:]),
)


def lab_slot(attribute, value):
    return (
        '<figure class="lab"><figcaption>Попробуй на своём примере</figcaption>'
        f'<div data-{attribute}="{value}"></div>'
        '<noscript>Для тренажёра включи JavaScript. Теория и примеры доступны на странице.</noscript>'
        '</figure>'
    )


SOURCE_BOOK = json.loads((ROOT / "source-book.js").read_text().split("=", 1)[1].strip().removesuffix(";"))

RUNS = {
    "java-6": ("./mvnw -pl lab06 test", "Основной результат JUnit — проверка Box, Stack и аналитики. У этих классов собственный main для демонстрации не требуется."),
    "java-7": ("./mvnw -pl lab07 test", "JUnit вызывает каждый конвейер с указанными в тестах данными и проверяет типичные случаи, пустой вход и порядок выдачи."),
    "java-8": ("./mvnw -pl lab08 test", "Для учебной реализации проверяются порядок, частичные ошибки и прерывание. BatchDemo.main отдельно печатает три исхода обработки."),
    "siaod-7": ("python3 lab_07/lab07-substring-search-completed.py --variant 39", "Программа сначала проверяет позиции. После проверок пишет рядом с исходником benchmark.csv со сравнением методов."),
    "siaod-8": ("python3 lab_08/lab08-hash-table-completed.py --variant 39", "Программа сверяет операции со словарём, затем записывает chains.csv и benchmark.csv рядом с исходником."),
    "task-1": ("python3 tasks/01/solution.py", "В консоли видно, сколько проверок провалила каждая версия. Полное сравнение времени записывается в benchmark.csv."),
    "task-2": ("python3 tasks/02/solution.py", "Расчёты и время поиска по двум порядкам вставки сохраняются в benchmark.csv."),
    "task-3": ("python3 tasks/03/solution.py", "Установи NumPy для общего генератора. Метрики и найденные строки появятся в metrics.json и detections.csv, окна — в windows.csv."),
    "task-4": ("python3 tasks/04/solution.py", "Требуется NumPy. benchmark.csv сравнивает точный метод с LSH при 4, 8, 12 и 16 плоскостях."),
}



def route_html(name, anchor):
    route = ROUTES[name]
    sources = {item["name"]: item for item in SOURCE_BOOK[anchor]}
    stages = []
    for i, (title, explain, file, first, last, diagram_step) in enumerate(route["steps"], 1):
        lines = sources[file]["rows"]
        if not (1 <= first <= last <= len(lines)):
            raise ValueError(f"{name}, {file}: invalid range {first}–{last}")
        excerpt = "".join(
            f'<div class="file-row"><span class="line-counter">{line}</span><div>'
            f'<pre><code>{escape(code)}</code></pre>'
            + (f"<p>{escape(note).replace(chr(96), '')}</p>" if note else "") + "</div></div>"
            for line, (code, note) in enumerate(lines[first - 1:last], first)
        )
        diagram = (f'<button type="button" class="route-action" data-route-step="{diagram_step}">Проверить на схеме</button>'
                   if diagram_step is not None else "")
        stages.append(f'''<li class="route-stage">
          <h4>{escape(title)}</h4><p>{escape(explain)}</p>
          <details class="route-source"{' open' if i == 1 else ''}>
            <summary>{escape(file)} · строки {first}–{last}</summary><div class="file-lines">{excerpt}</div>
            <button type="button" class="route-action" data-route-file="{escape(file)}" data-route-line="{first}">Открыть файл со строки {first}</button>
          </details>
          {diagram}
        </li>''')
    command, artifacts = RUNS[name]
    return f'''<section id="walk-{name}" class="lesson-route" data-route="{anchor}">
      <header><h3>Разбор работы от входа до результата</h3></header>
      <dl class="route-contract"><div><dt>Вход в примере</dt><dd>{escape(route["input"])}</dd></div>
        <div><dt>Что получаем</dt><dd>{escape(route["result"])}</dd></div></dl>
      <ol class="route-stages">{"".join(stages)}</ol>
      <details class="route-source run-card"><summary>Как запустить из корня репозитория</summary>
        <pre><code>{escape(command)}</code></pre><p>{escape(artifacts)}</p>
      </details>
    </section>'''


def java6_html():
    name = "java-6"
    anchor = "java/1"
    files = {item["name"]: item for item in SOURCE_BOOK[anchor]}
    text = (ROOT / "chapters" / f"{name}.md").read_text()

    def excerpt(match):
        file, first, last = match.groups()
        start, stop = int(first), int(last)
        rows = files[file]["rows"]
        if not (1 <= start <= stop <= len(rows)):
            raise ValueError(f"{file}: invalid range {first}–{last}")
        code = "\n".join(line for line, _ in rows[start - 1:stop])
        return (f'<figure class="lecture-code"><figcaption>{escape(file)} · {first}–{last}</figcaption>'
                f'<pre><code>{escape(code)}</code></pre></figure>')

    text = re.sub(r"<!-- excerpt:([\w.]+):(\d+):(\d+) -->", excerpt, text)
    text = text.replace("<!-- stack -->",
                        '<section id="scheme-java-6" class="diagram lab" data-diagram="java/1"></section>')
    text = text.replace("<!-- analytics -->", lab_slot("lab", anchor))
    headings = []

    def section_heading(match):
        topic = f"{name}-part-{len(headings) + 1}"
        headings.append((topic, match[1]))
        return f'<h3 id="{topic}">{match[1]}</h3>'

    body = re.sub(r"<h3>(.*?)</h3>", section_heading, MD.render(text))
    links = "".join(f'<li><a href="#{ref}">{title}</a></li>' for ref, title in headings)
    return f'''<article class="chapter code-essay" id="{anchor}" aria-labelledby="heading-{name}">
      <header class="chapter-head">
        <p class="subject">Java / ИТиП · ЛР 6</p>
        <h2 id="heading-{name}">Дженерики и коллекции</h2>
        <p class="chapter-lead">Как мы сделали коробку, стек и три операции со списком наблюдений.</p>
      </header>
      <nav class="chapter-actions" aria-label="Разделы работы">
        <a href="#{name}-part-1">Задание</a>
        <a href="#{name}-part-2">Box</a>
        <a href="#{name}-part-3">Стек</a>
        <a href="#{name}-part-5">Аналитика</a>
        <a href="#code-java-1">Файлы</a>
      </nav>
      <details class="chapter-outline"><summary>В этой главе</summary><ol>{links}</ol></details>
      <div class="prose">{body}</div>
      <details id="code-java-1" class="source-book code-essay-source">
        <summary>Все файлы ЛР 6 с пояснениями к строкам</summary>
        <div data-sources="{anchor}" data-compact></div>
      </details>
      <footer class="chapter-end"><a class="next" href="#java/2">ИТиП ЛР 7 · Лямбды и Stream API</a></footer>
    </article>'''


def chapter_html(chapter, index):
    name, anchor, number, title, lead = chapter
    if name == "java-6":
        return java6_html()
    subject = "Java / ИТиП" if name.startswith("java") else "СИАОД"
    text = (ROOT / "chapters" / f"{name}.md").read_text()
    text = text.replace("<!-- lab -->", lab_slot("lab", anchor))
    for variant in ("stack", "stream"):
        text = text.replace(f"<!-- demo:{variant} -->", lab_slot("demo", variant))
    text = re.sub(r"<!-- activity:([a-z]+) -->",
                  lambda match: f'<figure class="lab activity" data-activity="{match[1]}">'
                                '<noscript>Для расчёта включи JavaScript.</noscript></figure>', text)
    body = MD.render(text)
    topics = []

    def section_heading(match):
        topic_id = f"{name}-part-{len(topics) + 1}"
        topics.append(f'<li><a href="#{topic_id}">{match[1]}</a></li>')
        return f'<h3 id="{topic_id}">{match[1]}</h3>'

    body = re.sub(r"<h3>(.*?)</h3>", section_heading, body)
    outline = '<details class="chapter-outline"><summary>В этой главе</summary><ol>' + "".join(topics) + '</ol></details>'
    goal, context, concepts = GUIDES[name]
    terms = "".join(f"<div><dt>{escape(term)}</dt><dd>{escape(definition)}</dd></div>"
                    for term, definition in concepts)
    start = f'''<section id="start-{name}" class="chapter-start" aria-labelledby="goal-{name}">
      <div class="goal"><h3 id="goal-{name}">Зачем эта работа</h3><p><strong>{escape(goal)}</strong></p><p>{escape(context)}</p></div>
      {requirement_html(name)}
      <h3>Основные понятия</h3><dl class="term-grid">{terms}</dl>

      <a class="file-index-link" href="#files-{anchor.replace('/', '-')}">Что делает каждый файл <span aria-hidden="true">→</span></a>
    </section>'''
    next_chapter = CHAPTERS[index + 1] if index + 1 < len(CHAPTERS) else None
    next_link = (
        f'<a class="next" href="#{next_chapter[1]}">Дальше · {escape(next_chapter[3])}</a>'
        if next_chapter else '<a class="next" href="#plan">Вернуться к плану</a>'
    )
    return f'''<article class="chapter" id="{anchor}" aria-labelledby="heading-{name}">
      <header class="chapter-head">
        <p class="subject">{subject} · {number}</p>
        <h2 id="heading-{name}">{escape(title)}</h2>
        <p class="chapter-lead">{escape(lead)}</p>
      </header>
      <nav class="chapter-actions" aria-label="Разделы работы">
        <a href="#start-{name}">Основы</a>
        <a href="#theory-{name}">Теория</a>
        <a href="#walk-{name}">Разбор</a>
        <a href="#practice-{name}">Практика</a>
        <a href="#defense-{name}">Защита</a>
      </nav>
      <div class="knowledge-panel" data-knowledge aria-live="polite"></div>
      {start}
      <section id="theory-{name}" class="theory-section" aria-label="Теория">
        {theory_html(name)}
        {outline}
        <div class="prose">{body}</div>
      </section>
      {architecture_html(name, anchor)}
      {route_html(name, anchor)}
      <section id="scheme-{name}" class="diagram lab" data-diagram="{anchor}"></section>
      <section id="code-{anchor.replace('/', '-')}" class="source-book" aria-label="Построчный разбор">

        <div data-sources="{anchor}"></div>
      </section>
      {practice_html(name)}
      {tests_html(name, SOURCE_BOOK[anchor])}
      {defense_html(name)}
      <footer class="chapter-end">{next_link}</footer>
    </article>'''


def plan_html():
    groups = []
    for anchor, subject, goal, description, chapters in GROUPS:
        items = "".join(
            f'<li><a href="#{ref}"><span>{number}</span><strong>{escape(title)}</strong></a></li>'
            for _, ref, number, title, _ in chapters
        )
        groups.append(
            f'<section class="plan-group" id="{anchor}"><p class="subject">{subject}</p>'
            f'<h3>{goal}</h3><p>{description}</p><ol>{items}</ol></section>'
        )
    return "".join(groups)


def render(offline=False):
    if offline:
        onest = base64.b64encode((ROOT / "fonts/onest.ttf").read_bytes()).decode()
        css = (ROOT / "style.css").read_text().replace("./fonts/onest.ttf", "data:font/ttf;base64," + onest)
        assets = f"<style>{css}</style>"
        scripts = "".join("<script>\n" + (ROOT / f"{name}.js").read_text().replace("</script", "<\\/script") + "\n</script>"
                          for name in ("traces", "reader", "activities", "source-book", "diagrams", "source-reader", "navigation", "lesson-walk", "learning-progress"))
    else:
        assets = '<link rel="stylesheet" href="./style.css?v=12">'
        scripts = "".join(f'<script src="./{name}.js?v={12 if name in ("reader", "source-reader", "learning-progress") else 11}"></script>'
                          for name in ("traces", "reader", "activities", "source-book", "diagrams", "source-reader", "navigation", "lesson-walk", "learning-progress"))
    contents = "".join(
        '<li><a href="#' + chapter[1] + '">' + escape(chapter[2] + ' · ' + chapter[3]) + '</a></li>'
        for chapter in CHAPTERS
    )
    return f'''<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090a0d">
  <title>POD — учебник FLAMEEK</title>
  {assets}
</head>
<body>
  <a class="skip" href="#main">К содержанию</a>
  <header class="topbar"><div class="topbar-inner">
    <a class="brand" href="#home" aria-label="POD, главная">P<span>O</span>D<small>FLAMEEK</small></a>
    <nav class="subject-links" aria-label="Предметы"><a href="#java">Java / ИТиП</a><a href="#siaod">СИАОД</a><a href="#tasks">Задачи</a></nav>
    <details class="quick-nav"><summary>Главы<span aria-hidden="true">⌄</span></summary>
      <nav aria-label="Быстрый переход к главе"><a href="#plan">План обучения</a><ol>{contents}</ol></nav>
    </details>
  </div></header>
  <main id="main">
    <div class="intro" id="home">
      <div class="intro-copy">
        <h1>Разбери<br>свой <em>код</em></h1>
        <p>Девять работ по Java и СИАОД. Для каждой пройди путь от задания и входных данных до результата, открывая код и схемы по ходу разбора.</p>
        <a class="primary intro-action" href="#plan">К плану обучения <span aria-hidden="true">↓</span></a>
      </div>
      <a class="graph-preview" href="#scheme-task-2">
        <span class="preview-top"><span>ДЗ 2 · дерево поиска</span><span aria-hidden="true">↗</span></span>
        <span class="preview-tree" aria-hidden="true">
          <svg viewBox="0 0 360 174"><path d="M170 40L103 82M170 40L252 82"/><path class="active-edge" d="M103 82L146 133"/>
            <g><circle cx="170" cy="40" r="20"/><text x="170" y="40">8</text></g>
            <g><circle cx="103" cy="82" r="20"/><text x="103" y="82">3</text></g>
            <g><circle cx="252" cy="82" r="20"/><text x="252" y="82">10</text></g>
            <g class="preview-active"><circle cx="146" cy="133" r="20"/><text x="146" y="133">6</text></g>
          </svg>
        </span>
        <span class="preview-code"><code>node.right = Node(key)</code><span>Узел 6 становится правым ребёнком 3.</span></span>
        <span class="preview-open">Открыть схему BST <span aria-hidden="true">→</span></span>
      </a>
    </div>
    <section class="plan" id="plan" aria-labelledby="plan-heading">
      <h2 id="plan-heading">План обучения</h2>
      <p class="plan-lead">За один подход бери одну главу. Сначала пройди схему и проследи, что меняется на каждом шаге. Затем открой исходник, разберись, какие классы и функции участвуют в работе, и проверь свою догадку на другом входе.</p>
      {plan_html()}
    </section>
    <div class="book">
      <aside class="book-nav">
        <nav aria-label="Главы"><p class="subject">Оглавление</p><ol>{contents}</ol></nav>
      </aside>
      <div class="chapters">{''.join(chapter_html(item, i) for i, item in enumerate(CHAPTERS))}</div>
    </div>
  </main>
  {scripts}
</body>
</html>
'''


if __name__ == "__main__":
    for name, offline in (("index.html", False), ("offline.html", True)):
        html = render(offline)
        (ROOT / name).write_text("\n".join(line.rstrip() for line in html.splitlines()) + "\n")
