"""Build the line-by-line edition from the three local coursework checkouts."""

import argparse
import ast
import json
import re
from pathlib import Path

from source_notes import FILE_NOTES, FUNCTION_NOTES, IMPORTS, LINE_NOTES, NUMBERED_NOTES, TERMS

ROOT = Path(__file__).parent

PY_FILES = {
    "siaod/7": ("lab_07/lab07-substring-search-completed.py",),
    "siaod/8": ("lab_08/lab08-hash-table-completed.py",),
    "siaod/9": ("tasks/01/solution.py", "tasks/teacher/dz01-ai-code.py"),
    "siaod/10": ("tasks/02/solution.py", "lab_05/bst.py"),
    "siaod/11": ("tasks/03/solution.py",),
    "siaod/12": ("tasks/04/solution.py",),
}

def term(name):
    value = TERMS.get(name)
    return f"`{name}` ({value})" if value else f"`{name}`"


def expr(node):
    if node is None:
        return "пустое значение"
    if isinstance(node, ast.Name):
        return term(node.id)
    if isinstance(node, ast.Attribute):
        return f"поле `{node.attr}` у {expr(node.value)}"
    if isinstance(node, ast.Constant):
        return "`None` — значения нет" if node.value is None else f"`{node.value!r}`"
    if isinstance(node, ast.Subscript):
        return f"элемент {expr(node.value)} по индексу {expr(node.slice)}"
    if isinstance(node, ast.Slice):
        return f"срез от {expr(node.lower) if node.lower else 'начала'} до {expr(node.upper) if node.upper else 'конца'} (правая граница исключена)"
    if isinstance(node, (ast.List, ast.Tuple, ast.Set)):
        name = {ast.List: "список", ast.Tuple: "кортеж", ast.Set: "множество"}[type(node)]
        return f"{name} ({', '.join(expr(v) for v in node.elts)})" if node.elts else "пустой " + name
    if isinstance(node, ast.Dict):
        return "пустая карта" if not node.keys else f"карта из {len(node.keys)} пар"
    if isinstance(node, ast.BinOp):
        op = {ast.Add: "+", ast.Sub: "−", ast.Mult: "×", ast.Div: "÷", ast.FloorDiv: "целочисленное деление на",
              ast.Mod: "по модулю", ast.Pow: "в степени", ast.BitOr: "объединить с", ast.BitAnd: "пересечь с",
              ast.LShift: "сдвинуть влево на", ast.MatMult: "умножить матрично на"}.get(type(node.op), ast.unparse(node.op))
        return f"({expr(node.left)} {op} {expr(node.right)})"
    if isinstance(node, ast.Compare):
        ops = {ast.Eq: "равно", ast.NotEq: "отличается от", ast.Lt: "меньше", ast.LtE: "не больше",
               ast.Gt: "больше", ast.GtE: "не меньше", ast.Is: "это", ast.IsNot: "это не", ast.In: "входит в", ast.NotIn: "за пределами"}
        return " ".join([expr(node.left), *(f"{ops[type(op)]} {expr(v)}" for op, v in zip(node.ops, node.comparators))])
    if isinstance(node, ast.BoolOp):
        return (" и " if isinstance(node.op, ast.And) else " или ").join(f"({expr(item)})" for item in node.values)
    if isinstance(node, ast.UnaryOp):
        return ("проверка отсутствия или ложности " if isinstance(node.op, ast.Not) else "отрицание ") + expr(node.operand)
    if isinstance(node, ast.IfExp):
        return f"{expr(node.body)}, если {expr(node.test)}; иначе {expr(node.orelse)}"
    if isinstance(node, ast.Call):
        name = ast.unparse(node.func)
        args = ", ".join(expr(a) for a in node.args)
        builtins = {
            "len": "число элементов в", "ord": "код символа", "list": "новый список из",
            "set": "множество из", "sorted": "отсортированную копию", "sum": "сумму",
            "enumerate": "пары «индекс, значение» из", "range": "последовательность целых с исключённой правой границей",
            "min": "минимум из", "max": "максимум из", "int": "целое из", "str": "строку из",
            "len": "число элементов в", "reversed": "обратный порядок элементов", "round": "округление",
            "time.perf_counter": "показание точного таймера", "statistics.median": "медиану",
            "print": "вывод на экран", "Counter": "карту кратностей для", "zip": "пары из соответствующих позиций",
        }
        if name in builtins:
            return builtins[name] + (" " + args if args else "")
        if isinstance(node.func, ast.Attribute):
            action = {"append": "добавление в конец", "extend": "добавление серии в конец", "pop": "извлечение с удалением",
                      "add": "добавление в множество", "put": "запись пары", "get": "чтение ключа", "find": "поиск подстроки",
                      "writerow": "запись строки CSV", "write": "запись текста", "join": "склейку", "update": "добавление элементов",
                      "open": "открытие файла", "sort": "сортировку на месте"}.get(node.func.attr)
            if action:
                return f"{action} у {expr(node.func.value)}" + (f" с аргументами {args}" if args else "")
        return f"вызов `{name}`" + (f" с аргументами {args}" if args else "")
    if isinstance(node, (ast.ListComp, ast.SetComp, ast.GeneratorExp, ast.DictComp)):
        result = expr(node.elt) if hasattr(node, "elt") else f"ключ {expr(node.key)} и значение {expr(node.value)}"
        loops = ", затем ".join(
            f"пройти {expr(g.iter)} и взять {expr(g.target)}"
            + (f", только если {' и '.join(expr(t) for t in g.ifs)}" if g.ifs else "")
            for g in node.generators
        )
        return f"выражение, которое вычисляет {result}: {loops}"
    return "`" + ast.unparse(node) + "`"


def py_statement(node):
    if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
        args = ", ".join(term(a.arg) for a in node.args.args)
        return FUNCTION_NOTES.get(node.name, f"Начало функции `{node.name}`. Вход: {args or 'без позиционных аргументов'}.")
    if isinstance(node, ast.ClassDef):
        return FUNCTION_NOTES.get(node.name, f"Объявляем класс `{node.name}`: его методы и поля идут внутри блока.")
    if isinstance(node, (ast.Import, ast.ImportFrom)):
        return "Подключаем " + ", ".join(IMPORTS.get(n.name, f"`{n.name}`") + (f" под именем `{n.asname}`" if n.asname else "") for n in node.names) + "."
    if isinstance(node, (ast.Assign, ast.AnnAssign)):
        targets = node.targets if isinstance(node, ast.Assign) else [node.target]
        return f"Записываем {expr(node.value)} в " + ", ".join(expr(t) for t in targets) + "."
    if isinstance(node, ast.AugAssign):
        action = {ast.Add: "Прибавляем", ast.Sub: "Вычитаем", ast.Mult: "Домножаем на"}.get(type(node.op), "Обновляем с учётом")
        return f"{action} {expr(node.value)}. Меняется {expr(node.target)}."
    if isinstance(node, ast.Return):
        return f"Завершаем функцию и отдаём {expr(node.value)}." if node.value else "Завершаем функцию сразу; следующие строки этого блока не выполняются."
    if isinstance(node, (ast.If, ast.While)):
        return ("Повторяем блок, пока " if isinstance(node, ast.While) else "Выполняем следующий блок, если ") + expr(node.test) + "."
    if isinstance(node, ast.For):
        return f"Перебираем {expr(node.iter)}. Текущий элемент получает имя {expr(node.target)}."
    if isinstance(node, ast.Assert):
        return f"Проверяем, что {expr(node.test)}. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
    if isinstance(node, ast.Raise):
        return f"Прерываем обычное выполнение: сигнал об ошибке через {expr(node.exc)}."
    if isinstance(node, ast.Delete):
        return f"Удаляем {', '.join(expr(t) for t in node.targets)}. Индексы после удалённой позиции сдвигаются, если это список."
    if isinstance(node, ast.With):
        return "Открываем контекст: " + "; ".join(expr(i.context_expr) + (f" под именем {expr(i.optional_vars)}" if i.optional_vars else "") for i in node.items) + ". При выходе ресурс закрывается."
    if isinstance(node, ast.Expr):
        return "Выполняем " + expr(node.value) + "; эта строка не сохраняет отдельный возвращённый результат."
    if isinstance(node, ast.ExceptHandler):
        return f"Сюда попадаем только при исключении {expr(node.type)} из блока try."
    if isinstance(node, ast.Try):
        return "Пробуем выполнить блок; обработчики ниже задают реакцию на ошибки."
    if isinstance(node, ast.Break):
        return "Выходим из ближайшего цикла; к следующей итерации не переходим."
    if isinstance(node, ast.Continue):
        return "Пропускаем остаток текущей итерации и идём к следующей."
    if isinstance(node, ast.Pass):
        return "Оставляем ветку пустой: в этом случае дополнительно ничего не выполняется."
    return None


def explain_python(code):
    result, doc_lines, continuation = {}, {}, {}
    tree = ast.parse(code)
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.ClassDef, ast.FunctionDef)) and node.body:
            start = node.body[0]
            if isinstance(start, ast.Expr) and isinstance(start.value, ast.Constant) and isinstance(start.value.value, str):
                first = start.value.value.strip().splitlines()[0] if start.value.value.strip() else ""
                for line in range(start.lineno, start.end_lineno + 1):
                    doc_lines[line] = f"Часть описания: {first} Эта строка документирует код, внутри алгоритма действия здесь нет."
        if isinstance(node, (ast.stmt, ast.ExceptHandler)):
            text = py_statement(node)
            if text:
                result.setdefault(node.lineno, []).append(text)
                compound = isinstance(node, (ast.If, ast.While, ast.For, ast.With, ast.Try, ast.ClassDef, ast.FunctionDef, ast.ExceptHandler))
                end = node.body[0].lineno - 1 if compound and node.body else node.end_lineno
                for line in range(node.lineno + 1, end + 1):
                    continuation[line] = f"Продолжение выражения со строки {node.lineno}. {text}"
    lines = code.splitlines()
    notes = []
    for i, line in enumerate(lines, 1):
        content = line.strip()
        if not content:
            notes.append("")
        elif i in doc_lines:
            notes.append(doc_lines[i])
        elif i in result:
            notes.append(" ".join(result[i]))
        elif content.startswith("else:"):
            notes.append("Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break.")
        elif content.startswith("finally:"):
            notes.append("Этот блок выполняется и при обычном выходе, и при исключении.")
        elif content.startswith("#"):
            notes.append("Комментарий для читателя. Python пропускает его при выполнении.")
        elif content.startswith("@"):
            notes.append("Декоратор относится к объявлению ниже; @property позволяет читать метод как атрибут.")
        else:
            notes.append(continuation.get(i, "Продолжение многострочного выражения: эта строка задаёт часть аргументов, условия или результата из предыдущей строки."))
    return notes


def explain_java_line(content):
    if not content:
        return ""
    if content.startswith("package "):
        return "Указывает пакет Java. Полное имя классов этого файла начинается с " + content[8:-1] + "."
    if content.startswith("import "):
        name = content.rstrip(";").split(".")[-1]
        return "Подключаем " + IMPORTS.get(name, f"`{content[7:-1]}`") + " для использования короткого имени в файле."
    if content.startswith(("//", "*", "/*")):
        return "Комментарий для читателя. Java не выполняет этот текст."
    if content.startswith("@"):
        return {"@Test": "JUnit запускает следующий метод как отдельный тест.",
                "@Override": "Компилятор проверяет, что метод действительно переопределяет объявленный контракт.",
                "@FunctionalInterface": "Компилятор проверяет наличие ровно одного абстрактного метода, чтобы интерфейс подходил для лямбды."}.get(content, "Аннотация относится к объявлению ниже.")
    if content == "}":
        return "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
    if content.startswith("})") or content.startswith(");"):
        return "Закрываем вызов или вложенную лямбду; её значения передаются во внешний вызов."
    match = re.match(r"(?:[\w<>?,.\[\] ]+ )?(\w+)\(([^)]*)\)\s*(?:throws [\w, ]*)?\s*\{$", content)
    if match and match[1] not in {"if", "for", "while", "switch", "catch"}:
        name, args = match.groups()
        return FUNCTION_NOTES.get(name, f"Входим в метод `{name}`. {('Его параметры: ' + args + '.') if args else 'Аргументы не требуются.'}")
    if content.startswith("return"):
        value = content[6:].strip().rstrip(";")
        return f"Завершаем этот метод и возвращаем `{value}`." if value else "Выходим из метода; следующие строки этой ветки не выполняются."
    if content.startswith("throw new "):
        return f"Останавливаем обычное выполнение: `{content[10:].rstrip(';')}` описывает причину ошибки."
    if content.startswith("if ("):
        return f"Выполняем следующий блок только при условии `{content[3:].rstrip(' {')}`."
    if content.startswith("for ("):
        return f"Начинаем проход: `{content[4:].rstrip(' {')}`. Тело повторяется для каждого значения или индекса."
    if "catch (" in content:
        return "Обрабатываем только исключение указанного типа из связанного блока try."
    if "finally" in content:
        return "Выполняем этот блок при любом выходе из try, в том числе при исключении."
    if content == "try {":
        return "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
    if content.startswith("assert"):
        test = content.split("(", 1)[0]
        return {"assertEquals": "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй).",
                "assertTrue": "Тест проходит эту строку только если выражение истинно.",
                "assertFalse": "Тест проходит эту строку только если выражение ложно.",
                "assertThrows": "JUnit выполняет переданную лямбду и ожидает исключение заданного типа.",
                "assertSame": "Проверяем, что обе ссылки указывают на один и тот же объект.",
                "assertNotSame": "Проверяем, что результат и исходный контейнер — разные объекты.",
                "assertInstanceOf": "Проверяем тип полученного объекта.",
                "assertTimeoutPreemptively": "JUnit ограничивает время проверки, чтобы зависание завершилось ошибкой."}.get(test, "Проверяем ожидаемое поведение через JUnit.")
    match = re.match(r"(.*?)\s*=\s*(.*)", content)
    if match and not content.startswith(".") and "==" not in content:
        left, right = match.groups()
        name = left.split()[-1]
        return f"Сохраняем `{right.rstrip(';')}` в {term(name)}." + (" Ссылка или значение объявлены final и после присваивания не меняются." if "final " in left else "")
    if re.search(r"\b(class|interface|record|enum)\b", content):
        return "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
    if content.startswith("."):
        return f"Продолжаем цепочку: предыдущий результат передаётся в `{content[1:].rstrip(';')}`."
    if content.endswith(";") and "(" in content:
        return f"Выполняем `{content.rstrip(';')}` в текущем блоке."
    return "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."


def build_file(label, file, url):
    code = file.read_text()
    raw = code.splitlines()
    notes = explain_python(code) if file.suffix == ".py" else [explain_java_line(line.strip()) for line in raw]
    overrides = LINE_NOTES.get(label, {})
    for pattern, explanation in overrides.items():
        matched = False
        for i, line in enumerate(raw):
            if line.strip() == pattern:
                notes[i] = explanation
                matched = True
        if not matched:
            raise ValueError(f"{label}: пропала строка {pattern!r}")
    for i, explanation in NUMBERED_NOTES.get(label, {}).items():
        if not (1 <= i <= len(raw)) or not raw[i - 1].strip():
            raise ValueError(f"{label}: annotation targets empty or missing line {i}")
        notes[i - 1] = explanation
    if len(raw) != len(notes) or any(line.strip() and not note for line, note in zip(raw, notes)):
        raise ValueError(f"В {label} есть необъяснённые строки")
    return {"name": file.name, "path": label, "url": url, "description": FILE_NOTES.get(label, ""),
            "rows": list(zip(raw, notes))}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("java06", "java07", "java08", "siaod"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    output = {}
    for lab, branch in ((6, "lab/06-generics"), (7, "lab/07-streams"), (8, None)):
        root = getattr(args, f"java{lab:02}")
        key = f"java/{lab - 5}"
        output[key] = []
        for file in sorted((root / f"lab{lab:02}" / "src").rglob("*.java")):
            path = file.relative_to(root).as_posix()
            label = f"java{lab}/{file.name}"
            base = f"https://github.com/Flameek/java-labs-flameek/blob/{branch}/"
            output[key].append(build_file(label, file, base + path if branch else None))
    for key, paths in PY_FILES.items():
        output[key] = [build_file(p, args.siaod / p, "https://github.com/Flameek/second_year/blob/main/" + p) for p in paths]
    (ROOT / "source-book.js").write_text("const sourceBook = " + json.dumps(output, ensure_ascii=False, indent=2) + ";\n")


if __name__ == "__main__":
    main()
