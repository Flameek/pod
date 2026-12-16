# ITIP · LAB-07. Лямбды и Stream API

[К оглавлению](../../README.md)

## Новые механизмы: прочитай сначала

### Лямбда и функциональный интерфейс
Лямбда — реализация единственного абстрактного метода функционального интерфейса без отдельного класса.
```java
word -> !word.isEmpty()
```
word — входной параметр, стрелка отделяет его от тела. Результат boolean. filter принимает Predicate<T>, map — Function<T,R>. Тип параметра выводится из контекста. Лямбда может иметь блок с return, например x -> { return x * 2; }.

### Ссылка на метод ::
String::length эквивалентна s -> s.length(). DataSample::source эквивалентна sample -> sample.source(). Метод не вызывается сразу: ссылка передаёт операцию для последующего вызова.

### Stream API: ленивый конвейер
stream() создаёт поток элементов, не новый список. filter оставляет элементы, map преобразует, sorted упорядочивает. Эти промежуточные операции ленивые. toList, collect и max запускают обработку и завершают конвейер. Поток нельзя использовать повторно после терминальной операции. toList возвращает немодифицируемый список.

```mermaid
flowchart LR
A["java, пусто, git, api"] --> B["filter: java, git, api"]
B --> C["map: JAVA, GIT, API"]
C --> D["sorted: API, GIT, JAVA"]
D --> E["toList"]
```

### Comparator без отдельного класса
comparingInt(String::length) создаёт компаратор по длине. thenComparing(naturalOrder()) добавляет правило для равных длин. В ЛР 6 писали compare вручную, здесь собираем его из готовых операций.

### Collectors
groupingBy(DataSample::source, counting()) группирует по источнику и считает записи. counting возвращает Long. averagingInt(DataSample::featureCount) вычисляет среднее в каждой группе и возвращает Double. Например camera-1 с 64 и 128 признаками даёт среднее 96.0.

### Optional
max может не найти элемент в пустом списке. Optional<DataSample> выражает наличие или отсутствие результата. isEmpty проверяет отсутствие, orElseThrow возвращает объект либо бросает исключение.

### record и компактный конструктор
record автоматически создаёт поля компонентов, методы доступа, equals, hashCode и toString. public DataSample { ... } — компактный конструктор: проверяем параметры, присваивания полям компилятор добавляет сам. Компоненты нельзя переназначить после создания, но record не гарантирует глубокую неизменяемость вложенных объектов.

### Другие новые конструкции
- Locale.ROOT: преобразование регистра независимо от локали пользователя.
- strip(): удаляет пробельные символы по краям.
- var: компилятор выводит статический тип локальной переменной, это не динамическая типизация.
- 1L: литерал типа long.
- private DataAnalytics(): запрещает обычное создание экземпляра класса, содержащего статические операции.

## Что нужно сделать
Обработать слова и наблюдения через Stream API: фильтровать, преобразовывать, сортировать, группировать, искать максимум и вычислять среднее по источнику. Входной список не изменять.

## Как связаны файлы
DataSample хранит наблюдение, SampleStatus задаёт статус, DataAnalytics содержит операции, DataAnalyticsTest проверяет их.

Stream — конвейер, а не контейнер. filter оставляет подходящие элементы, map преобразует, sorted упорядочивает, toList собирает результат. Лямбда — короткая реализация функционального интерфейса (один абстрактный метод). Optional позволяет выразить отсутствие результата. Collectors группируют и агрегируют данные.

Пример: ["", "cat", "a"] → filter → ["cat","a"] → map → ["CAT","A"] → sorted → ["A","CAT"].

## Общая схема

```mermaid
flowchart TD
A["Список"] --> B["stream"] --> C["filter"] --> D["map"] --> E["Терминальная операция"]
E --> F["toList"]
E --> G["collect"]
E --> H["max"]
```

## Файлы и построчный разбор

### DataAnalytics.java

Семь методов Stream API: от подготовки слов до среднего по группам.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/DataAnalytics.java)

```java
package edu.course.lab07;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

public final class DataAnalytics {
    private DataAnalytics() {}

    public static List<String> prepareWords(List<String> words) {
        return words.stream()
                .filter(word -> !word.isEmpty())
                .map(word -> word.toUpperCase(Locale.ROOT))
                .sorted(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()))
                .toList();
    }

    public static List<DataSample> filterByStatus(List<DataSample> samples, SampleStatus status) {
        return samples.stream().filter(sample -> sample.status() == status).toList();
    }

    public static List<String> normalizedLabels(List<DataSample> samples) {
        return samples.stream()
                .map(sample -> sample.label().strip().toLowerCase(Locale.ROOT))
                .sorted()
                .toList();
    }

    public static Map<String, Long> countBySource(List<DataSample> samples) {
        return samples.stream().collect(Collectors.groupingBy(DataSample::source, Collectors.counting()));
    }

    public static Optional<DataSample> maxFeatures(List<DataSample> samples) {
        return samples.stream().max(Comparator.comparingInt(DataSample::featureCount)
                .thenComparing(DataSample::id));
    }

    public static List<DataSample> sortedSamples(List<DataSample> samples) {
        return samples.stream().sorted(Comparator.comparingInt(DataSample::featureCount)
                .thenComparing(DataSample::id)).toList();
    }

    public static Map<String, Double> averageFeaturesBySource(List<DataSample> samples) {
        return samples.stream().collect(Collectors.groupingBy(DataSample::source,
                Collectors.averagingInt(DataSample::featureCount)));
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab07;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07. |
| 3 | `import java.util.Comparator;` | Подключаем контракт сравнения двух объектов для использования короткого имени в файле. |
| 4 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 5 | `import java.util.Locale;` | Подключаем правила обработки языка и регистра для использования короткого имени в файле. |
| 6 | `import java.util.Map;` | Подключаем интерфейс карты ключей и значений для использования короткого имени в файле. |
| 7 | `import java.util.Optional;` | Подключаем контейнер для одного необязательного результата для использования короткого имени в файле. |
| 8 | `import java.util.stream.Collectors;` | Подключаем готовые операции для сборки Stream для использования короткого имени в файле. |
| 10 | `public final class DataAnalytics {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 11 | `private DataAnalytics() {}` | Закрытый пустой конструктор запрещает обычному вызывающему коду создавать DataAnalytics. Все операции ниже статические. |
| 13 | `public static List<String> prepareWords(List<String> words) {` | Удаляем пустые строки, переводим остальные в верхний регистр и сортируем по длине, затем по алфавиту. |
| 14 | `return words.stream()` | Открываем последовательный конвейер по списку слов. Промежуточные стадии ниже пока не запускают обработку. |
| 15 | `.filter(word -> !word.isEmpty())` | Лямбда оставляет строку, когда isEmpty дал false. Строка из пробелов здесь остаётся. |
| 16 | `.map(word -> word.toUpperCase(Locale.ROOT))` | Каждое оставшееся слово переводим в верхний регистр по фиксированным правилам. |
| 17 | `.sorted(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()))` | Сначала сравниваем длины уже преобразованных слов, а при равенстве сравниваем сами строки: API идёт перед GIT. |
| 18 | `.toList();` | Запускаем проход и собираем значения. Возвращаемый этой операцией список немодифицируемый. |
| 19 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 21 | `public static List<DataSample> filterByStatus(List<DataSample> samples, SampleStatus status) {` | Выбираем наблюдения с нужным статусом, сохраняя их входной порядок. |
| 22 | `return samples.stream().filter(sample -> sample.status() == status).toList();` | Предикат проверяет статус каждой записи. Оставшиеся DataSample собираются в List с исходным порядком. |
| 23 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 25 | `public static List<String> normalizedLabels(List<DataSample> samples) {` | Превращаем наблюдения в нормализованные строки и сортируем их. Повторы при этом остаются. |
| 26 | `return samples.stream()` | Завершаем этот метод и возвращаем `samples.stream()`. |
| 27 | `.map(sample -> sample.label().strip().toLowerCase(Locale.ROOT))` | Из каждого объекта берём метку, снимаем внешние пробелы и переводим в нижний регистр. При этом тип элемента становится String. |
| 28 | `.sorted()` | Сортируем получившиеся строки по их естественному порядку. Например, cat идёт перед dog. |
| 29 | `.toList();` | Запускаем проход и собираем значения. Возвращаемый этой операцией список немодифицируемый. |
| 30 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 32 | `public static Map<String, Long> countBySource(List<DataSample> samples) {` | Собираем карту «источник → количество наблюдений». |
| 33 | `return samples.stream().collect(Collectors.groupingBy(DataSample::source, Collectors.counting()));` | DataSample::source выбирает ключ группы. counting считает записи этой группы и возвращает Long. A, B, A дают A→2L и B→1L. |
| 34 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 36 | `public static Optional<DataSample> maxFeatures(List<DataSample> samples) {` | Возвращаем максимум по количеству признаков, при равенстве по ID. Пустая выборка даёт пустой Optional. |
| 37 | `return samples.stream().max(Comparator.comparingInt(DataSample::featureCount)` | Терминальный max сравнивает объекты, сначала по числу признаков. В отличие от sorted, результат содержит не более одной записи. |
| 38 | `.thenComparing(DataSample::id));` | Разрешаем ничью по ID. В max при одинаковом числе признаков победит больший ID. |
| 39 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 41 | `public static List<DataSample> sortedSamples(List<DataSample> samples) {` | Строим отсортированный ответ по числу признаков, затем по ID, не переставляя элементы входного списка. |
| 42 | `return samples.stream().sorted(Comparator.comparingInt(DataSample::featureCount)` | Задаём сортировку по признакам. Если у двух записей число одинаково, следующий ключ сравнит ID. |
| 43 | `.thenComparing(DataSample::id)).toList();` | Разрешаем ничью по ID и собираем выдачу по возрастанию обоих ключей. |
| 44 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 46 | `public static Map<String, Double> averageFeaturesBySource(List<DataSample> samples) {` | Для каждого источника считаем среднее значение числа признаков. |
| 47 | `return samples.stream().collect(Collectors.groupingBy(DataSample::source,` | Начинаем groupingBy: ключом становится результат sample.source(). Вторая строка задаёт вычисление внутри группы. |
| 48 | `Collectors.averagingInt(DataSample::featureCount)));` | Внутри каждой группы читаем число признаков и делим сумму на размер группы. Результат каждой группы — Double. |
| 49 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 50 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### DataSample.java

Java record хранит неизменяемые компоненты наблюдения и проверяет их при создании.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/DataSample.java)

```java
package edu.course.lab07;

public record DataSample(String id, String label, String source,
                         int featureCount, SampleStatus status) {
    public DataSample {
        if (id == null || id.isBlank() || label == null || label.isBlank()
                || source == null || source.isBlank() || featureCount <= 0 || status == null) {
            throw new IllegalArgumentException("Invalid sample");
        }
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab07;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07. |
| 3 | `public record DataSample(String id, String label, String source,` | Компоненты record задают данные и одноимённые методы чтения. ID, метка и источник — строки. |
| 4 | `int featureCount, SampleStatus status) {` | К записи добавляются целое число признаков и перечисление статуса. Вместе это одно наблюдение. |
| 5 | `public DataSample {` | Начинается компактный конструктор record. После успешной проверки Java сохранит все компоненты сама. |
| 6 | `if (id == null \|\| id.isBlank() \|\| label == null \|\| label.isBlank()` | Проверяем ID и метку. Оператор \|\| прекращает проверку сразу при первом найденном нарушении. |
| 7 | `\|\| source == null \|\| source.isBlank() \|\| featureCount <= 0 \|\| status == null) {` | Продолжаем то же условие: источник должен быть задан, число признаков положительным, а статус известным. |
| 8 | `throw new IllegalArgumentException("Invalid sample");` | Отказываемся создать DataSample с неправильными параметрами. В конвейер такой объект не попадёт. |
| 9 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 10 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 11 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### SampleStatus.java

Перечисление для фильтра по статусу.

[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/SampleStatus.java)

```java
package edu.course.lab07;

public enum SampleStatus {
    NEW, READY, REJECT
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab07;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07. |
| 3 | `public enum SampleStatus {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 4 | `NEW, READY, REJECT` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 5 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### DataAnalyticsTest.java



[Оригинал файла](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/test/java/edu/course/lab07/DataAnalyticsTest.java)

```java
package edu.course.lab07;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DataAnalyticsTest {
    private final DataSample a = new DataSample("S-103", " Cat ", "camera-1", 128, SampleStatus.READY);
    private final DataSample b = new DataSample("S-102", "DOG", "camera-2", 64, SampleStatus.NEW);
    private final DataSample c = new DataSample("S-101", "Bird", "camera-1", 128, SampleStatus.READY);
    private final DataSample d = new DataSample("S-104", "Tree", "camera-3", 256, SampleStatus.REJECT);

    @Test
    void preparation() {
        var input = new ArrayList<>(List.of("java", "", "git", "maven", "api"));
        var copy = List.copyOf(input);
        assertEquals(List.of("API", "GIT", "JAVA", "MAVEN"), DataAnalytics.prepareWords(input));
        assertEquals(copy, input);
    }

    @Test
    void empty() {
        List<DataSample> input = List.of();
        assertTrue(DataAnalytics.filterByStatus(input, SampleStatus.READY).isEmpty());
        assertTrue(DataAnalytics.normalizedLabels(input).isEmpty());
        assertTrue(DataAnalytics.countBySource(input).isEmpty());
        assertTrue(DataAnalytics.maxFeatures(input).isEmpty());
        assertTrue(DataAnalytics.sortedSamples(input).isEmpty());
        assertTrue(DataAnalytics.averageFeaturesBySource(input).isEmpty());
    }

    @Test
    void singleton() {
        assertEquals(List.of(a), DataAnalytics.sortedSamples(List.of(a)));
        assertEquals(a, DataAnalytics.maxFeatures(List.of(a)).orElseThrow());
        assertEquals(Map.of("camera-1", 1L), DataAnalytics.countBySource(List.of(a)));
    }

    @Test
    void analyticsAndInputUnchanged() {
        var input = new ArrayList<>(List.of(a,b,d,c));
        var copy = List.copyOf(input);
        assertEquals(List.of(a,c), DataAnalytics.filterByStatus(input, SampleStatus.READY));
        assertTrue(DataAnalytics.filterByStatus(List.of(a), SampleStatus.REJECT).isEmpty());
        assertEquals(List.of("bird","cat","dog","tree"), DataAnalytics.normalizedLabels(input));
        assertEquals(Map.of("camera-1",2L,"camera-2",1L,"camera-3",1L), DataAnalytics.countBySource(input));
        assertEquals(d, DataAnalytics.maxFeatures(input).orElseThrow());
        assertEquals(List.of(b,c,a,d), DataAnalytics.sortedSamples(input));
        assertEquals(Map.of("camera-1",128.0,"camera-2",64.0,"camera-3",256.0),
                DataAnalytics.averageFeaturesBySource(input));
        assertEquals(copy, input);
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab07;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07. |
| 3 | `import java.util.ArrayList;` | Подключаем список на растущем массиве для использования короткого имени в файле. |
| 4 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 5 | `import java.util.Map;` | Подключаем интерфейс карты ключей и значений для использования короткого имени в файле. |
| 6 | `import org.junit.jupiter.api.Test;` | Подключаем аннотацию тестов JUnit для использования короткого имени в файле. |
| 7 | `import static org.junit.jupiter.api.Assertions.*;` | Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле. |
| 9 | `class DataAnalyticsTest {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 10 | `private final DataSample a = new DataSample("S-103", " Cat ", "camera-1", 128, SampleStatus.READY);` | Сохраняем `new DataSample("S-103", " Cat ", "camera-1", 128, SampleStatus.READY)` в `a` (входной массив или вектор). Ссылка или значение объявлены final и после присваивания не меняются. |
| 11 | `private final DataSample b = new DataSample("S-102", "DOG", "camera-2", 64, SampleStatus.NEW);` | Сохраняем `new DataSample("S-102", "DOG", "camera-2", 64, SampleStatus.NEW)` в `b`. Ссылка или значение объявлены final и после присваивания не меняются. |
| 12 | `private final DataSample c = new DataSample("S-101", "Bird", "camera-1", 128, SampleStatus.READY);` | Сохраняем `new DataSample("S-101", "Bird", "camera-1", 128, SampleStatus.READY)` в `c`. Ссылка или значение объявлены final и после присваивания не меняются. |
| 13 | `private final DataSample d = new DataSample("S-104", "Tree", "camera-3", 256, SampleStatus.REJECT);` | Сохраняем `new DataSample("S-104", "Tree", "camera-3", 256, SampleStatus.REJECT)` в `d`. Ссылка или значение объявлены final и после присваивания не меняются. |
| 15 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 16 | `void preparation() {` | Отдельное упражнение: три Callable с числами 10, 20 и 30 отправляются пулу и собираются по порядку. |
| 17 | `var input = new ArrayList<>(List.of("java", "", "git", "maven", "api"));` | Сохраняем `new ArrayList<>(List.of("java", "", "git", "maven", "api"))` в `input`. |
| 18 | `var copy = List.copyOf(input);` | Сохраняем `List.copyOf(input)` в `copy`. |
| 19 | `assertEquals(List.of("API", "GIT", "JAVA", "MAVEN"), DataAnalytics.prepareWords(input));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 20 | `assertEquals(copy, input);` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 21 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 23 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 24 | `void empty() {` | Входим в метод `empty`. Аргументы не требуются. |
| 25 | `List<DataSample> input = List.of();` | Сохраняем `List.of()` в `input`. |
| 26 | `assertTrue(DataAnalytics.filterByStatus(input, SampleStatus.READY).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 27 | `assertTrue(DataAnalytics.normalizedLabels(input).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 28 | `assertTrue(DataAnalytics.countBySource(input).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 29 | `assertTrue(DataAnalytics.maxFeatures(input).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 30 | `assertTrue(DataAnalytics.sortedSamples(input).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 31 | `assertTrue(DataAnalytics.averageFeaturesBySource(input).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 32 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 34 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 35 | `void singleton() {` | Входим в метод `singleton`. Аргументы не требуются. |
| 36 | `assertEquals(List.of(a), DataAnalytics.sortedSamples(List.of(a)));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 37 | `assertEquals(a, DataAnalytics.maxFeatures(List.of(a)).orElseThrow());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 38 | `assertEquals(Map.of("camera-1", 1L), DataAnalytics.countBySource(List.of(a)));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 39 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 41 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 42 | `void analyticsAndInputUnchanged() {` | Входим в метод `analyticsAndInputUnchanged`. Аргументы не требуются. |
| 43 | `var input = new ArrayList<>(List.of(a,b,d,c));` | Сохраняем `new ArrayList<>(List.of(a,b,d,c))` в `input`. |
| 44 | `var copy = List.copyOf(input);` | Сохраняем `List.copyOf(input)` в `copy`. |
| 45 | `assertEquals(List.of(a,c), DataAnalytics.filterByStatus(input, SampleStatus.READY));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 46 | `assertTrue(DataAnalytics.filterByStatus(List.of(a), SampleStatus.REJECT).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 47 | `assertEquals(List.of("bird","cat","dog","tree"), DataAnalytics.normalizedLabels(input));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 48 | `assertEquals(Map.of("camera-1",2L,"camera-2",1L,"camera-3",1L), DataAnalytics.countBySource(input));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 49 | `assertEquals(d, DataAnalytics.maxFeatures(input).orElseThrow());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 50 | `assertEquals(List.of(b,c,a,d), DataAnalytics.sortedSamples(input));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 51 | `assertEquals(Map.of("camera-1",128.0,"camera-2",64.0,"camera-3",256.0),` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 52 | `DataAnalytics.averageFeaturesBySource(input));` | Выполняем `DataAnalytics.averageFeaturesBySource(input))` в текущем блоке. |
| 53 | `assertEquals(copy, input);` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 54 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 55 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |


## Тесты коротко
DataAnalyticsTest: preparation проверяет подготовительное упражнение со словами; empty — пустой вход; singleton — один элемент; analyticsAndInputUnchanged — результаты аналитики и неизменность входного списка. @Test отмечает метод, который запускает JUnit.

## Исходные материалы

- [lab07-stream-api.md](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/assignments/lab07-stream-api.md)
- [DataAnalytics.java](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/DataAnalytics.java)
- [DataSample.java](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/DataSample.java)
- [SampleStatus.java](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/SampleStatus.java)
- [DataAnalyticsTest.java](https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/test/java/edu/course/lab07/DataAnalyticsTest.java)
