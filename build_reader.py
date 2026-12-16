"""Render the reading edition with Markdown-it.

Run with: uv run --with markdown-it-py python build_reader.py
"""
from html import escape
from pathlib import Path
import base64
import re

from markdown_it import MarkdownIt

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


def chapter_html(chapter, index):
    name, anchor, number, title, lead = chapter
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
        <nav class="chapter-actions" aria-label="Разделы работы">
          <a href="#scheme-{name}">Схема по шагам</a>
          <a href="#code-{anchor.replace('/', '-')}">Разбор кода</a>
        </nav>
      </header>
      {outline}
      <section id="scheme-{name}" class="diagram lab" data-diagram="{anchor}"></section>
      <div class="prose">{body}</div>
      <section id="code-{anchor.replace('/', '-')}" class="source-book" aria-label="Построчный разбор">
        <p><a href="#scheme-{name}">К схеме</a></p>
        <div data-sources="{anchor}"></div>
      </section>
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
                          for name in ("traces", "reader", "activities", "source-book", "diagrams", "source-reader"))
    else:
        assets = '<link rel="stylesheet" href="./style.css?v=7">'
        scripts = "".join(f'<script src="./{name}.js?v=7"></script>'
                          for name in ("traces", "reader", "activities", "source-book", "diagrams", "source-reader"))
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
    <nav aria-label="Предметы"><a href="#java">Java / ИТиП</a><a href="#siaod">СИАОД</a><a href="#tasks">Задачи</a></nav>
  </div></header>
  <main id="main">
    <div class="intro" id="home">
      <h1>Понять<br><em>лабораторные</em></h1>
      <p>Девять глав по Java и СИАОД. Смотри, как меняются данные на схеме, и переходи к строке, которая за это отвечает. Полные исходники разобраны в каждой главе.</p>
      <a class="primary intro-action" href="#plan">Открыть план</a>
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
