# ITIP · LAB-06. Дженерики и коллекции

[К оглавлению](../../README.md)

## Новые механизмы: прочитай сначала

### Generics: <T>, <K,V> и <>
Раньше мы писали классы под конкретный тип. Теперь тип можно передать классу как параметр.

```java
Box<String> text = new Box<>("cat");
Box<Integer> number = new Box<>(10);
```
T — имя параметра типа, не ключевое слово. В первом объекте T означает String, во втором Integer. Компилятор не позволит записать число в Box<String>. Пустые <> справа означают, что компилятор сам выводит тип. int нельзя передать как параметр типа, поэтому используется Integer. Преобразование int в Integer называется autoboxing, обратное — unboxing.

### Comparator и сравнение по двум полям
Comparator<T> — интерфейс, который задаёт порядок объектов. compare(a,b) возвращает отрицательное число, ноль или положительное число: a раньше, равен по порядку или позже b. В нашем коде сначала Integer.compare сравнивает featureCount, затем при равенстве compareTo сравнивает id. Ноль не обязательно означает equals.

### Новые операции коллекций
- getOrDefault(key,0): вернуть значение ключа либо 0, если ключ отсутствует. Сам метод ничего не вставляет.
- counts.put(status, counts.getOrDefault(status,0)+1): прочитать старый счётчик, увеличить, записать обратно.
- new ArrayList<>(samples): создать новый список с теми же ссылками на элементы, а не глубокую копию объектов.
- result.sort(comparator): изменить порядок элементов именно в result.
- remove(index): удалить и вернуть элемент по индексу; get(index) только читает.

### Стек
LIFO — последний добавленный выходит первым. push добавляет, pop удаляет и возвращает, peek читает без удаления. Последний индекс равен size()-1. NoSuchElementException сообщает, что требуемого элемента нет.

Лямбда () -> stack.push(null) и ссылка stack::pop встречаются в тестах; подробно эти механизмы раскрываются в ЛР 7.

## Что нужно сделать
Создать универсальную коробку Box, стек Stack и три операции над наблюдениями: подсчёт статусов, уникальные источники и сортировку без изменения входа.

## Как связаны файлы
Box и Stack — самостоятельные упражнения. DataSample хранит запись, SampleStatus задаёт допустимые статусы, SampleAnalytics обрабатывает список, SampleComparator определяет порядок. Тесты вызывают эти классы и проверяют результат.

**T** — параметр типа: Box<String> хранит строки, Box<Integer> — числа. **List** сохраняет порядок и повторы, **Set** хранит уникальные элементы, **Map** связывает ключ со значением. Стек работает по LIFO: последним положили, первым забрали.

## Общая схема

```mermaid
flowchart TD
A["Список наблюдений"] --> B["Подсчёт статусов: Map"]
A --> C["Уникальные источники: Set"]
A --> D["Копия списка и Comparator"]
E["push A"] --> F["push B"] --> G["peek B"] --> H["pop B"] --> I["Остался A"]
```

## Файлы и построчный разбор

### Box.java

Самый маленький пример дженерика: одно поле хранит значение типа, выбранного вызывающим кодом.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/Box.java)

```java
package edu.course.lab06;

public class Box<T> {
    private T value;

    public Box(T value) {
        this.value = value;
    }

    public T get() {
        return value;
    }

    public void set(T value) {
        this.value = value;
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `public class Box<T> {` | T — параметр типа всего класса. В Box<String> он становится String, а в Box<Integer> — Integer. |
| 4 | `private T value;` | Каждый экземпляр Box хранит своё поле value. private закрывает прямой доступ из других классов. |
| 6 | `public Box(T value) {` | Конструктор принимает первое значение того же типа T, который выбрали при создании коробки. |
| 7 | `this.value = value;` | this.value — поле созданного объекта; value справа — аргумент конструктора. |
| 8 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 10 | `public T get() {` | Метод get объявляет выход T. Поэтому у Box<String> он возвращает строку без приведения типа. |
| 11 | `return value;` | Читаем текущее содержимое поля; коробка остаётся прежней. |
| 12 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 14 | `public void set(T value) {` | set принимает значение типа T и ничего не возвращает. Передачу неподходящего типа проверит компилятор. |
| 15 | `this.value = value;` | Меняем поле текущей коробки. Значения других экземпляров не затрагиваются. |
| 16 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 17 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### DataSample.java

Модель наблюдения с проверкой полей в конструкторе.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/DataSample.java)

```java
package edu.course.lab06;

public class DataSample {
    private final String id;
    private final String label;
    private final String source;
    private final int featureCount;
    private final SampleStatus status;

    public DataSample(String id, String label, String source,
                      int featureCount, SampleStatus status) {
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("Invalid id");
        }
        if (label == null || label.isBlank()) {
            throw new IllegalArgumentException("Invalid label");
        }
        if (source == null || source.isBlank()) {
            throw new IllegalArgumentException("Invalid source");
        }
        if (featureCount <= 0) {
            throw new IllegalArgumentException("Invalid feature count");
        }
        if (status == null) {
            throw new IllegalArgumentException("Invalid status");
        }
        this.id = id;
        this.label = label;
        this.source = source;
        this.featureCount = featureCount;
        this.status = status;
    }

    public String id() {
        return id;
    }

    public String label() {
        return label;
    }

    public String source() {
        return source;
    }

    public int featureCount() {
        return featureCount;
    }

    public SampleStatus status() {
        return status;
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `public class DataSample {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 4 | `private final String id;` | Сохраняем ID, по которому компаратор разрешает равенство числа признаков. |
| 5 | `private final String label;` | Храним текстовую метку наблюдения — например, название класса объекта. |
| 6 | `private final String source;` | Храним источник данных. SampleAnalytics собирает по этому полю уникальные источники. |
| 7 | `private final int featureCount;` | Число признаков служит основным ключом сортировки. Тип int хранит целое число. |
| 8 | `private final SampleStatus status;` | Состояние записи имеет тип SampleStatus, ограниченный объявленными значениями перечисления. |
| 10 | `public DataSample(String id, String label, String source,` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 11 | `int featureCount, SampleStatus status) {` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 12 | `if (id == null \|\| id.isBlank()) {` | Проверяем, что ID задан и содержит хотя бы один непробельный символ. При null вторая половина проверки не выполняется. |
| 13 | `throw new IllegalArgumentException("Invalid id");` | Останавливаем обычное выполнение: `IllegalArgumentException("Invalid id")` описывает причину ошибки. |
| 14 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 15 | `if (label == null \|\| label.isBlank()) {` | Метка должна быть задана и непуста после учёта пробелов. |
| 16 | `throw new IllegalArgumentException("Invalid label");` | Останавливаем обычное выполнение: `IllegalArgumentException("Invalid label")` описывает причину ошибки. |
| 17 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 18 | `if (source == null \|\| source.isBlank()) {` | Источник должен быть задан, чтобы его можно было включить в множество источников. |
| 19 | `throw new IllegalArgumentException("Invalid source");` | Останавливаем обычное выполнение: `IllegalArgumentException("Invalid source")` описывает причину ошибки. |
| 20 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 21 | `if (featureCount <= 0) {` | Отбрасываем ноль и отрицательные числа признаков. |
| 22 | `throw new IllegalArgumentException("Invalid feature count");` | Останавливаем обычное выполнение: `IllegalArgumentException("Invalid feature count")` описывает причину ошибки. |
| 23 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 24 | `if (status == null) {` | Отбрасываем пустую ссылку на статус. Подходящий объект всегда несёт одно из состояний перечисления. |
| 25 | `throw new IllegalArgumentException("Invalid status");` | Останавливаем обычное выполнение: `IllegalArgumentException("Invalid status")` описывает причину ошибки. |
| 26 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 27 | `this.id = id;` | Сохраняем `id` в `this.id`. |
| 28 | `this.label = label;` | Сохраняем `label` в `this.label`. |
| 29 | `this.source = source;` | Сохраняем `source` в `this.source`. |
| 30 | `this.featureCount = featureCount;` | Сохраняем `featureCount` в `this.featureCount`. |
| 31 | `this.status = status;` | Сохраняем `status` в `this.status`. |
| 32 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 34 | `public String id() {` | Входим в метод `id`. Аргументы не требуются. |
| 35 | `return id;` | Завершаем этот метод и возвращаем `id`. |
| 36 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 38 | `public String label() {` | Входим в метод `label`. Аргументы не требуются. |
| 39 | `return label;` | Завершаем этот метод и возвращаем `label`. |
| 40 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 42 | `public String source() {` | Входим в метод `source`. Аргументы не требуются. |
| 43 | `return source;` | Завершаем этот метод и возвращаем `source`. |
| 44 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 46 | `public int featureCount() {` | Входим в метод `featureCount`. Аргументы не требуются. |
| 47 | `return featureCount;` | Завершаем этот метод и возвращаем `featureCount`. |
| 48 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 50 | `public SampleStatus status() {` | Входим в метод `status`. Аргументы не требуются. |
| 51 | `return status;` | Завершаем этот метод и возвращаем `status`. |
| 52 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 53 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### SampleAnalytics.java

Три операции: сгруппировать по статусу, собрать источники и отсортировать копию.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleAnalytics.java)

```java
package edu.course.lab06;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class SampleAnalytics {
    public static Map<SampleStatus, Integer> countByStatus(List<DataSample> samples) {
        Map<SampleStatus, Integer> counts = new HashMap<>();
        for (DataSample sample : samples) {
            SampleStatus status = sample.status();
            counts.put(status, counts.getOrDefault(status, 0) + 1);
        }
        return counts;
    }

    public static Set<String> uniqueSources(List<DataSample> samples) {
        Set<String> sources = new HashSet<>();
        for (DataSample sample : samples) {
            sources.add(sample.source());
        }
        return sources;
    }

    public static List<DataSample> sortedSamples(List<DataSample> samples) {
        List<DataSample> result = new ArrayList<>(samples);
        result.sort(new SampleComparator());
        return result;
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `import java.util.ArrayList;` | Подключаем список на растущем массиве для использования короткого имени в файле. |
| 4 | `import java.util.HashMap;` | Подключаем хеш-реализацию карты для использования короткого имени в файле. |
| 5 | `import java.util.HashSet;` | Подключаем хеш-реализацию множества для использования короткого имени в файле. |
| 6 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 7 | `import java.util.Map;` | Подключаем интерфейс карты ключей и значений для использования короткого имени в файле. |
| 8 | `import java.util.Set;` | Подключаем интерфейс множества для использования короткого имени в файле. |
| 10 | `public class SampleAnalytics {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 11 | `public static Map<SampleStatus, Integer> countByStatus(List<DataSample> samples) {` | Перебираем все наблюдения и обновляем счётчик их статуса. |
| 12 | `Map<SampleStatus, Integer> counts = new HashMap<>();` | Сохраняем `new HashMap<>()` в `counts` (карта счётчиков). |
| 13 | `for (DataSample sample : samples) {` | Начинаем проход: `(DataSample sample : samples)`. Тело повторяется для каждого значения или индекса. |
| 14 | `SampleStatus status = sample.status();` | Сохраняем `sample.status()` в `status` (состояние наблюдения). |
| 15 | `counts.put(status, counts.getOrDefault(status, 0) + 1);` | Берём старый счётчик статуса или 0, прибавляем 1 и заменяем значение по тому же ключу. Второй READY переводит 1 в 2. |
| 16 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 17 | `return counts;` | Завершаем этот метод и возвращаем `counts`. |
| 18 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 20 | `public static Set<String> uniqueSources(List<DataSample> samples) {` | Собираем уникальные названия источников в HashSet. |
| 21 | `Set<String> sources = new HashSet<>();` | Сохраняем `new HashSet<>()` в `sources`. |
| 22 | `for (DataSample sample : samples) {` | Начинаем проход: `(DataSample sample : samples)`. Тело повторяется для каждого значения или индекса. |
| 23 | `sources.add(sample.source());` | Читаем источник наблюдения и добавляем его в множество. Если A уже есть, размер множества не увеличивается. |
| 24 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 25 | `return sources;` | Завершаем этот метод и возвращаем `sources`. |
| 26 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 28 | `public static List<DataSample> sortedSamples(List<DataSample> samples) {` | Строим отсортированный ответ по числу признаков, затем по ID, не переставляя элементы входного списка. |
| 29 | `List<DataSample> result = new ArrayList<>(samples);` | Копируем последовательность ссылок в новый список. Переставлять result можно, исходный порядок samples не изменится. |
| 30 | `result.sort(new SampleComparator());` | Метод sort переставляет элементы копии. SampleComparator отвечает на вопрос, какая из двух записей должна идти раньше. |
| 31 | `return result;` | Завершаем этот метод и возвращаем `result`. |
| 32 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 33 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### SampleComparator.java

Правило сравнения наблюдений для сортировки.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleComparator.java)

```java
package edu.course.lab06;

import java.util.Comparator;

public class SampleComparator implements Comparator<DataSample> {
    @Override
    public int compare(DataSample first, DataSample second) {
        int result = Integer.compare(first.featureCount(), second.featureCount());
        if (result != 0) {
            return result;
        }
        return first.id().compareTo(second.id());
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `import java.util.Comparator;` | Подключаем контракт сравнения двух объектов для использования короткого имени в файле. |
| 5 | `public class SampleComparator implements Comparator<DataSample> {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 6 | `@Override` | Компилятор проверяет, что метод действительно переопределяет объявленный контракт. |
| 7 | `public int compare(DataSample first, DataSample second) {` | Сначала сравниваем количество признаков. ID становится вторым ключом только при равенстве первого. |
| 8 | `int result = Integer.compare(first.featureCount(), second.featureCount());` | Сравниваем признаки без вычитания. Результат отрицателен, когда первое число меньше, и равен нулю при ничьей. |
| 9 | `if (result != 0) {` | Выполняем следующий блок только при условии `(result != 0)`. |
| 10 | `return result;` | Завершаем этот метод и возвращаем `result`. |
| 11 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 12 | `return first.id().compareTo(second.id());` | Сюда попадаем при равном числе признаков. ID S-101 идёт перед S-103 по строковому порядку. |
| 13 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 14 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### SampleStatus.java

Три допустимых состояния наблюдения.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleStatus.java)

```java
package edu.course.lab06;

public enum SampleStatus {
    NEW,
    READY,
    REJECT
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `public enum SampleStatus {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 4 | `NEW,` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 5 | `READY,` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 6 | `REJECT` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 7 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### Stack.java

Стек LIFO на ArrayList. Вершина совпадает с последней занятой ячейкой.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/Stack.java)

```java
package edu.course.lab06;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

public final class Stack<T> {
    private final List<T> items = new ArrayList<>();

    public void push(T value) {
        if (value == null) {
            throw new IllegalArgumentException("Null values are not allowed");
        }
        items.add(value);
    }

    public T pop() {
        if (isEmpty()) {
            throw new NoSuchElementException("Stack is empty");
        }
        return items.remove(items.size() - 1);
    }

    public T peek() {
        if (isEmpty()) {
            throw new NoSuchElementException("Stack is empty");
        }
        return items.get(items.size() - 1);
    }

    public int size() {
        return items.size();
    }

    public boolean isEmpty() {
        return items.isEmpty();
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `import java.util.ArrayList;` | Подключаем список на растущем массиве для использования короткого имени в файле. |
| 4 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 5 | `import java.util.NoSuchElementException;` | Подключаем исключение для операции над отсутствующим элементом для использования короткого имени в файле. |
| 7 | `public final class Stack<T> {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 8 | `private final List<T> items = new ArrayList<>();` | Поле items объявлено через интерфейс List<T>, но фактически хранит ArrayList<T>. final закрепляет ссылку; содержимое массива всё ещё можно менять. |
| 10 | `public void push(T value) {` | Кладём значение на вершину стека, то есть в конец списка. |
| 11 | `if (value == null) {` | Выполняем следующий блок только при условии `(value == null)`. |
| 12 | `throw new IllegalArgumentException("Null values are not allowed");` | Останавливаем обычное выполнение: `IllegalArgumentException("Null values are not allowed")` описывает причину ошибки. |
| 13 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 14 | `items.add(value);` | Выполняем `items.add(value)` в текущем блоке. |
| 15 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 17 | `public T pop() {` | Возвращаем вершину и удаляем её из стека; пустой стек обрабатывается отдельно. |
| 18 | `if (isEmpty()) {` | Выполняем следующий блок только при условии `(isEmpty())`. |
| 19 | `throw new NoSuchElementException("Stack is empty");` | Останавливаем обычное выполнение: `NoSuchElementException("Stack is empty")` описывает причину ошибки. |
| 20 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 21 | `return items.remove(items.size() - 1);` | При размере 3 последний индекс равен 2. remove(2) удаляет именно позицию, возвращает прежнее значение и уменьшает размер до 2. |
| 22 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 24 | `public T peek() {` | Читаем вершину без удаления; размер списка остаётся прежним. |
| 25 | `if (isEmpty()) {` | Выполняем следующий блок только при условии `(isEmpty())`. |
| 26 | `throw new NoSuchElementException("Stack is empty");` | Останавливаем обычное выполнение: `NoSuchElementException("Stack is empty")` описывает причину ошибки. |
| 27 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 28 | `return items.get(items.size() - 1);` | При размере 3 читаем позицию 2. get возвращает элемент, сохраняя его в списке. |
| 29 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 31 | `public int size() {` | Возвращаем текущее количество элементов стека. |
| 32 | `return items.size();` | Завершаем этот метод и возвращаем `items.size()`. |
| 33 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 35 | `public boolean isEmpty() {` | Проверяем, есть ли элементы в стеке. Этот же метод нужен перед обращением к последнему индексу. |
| 36 | `return items.isEmpty();` | Завершаем этот метод и возвращаем `items.isEmpty()`. |
| 37 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 38 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### BoxTest.java



[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/BoxTest.java)

```java
package edu.course.lab06;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class BoxTest {
    @Test
    void storesString() {
        Box<String> box = new Box<>("cat");
        assertEquals("cat", box.get());
        box.set("dog");
        assertEquals("dog", box.get());
        // box.set(123); // Does not compile: Box<String> accepts String.
    }

    @Test
    void storesInteger() {
        Box<Integer> box = new Box<>(10);
        assertEquals(Integer.valueOf(10), box.get());
        box.set(20);
        assertEquals(Integer.valueOf(20), box.get());
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `import org.junit.jupiter.api.Test;` | Подключаем аннотацию тестов JUnit для использования короткого имени в файле. |
| 4 | `import static org.junit.jupiter.api.Assertions.*;` | Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле. |
| 6 | `class BoxTest {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 7 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 8 | `void storesString() {` | Входим в метод `storesString`. Аргументы не требуются. |
| 9 | `Box<String> box = new Box<>("cat");` | Сохраняем `new Box<>("cat")` в `box`. |
| 10 | `assertEquals("cat", box.get());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 11 | `box.set("dog");` | Выполняем `box.set("dog")` в текущем блоке. |
| 12 | `assertEquals("dog", box.get());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 13 | `// box.set(123); // Does not compile: Box<String> accepts String.` | Комментарий для читателя. Java не выполняет этот текст. |
| 14 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 16 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 17 | `void storesInteger() {` | Входим в метод `storesInteger`. Аргументы не требуются. |
| 18 | `Box<Integer> box = new Box<>(10);` | Сохраняем `new Box<>(10)` в `box`. |
| 19 | `assertEquals(Integer.valueOf(10), box.get());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 20 | `box.set(20);` | Выполняем `box.set(20)` в текущем блоке. |
| 21 | `assertEquals(Integer.valueOf(20), box.get());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 22 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 23 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### SampleAnalyticsTest.java



[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/SampleAnalyticsTest.java)

```java
package edu.course.lab06;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SampleAnalyticsTest {
    private final DataSample a = new DataSample("S-103", "cat", "camera-1", 128, SampleStatus.READY);
    private final DataSample b = new DataSample("S-102", "dog", "camera-2", 64, SampleStatus.NEW);
    private final DataSample c = new DataSample("S-101", "bird", "camera-1", 128, SampleStatus.READY);
    private final DataSample d = new DataSample("S-104", "tree", "camera-3", 256, SampleStatus.REJECT);

    @Test
    void countsSamplesByStatus() {
        assertEquals(Map.of(SampleStatus.READY, 2, SampleStatus.NEW, 1,
                SampleStatus.REJECT, 1), SampleAnalytics.countByStatus(List.of(a, b, c, d)));
    }

    @Test
    void removesDuplicateSources() {
        assertEquals(Set.of("camera-1", "camera-2", "camera-3"),
                SampleAnalytics.uniqueSources(List.of(a, b, c, d)));
    }

    @Test
    void sortsByFeatureCountThenIdWithoutChangingOriginal() {
        List<DataSample> input = new ArrayList<>(List.of(a, b, d, c));
        List<DataSample> sorted = SampleAnalytics.sortedSamples(input);
        assertEquals(List.of(b, c, a, d), sorted);
        assertEquals(List.of(a, b, d, c), input);
        assertNotSame(input, sorted);
    }

    @Test
    void acceptsUnmodifiableList() {
        List<DataSample> input = List.of(a, b);
        assertEquals(List.of(b, a), SampleAnalytics.sortedSamples(input));
        assertEquals(List.of(a, b), input);
    }

    @Test
    void handlesEmptyInput() {
        List<DataSample> empty = List.of();
        assertTrue(SampleAnalytics.countByStatus(empty).isEmpty());
        assertTrue(SampleAnalytics.uniqueSources(empty).isEmpty());
        assertTrue(SampleAnalytics.sortedSamples(empty).isEmpty());
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `import java.util.ArrayList;` | Подключаем список на растущем массиве для использования короткого имени в файле. |
| 4 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 5 | `import java.util.Map;` | Подключаем интерфейс карты ключей и значений для использования короткого имени в файле. |
| 6 | `import java.util.Set;` | Подключаем интерфейс множества для использования короткого имени в файле. |
| 7 | `import org.junit.jupiter.api.Test;` | Подключаем аннотацию тестов JUnit для использования короткого имени в файле. |
| 8 | `import static org.junit.jupiter.api.Assertions.*;` | Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле. |
| 10 | `class SampleAnalyticsTest {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 11 | `private final DataSample a = new DataSample("S-103", "cat", "camera-1", 128, SampleStatus.READY);` | Сохраняем `new DataSample("S-103", "cat", "camera-1", 128, SampleStatus.READY)` в `a` (входной массив или вектор). Ссылка или значение объявлены final и после присваивания не меняются. |
| 12 | `private final DataSample b = new DataSample("S-102", "dog", "camera-2", 64, SampleStatus.NEW);` | Сохраняем `new DataSample("S-102", "dog", "camera-2", 64, SampleStatus.NEW)` в `b`. Ссылка или значение объявлены final и после присваивания не меняются. |
| 13 | `private final DataSample c = new DataSample("S-101", "bird", "camera-1", 128, SampleStatus.READY);` | Сохраняем `new DataSample("S-101", "bird", "camera-1", 128, SampleStatus.READY)` в `c`. Ссылка или значение объявлены final и после присваивания не меняются. |
| 14 | `private final DataSample d = new DataSample("S-104", "tree", "camera-3", 256, SampleStatus.REJECT);` | Сохраняем `new DataSample("S-104", "tree", "camera-3", 256, SampleStatus.REJECT)` в `d`. Ссылка или значение объявлены final и после присваивания не меняются. |
| 16 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 17 | `void countsSamplesByStatus() {` | Входим в метод `countsSamplesByStatus`. Аргументы не требуются. |
| 18 | `assertEquals(Map.of(SampleStatus.READY, 2, SampleStatus.NEW, 1,` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 19 | `SampleStatus.REJECT, 1), SampleAnalytics.countByStatus(List.of(a, b, c, d)));` | Выполняем `SampleStatus.REJECT, 1), SampleAnalytics.countByStatus(List.of(a, b, c, d)))` в текущем блоке. |
| 20 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 22 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 23 | `void removesDuplicateSources() {` | Входим в метод `removesDuplicateSources`. Аргументы не требуются. |
| 24 | `assertEquals(Set.of("camera-1", "camera-2", "camera-3"),` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 25 | `SampleAnalytics.uniqueSources(List.of(a, b, c, d)));` | Выполняем `SampleAnalytics.uniqueSources(List.of(a, b, c, d)))` в текущем блоке. |
| 26 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 28 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 29 | `void sortsByFeatureCountThenIdWithoutChangingOriginal() {` | Входим в метод `sortsByFeatureCountThenIdWithoutChangingOriginal`. Аргументы не требуются. |
| 30 | `List<DataSample> input = new ArrayList<>(List.of(a, b, d, c));` | Создаём изменяемый вход. Записи a и c имеют одинаковое число признаков, их ID позволяют проверить второй ключ. |
| 31 | `List<DataSample> sorted = SampleAnalytics.sortedSamples(input);` | Получаем список, который вернула сортировка. Дальше проверим его независимо от входа. |
| 32 | `assertEquals(List.of(b, c, a, d), sorted);` | Сравниваем выдачу с порядком b, c, a, d; c должно идти перед a при равном числе признаков. |
| 33 | `assertEquals(List.of(a, b, d, c), input);` | Вход обязан сохранить прежний порядок a, b, d, c. |
| 34 | `assertNotSame(input, sorted);` | Проверяем разные объекты списков, а не только их содержимое. Так тест ловит возврат входного списка. |
| 35 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 37 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 38 | `void acceptsUnmodifiableList() {` | Входим в метод `acceptsUnmodifiableList`. Аргументы не требуются. |
| 39 | `List<DataSample> input = List.of(a, b);` | Сохраняем `List.of(a, b)` в `input`. |
| 40 | `assertEquals(List.of(b, a), SampleAnalytics.sortedSamples(input));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 41 | `assertEquals(List.of(a, b), input);` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 42 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 44 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 45 | `void handlesEmptyInput() {` | Входим в метод `handlesEmptyInput`. Аргументы не требуются. |
| 46 | `List<DataSample> empty = List.of();` | Сохраняем `List.of()` в `empty`. |
| 47 | `assertTrue(SampleAnalytics.countByStatus(empty).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 48 | `assertTrue(SampleAnalytics.uniqueSources(empty).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 49 | `assertTrue(SampleAnalytics.sortedSamples(empty).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 50 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 51 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### StackTest.java



[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/StackTest.java)

```java
package edu.course.lab06;

import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class StackTest {
    @Test
    void startsEmpty() {
        Stack<String> stack = new Stack<>();
        assertTrue(stack.isEmpty());
        assertEquals(0, stack.size());
    }

    @Test
    void pushUpdatesSize() {
        Stack<Integer> stack = new Stack<>();
        stack.push(10);
        stack.push(20);
        assertFalse(stack.isEmpty());
        assertEquals(2, stack.size());
    }

    @Test
    void peekDoesNotRemove() {
        Stack<String> stack = new Stack<>();
        stack.push("first");
        stack.push("last");
        assertEquals("last", stack.peek());
        assertEquals(2, stack.size());
    }

    @Test
    void popFollowsLifo() {
        Stack<Integer> stack = new Stack<>();
        stack.push(10);
        stack.push(20);
        stack.push(30);
        assertEquals(Integer.valueOf(30), stack.pop());
        assertEquals(Integer.valueOf(20), stack.pop());
        assertEquals(Integer.valueOf(10), stack.pop());
        assertTrue(stack.isEmpty());
    }

    @Test
    void worksWithStrings() {
        Stack<String> stack = new Stack<>();
        stack.push("cat");
        stack.push("dog");
        assertEquals("dog", stack.pop());
        assertEquals("cat", stack.peek());
    }

    @Test
    void rejectsNull() {
        Stack<String> stack = new Stack<>();
        assertThrows(IllegalArgumentException.class, () -> stack.push(null));
        assertTrue(stack.isEmpty());
    }

    @Test
    void emptyPopThrows() {
        Stack<Integer> stack = new Stack<>();
        assertThrows(NoSuchElementException.class, stack::pop);
    }

    @Test
    void emptyPeekThrows() {
        Stack<Integer> stack = new Stack<>();
        assertThrows(NoSuchElementException.class, stack::peek);
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab06;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06. |
| 3 | `import java.util.NoSuchElementException;` | Подключаем исключение для операции над отсутствующим элементом для использования короткого имени в файле. |
| 4 | `import org.junit.jupiter.api.Test;` | Подключаем аннотацию тестов JUnit для использования короткого имени в файле. |
| 5 | `import static org.junit.jupiter.api.Assertions.*;` | Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле. |
| 7 | `class StackTest {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 8 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 9 | `void startsEmpty() {` | Входим в метод `startsEmpty`. Аргументы не требуются. |
| 10 | `Stack<String> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 11 | `assertTrue(stack.isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 12 | `assertEquals(0, stack.size());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 13 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 15 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 16 | `void pushUpdatesSize() {` | Входим в метод `pushUpdatesSize`. Аргументы не требуются. |
| 17 | `Stack<Integer> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 18 | `stack.push(10);` | Выполняем `stack.push(10)` в текущем блоке. |
| 19 | `stack.push(20);` | Выполняем `stack.push(20)` в текущем блоке. |
| 20 | `assertFalse(stack.isEmpty());` | Тест проходит эту строку только если выражение ложно. |
| 21 | `assertEquals(2, stack.size());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 22 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 24 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 25 | `void peekDoesNotRemove() {` | Входим в метод `peekDoesNotRemove`. Аргументы не требуются. |
| 26 | `Stack<String> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 27 | `stack.push("first");` | Выполняем `stack.push("first")` в текущем блоке. |
| 28 | `stack.push("last");` | Выполняем `stack.push("last")` в текущем блоке. |
| 29 | `assertEquals("last", stack.peek());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 30 | `assertEquals(2, stack.size());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 31 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 33 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 34 | `void popFollowsLifo() {` | Входим в метод `popFollowsLifo`. Аргументы не требуются. |
| 35 | `Stack<Integer> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 36 | `stack.push(10);` | Выполняем `stack.push(10)` в текущем блоке. |
| 37 | `stack.push(20);` | Выполняем `stack.push(20)` в текущем блоке. |
| 38 | `stack.push(30);` | Выполняем `stack.push(30)` в текущем блоке. |
| 39 | `assertEquals(Integer.valueOf(30), stack.pop());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 40 | `assertEquals(Integer.valueOf(20), stack.pop());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 41 | `assertEquals(Integer.valueOf(10), stack.pop());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 42 | `assertTrue(stack.isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 43 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 45 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 46 | `void worksWithStrings() {` | Входим в метод `worksWithStrings`. Аргументы не требуются. |
| 47 | `Stack<String> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 48 | `stack.push("cat");` | Выполняем `stack.push("cat")` в текущем блоке. |
| 49 | `stack.push("dog");` | Выполняем `stack.push("dog")` в текущем блоке. |
| 50 | `assertEquals("dog", stack.pop());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 51 | `assertEquals("cat", stack.peek());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 52 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 54 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 55 | `void rejectsNull() {` | Входим в метод `rejectsNull`. Аргументы не требуются. |
| 56 | `Stack<String> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 57 | `assertThrows(IllegalArgumentException.class, () -> stack.push(null));` | JUnit выполняет переданную лямбду и ожидает исключение заданного типа. |
| 58 | `assertTrue(stack.isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 59 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 61 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 62 | `void emptyPopThrows() {` | Входим в метод `emptyPopThrows`. Аргументы не требуются. |
| 63 | `Stack<Integer> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 64 | `assertThrows(NoSuchElementException.class, stack::pop);` | JUnit выполняет переданную лямбду и ожидает исключение заданного типа. |
| 65 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 67 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 68 | `void emptyPeekThrows() {` | Входим в метод `emptyPeekThrows`. Аргументы не требуются. |
| 69 | `Stack<Integer> stack = new Stack<>();` | Сохраняем `new Stack<>()` в `stack` (стек отложенной работы). |
| 70 | `assertThrows(NoSuchElementException.class, stack::peek);` | JUnit выполняет переданную лямбду и ожидает исключение заданного типа. |
| 71 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 72 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |


## Тесты коротко
- BoxTest: хранение и замена строк и чисел.
- StackTest: LIFO, размер, peek без удаления, запрет null, исключения пустого стека.
- SampleAnalyticsTest: подсчёт статусов, уникальные источники, сортировка с сохранением входа, пустой список.
assertEquals сравнивает ожидаемое и фактическое; assertThrows проверяет исключение; assertNotSame проверяет разные объекты.

## Исходные материалы

- [lab06-generics-collections.md](https://github.com/Flameek/java-labs-flameek/blob/main/assignments/lab06-generics-collections.md)
- [Box.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/Box.java)
- [DataSample.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/DataSample.java)
- [SampleAnalytics.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleAnalytics.java)
- [SampleComparator.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleComparator.java)
- [SampleStatus.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleStatus.java)
- [Stack.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/Stack.java)
- [BoxTest.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/BoxTest.java)
- [SampleAnalyticsTest.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/SampleAnalyticsTest.java)
- [StackTest.java](https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/StackTest.java)
