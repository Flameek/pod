const sourceBook = {
  "java/1": [
    {
      "name": "Box.java",
      "path": "java6/Box.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/Box.java",
      "description": "Самый маленький пример дженерика: одно поле хранит значение типа, выбранного вызывающим кодом.",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "public class Box<T> {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private T value;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "",
          ""
        ],
        [
          "    public Box(T value) {",
          "Входим в метод `Box`. Его параметры: T value."
        ],
        [
          "        this.value = value;",
          "Сохраняем `value` в `this.value`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public T get() {",
          "Входим в метод `get`. Аргументы не требуются."
        ],
        [
          "        return value;",
          "Завершаем этот метод и возвращаем `value`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public void set(T value) {",
          "Входим в метод `set`. Его параметры: T value."
        ],
        [
          "        this.value = value;",
          "Сохраняем `value` в `this.value`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "DataSample.java",
      "path": "java6/DataSample.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/DataSample.java",
      "description": "Модель наблюдения с проверкой полей в конструкторе.",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "public class DataSample {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private final String id;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    private final String label;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    private final String source;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    private final int featureCount;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    private final SampleStatus status;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "",
          ""
        ],
        [
          "    public DataSample(String id, String label, String source,",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "                      int featureCount, SampleStatus status) {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        if (id == null || id.isBlank()) {",
          "Выполняем следующий блок только при условии `(id == null || id.isBlank())`."
        ],
        [
          "            throw new IllegalArgumentException(\"Invalid id\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Invalid id\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        if (label == null || label.isBlank()) {",
          "Выполняем следующий блок только при условии `(label == null || label.isBlank())`."
        ],
        [
          "            throw new IllegalArgumentException(\"Invalid label\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Invalid label\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        if (source == null || source.isBlank()) {",
          "Выполняем следующий блок только при условии `(source == null || source.isBlank())`."
        ],
        [
          "            throw new IllegalArgumentException(\"Invalid source\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Invalid source\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        if (featureCount <= 0) {",
          "Выполняем следующий блок только при условии `(featureCount <= 0)`."
        ],
        [
          "            throw new IllegalArgumentException(\"Invalid feature count\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Invalid feature count\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        if (status == null) {",
          "Выполняем следующий блок только при условии `(status == null)`."
        ],
        [
          "            throw new IllegalArgumentException(\"Invalid status\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Invalid status\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        this.id = id;",
          "Сохраняем `id` в `this.id`."
        ],
        [
          "        this.label = label;",
          "Сохраняем `label` в `this.label`."
        ],
        [
          "        this.source = source;",
          "Сохраняем `source` в `this.source`."
        ],
        [
          "        this.featureCount = featureCount;",
          "Сохраняем `featureCount` в `this.featureCount`."
        ],
        [
          "        this.status = status;",
          "Сохраняем `status` в `this.status`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public String id() {",
          "Входим в метод `id`. Аргументы не требуются."
        ],
        [
          "        return id;",
          "Завершаем этот метод и возвращаем `id`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public String label() {",
          "Входим в метод `label`. Аргументы не требуются."
        ],
        [
          "        return label;",
          "Завершаем этот метод и возвращаем `label`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public String source() {",
          "Входим в метод `source`. Аргументы не требуются."
        ],
        [
          "        return source;",
          "Завершаем этот метод и возвращаем `source`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public int featureCount() {",
          "Входим в метод `featureCount`. Аргументы не требуются."
        ],
        [
          "        return featureCount;",
          "Завершаем этот метод и возвращаем `featureCount`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public SampleStatus status() {",
          "Входим в метод `status`. Аргументы не требуются."
        ],
        [
          "        return status;",
          "Завершаем этот метод и возвращаем `status`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "SampleAnalytics.java",
      "path": "java6/SampleAnalytics.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleAnalytics.java",
      "description": "Три операции: сгруппировать по статусу, собрать источники и отсортировать копию.",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.ArrayList;",
          "Подключаем список на растущем массиве для использования короткого имени в файле."
        ],
        [
          "import java.util.HashMap;",
          "Подключаем хеш-реализацию карты для использования короткого имени в файле."
        ],
        [
          "import java.util.HashSet;",
          "Подключаем хеш-реализацию множества для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.Map;",
          "Подключаем интерфейс карты ключей и значений для использования короткого имени в файле."
        ],
        [
          "import java.util.Set;",
          "Подключаем интерфейс множества для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "public class SampleAnalytics {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    public static Map<SampleStatus, Integer> countByStatus(List<DataSample> samples) {",
          "Перебираем все наблюдения и обновляем счётчик их статуса."
        ],
        [
          "        Map<SampleStatus, Integer> counts = new HashMap<>();",
          "Сохраняем `new HashMap<>()` в `counts` (карта счётчиков)."
        ],
        [
          "        for (DataSample sample : samples) {",
          "Начинаем проход: `(DataSample sample : samples)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "            SampleStatus status = sample.status();",
          "Сохраняем `sample.status()` в `status` (состояние наблюдения)."
        ],
        [
          "            counts.put(status, counts.getOrDefault(status, 0) + 1);",
          "Берём старый счётчик статуса или 0, прибавляем 1 и заменяем значение по тому же ключу. Второй READY переводит 1 в 2."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        return counts;",
          "Завершаем этот метод и возвращаем `counts`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static Set<String> uniqueSources(List<DataSample> samples) {",
          "Собираем уникальные названия источников в HashSet."
        ],
        [
          "        Set<String> sources = new HashSet<>();",
          "Сохраняем `new HashSet<>()` в `sources`."
        ],
        [
          "        for (DataSample sample : samples) {",
          "Начинаем проход: `(DataSample sample : samples)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "            sources.add(sample.source());",
          "Читаем источник наблюдения и добавляем его в множество. Если A уже есть, размер множества не увеличивается."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        return sources;",
          "Завершаем этот метод и возвращаем `sources`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static List<DataSample> sortedSamples(List<DataSample> samples) {",
          "Строим отсортированный ответ по числу признаков, затем по ID, не переставляя элементы входного списка."
        ],
        [
          "        List<DataSample> result = new ArrayList<>(samples);",
          "Копируем последовательность ссылок в новый список. Переставлять result можно, исходный порядок samples не изменится."
        ],
        [
          "        result.sort(new SampleComparator());",
          "Метод sort переставляет элементы копии. SampleComparator отвечает на вопрос, какая из двух записей должна идти раньше."
        ],
        [
          "        return result;",
          "Завершаем этот метод и возвращаем `result`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "SampleComparator.java",
      "path": "java6/SampleComparator.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleComparator.java",
      "description": "Правило сравнения наблюдений для сортировки.",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.Comparator;",
          "Подключаем контракт сравнения двух объектов для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "public class SampleComparator implements Comparator<DataSample> {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    @Override",
          "Компилятор проверяет, что метод действительно переопределяет объявленный контракт."
        ],
        [
          "    public int compare(DataSample first, DataSample second) {",
          "Сначала сравниваем количество признаков. ID становится вторым ключом только при равенстве первого."
        ],
        [
          "        int result = Integer.compare(first.featureCount(), second.featureCount());",
          "Сравниваем признаки без вычитания. Результат отрицателен, когда первое число меньше, и равен нулю при ничьей."
        ],
        [
          "        if (result != 0) {",
          "Выполняем следующий блок только при условии `(result != 0)`."
        ],
        [
          "            return result;",
          "Завершаем этот метод и возвращаем `result`."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        return first.id().compareTo(second.id());",
          "Сюда попадаем при равном числе признаков. ID S-101 идёт перед S-103 по строковому порядку."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "SampleStatus.java",
      "path": "java6/SampleStatus.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/SampleStatus.java",
      "description": "Три допустимых состояния наблюдения.",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "public enum SampleStatus {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    NEW,",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    READY,",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    REJECT",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "Stack.java",
      "path": "java6/Stack.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/main/java/edu/course/lab06/Stack.java",
      "description": "Стек LIFO на ArrayList. Вершина совпадает с последней занятой ячейкой.",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.ArrayList;",
          "Подключаем список на растущем массиве для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.NoSuchElementException;",
          "Подключаем исключение для операции над отсутствующим элементом для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "public final class Stack<T> {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private final List<T> items = new ArrayList<>();",
          "Поле items объявлено через интерфейс List<T>, но фактически хранит ArrayList<T>. final закрепляет ссылку; содержимое массива всё ещё можно менять."
        ],
        [
          "",
          ""
        ],
        [
          "    public void push(T value) {",
          "Кладём значение на вершину стека, то есть в конец списка."
        ],
        [
          "        if (value == null) {",
          "Выполняем следующий блок только при условии `(value == null)`."
        ],
        [
          "            throw new IllegalArgumentException(\"Null values are not allowed\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Null values are not allowed\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        items.add(value);",
          "Выполняем `items.add(value)` в текущем блоке."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public T pop() {",
          "Возвращаем вершину и удаляем её из стека; пустой стек обрабатывается отдельно."
        ],
        [
          "        if (isEmpty()) {",
          "Выполняем следующий блок только при условии `(isEmpty())`."
        ],
        [
          "            throw new NoSuchElementException(\"Stack is empty\");",
          "Останавливаем обычное выполнение: `NoSuchElementException(\"Stack is empty\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        return items.remove(items.size() - 1);",
          "При размере 3 последний индекс равен 2. remove(2) удаляет именно позицию, возвращает прежнее значение и уменьшает размер до 2."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public T peek() {",
          "Читаем вершину без удаления; размер списка остаётся прежним."
        ],
        [
          "        if (isEmpty()) {",
          "Выполняем следующий блок только при условии `(isEmpty())`."
        ],
        [
          "            throw new NoSuchElementException(\"Stack is empty\");",
          "Останавливаем обычное выполнение: `NoSuchElementException(\"Stack is empty\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        return items.get(items.size() - 1);",
          "При размере 3 читаем позицию 2. get возвращает элемент, сохраняя его в списке."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public int size() {",
          "Возвращаем текущее количество элементов стека."
        ],
        [
          "        return items.size();",
          "Завершаем этот метод и возвращаем `items.size()`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public boolean isEmpty() {",
          "Проверяем, есть ли элементы в стеке. Этот же метод нужен перед обращением к последнему индексу."
        ],
        [
          "        return items.isEmpty();",
          "Завершаем этот метод и возвращаем `items.isEmpty()`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "BoxTest.java",
      "path": "java6/BoxTest.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/BoxTest.java",
      "description": "",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "import org.junit.jupiter.api.Test;",
          "Подключаем аннотацию тестов JUnit для использования короткого имени в файле."
        ],
        [
          "import static org.junit.jupiter.api.Assertions.*;",
          "Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "class BoxTest {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void storesString() {",
          "Входим в метод `storesString`. Аргументы не требуются."
        ],
        [
          "        Box<String> box = new Box<>(\"cat\");",
          "Сохраняем `new Box<>(\"cat\")` в `box`."
        ],
        [
          "        assertEquals(\"cat\", box.get());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        box.set(\"dog\");",
          "Выполняем `box.set(\"dog\")` в текущем блоке."
        ],
        [
          "        assertEquals(\"dog\", box.get());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        // box.set(123); // Does not compile: Box<String> accepts String.",
          "Комментарий для читателя. Java не выполняет этот текст."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void storesInteger() {",
          "Входим в метод `storesInteger`. Аргументы не требуются."
        ],
        [
          "        Box<Integer> box = new Box<>(10);",
          "Сохраняем `new Box<>(10)` в `box`."
        ],
        [
          "        assertEquals(Integer.valueOf(10), box.get());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        box.set(20);",
          "Выполняем `box.set(20)` в текущем блоке."
        ],
        [
          "        assertEquals(Integer.valueOf(20), box.get());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "SampleAnalyticsTest.java",
      "path": "java6/SampleAnalyticsTest.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/SampleAnalyticsTest.java",
      "description": "",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.ArrayList;",
          "Подключаем список на растущем массиве для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.Map;",
          "Подключаем интерфейс карты ключей и значений для использования короткого имени в файле."
        ],
        [
          "import java.util.Set;",
          "Подключаем интерфейс множества для использования короткого имени в файле."
        ],
        [
          "import org.junit.jupiter.api.Test;",
          "Подключаем аннотацию тестов JUnit для использования короткого имени в файле."
        ],
        [
          "import static org.junit.jupiter.api.Assertions.*;",
          "Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "class SampleAnalyticsTest {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private final DataSample a = new DataSample(\"S-103\", \"cat\", \"camera-1\", 128, SampleStatus.READY);",
          "Сохраняем `new DataSample(\"S-103\", \"cat\", \"camera-1\", 128, SampleStatus.READY)` в `a` (входной массив или вектор). Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "    private final DataSample b = new DataSample(\"S-102\", \"dog\", \"camera-2\", 64, SampleStatus.NEW);",
          "Сохраняем `new DataSample(\"S-102\", \"dog\", \"camera-2\", 64, SampleStatus.NEW)` в `b`. Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "    private final DataSample c = new DataSample(\"S-101\", \"bird\", \"camera-1\", 128, SampleStatus.READY);",
          "Сохраняем `new DataSample(\"S-101\", \"bird\", \"camera-1\", 128, SampleStatus.READY)` в `c`. Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "    private final DataSample d = new DataSample(\"S-104\", \"tree\", \"camera-3\", 256, SampleStatus.REJECT);",
          "Сохраняем `new DataSample(\"S-104\", \"tree\", \"camera-3\", 256, SampleStatus.REJECT)` в `d`. Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void countsSamplesByStatus() {",
          "Входим в метод `countsSamplesByStatus`. Аргументы не требуются."
        ],
        [
          "        assertEquals(Map.of(SampleStatus.READY, 2, SampleStatus.NEW, 1,",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "                SampleStatus.REJECT, 1), SampleAnalytics.countByStatus(List.of(a, b, c, d)));",
          "Выполняем `SampleStatus.REJECT, 1), SampleAnalytics.countByStatus(List.of(a, b, c, d)))` в текущем блоке."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void removesDuplicateSources() {",
          "Входим в метод `removesDuplicateSources`. Аргументы не требуются."
        ],
        [
          "        assertEquals(Set.of(\"camera-1\", \"camera-2\", \"camera-3\"),",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "                SampleAnalytics.uniqueSources(List.of(a, b, c, d)));",
          "Выполняем `SampleAnalytics.uniqueSources(List.of(a, b, c, d)))` в текущем блоке."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void sortsByFeatureCountThenIdWithoutChangingOriginal() {",
          "Входим в метод `sortsByFeatureCountThenIdWithoutChangingOriginal`. Аргументы не требуются."
        ],
        [
          "        List<DataSample> input = new ArrayList<>(List.of(a, b, d, c));",
          "Сохраняем `new ArrayList<>(List.of(a, b, d, c))` в `input`."
        ],
        [
          "        List<DataSample> sorted = SampleAnalytics.sortedSamples(input);",
          "Сохраняем `SampleAnalytics.sortedSamples(input)` в `sorted`."
        ],
        [
          "        assertEquals(List.of(b, c, a, d), sorted);",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(List.of(a, b, d, c), input);",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertNotSame(input, sorted);",
          "Проверяем, что результат и исходный контейнер — разные объекты."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void acceptsUnmodifiableList() {",
          "Входим в метод `acceptsUnmodifiableList`. Аргументы не требуются."
        ],
        [
          "        List<DataSample> input = List.of(a, b);",
          "Сохраняем `List.of(a, b)` в `input`."
        ],
        [
          "        assertEquals(List.of(b, a), SampleAnalytics.sortedSamples(input));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(List.of(a, b), input);",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void handlesEmptyInput() {",
          "Входим в метод `handlesEmptyInput`. Аргументы не требуются."
        ],
        [
          "        List<DataSample> empty = List.of();",
          "Сохраняем `List.of()` в `empty`."
        ],
        [
          "        assertTrue(SampleAnalytics.countByStatus(empty).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertTrue(SampleAnalytics.uniqueSources(empty).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertTrue(SampleAnalytics.sortedSamples(empty).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "StackTest.java",
      "path": "java6/StackTest.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/06-generics/lab06/src/test/java/edu/course/lab06/StackTest.java",
      "description": "",
      "rows": [
        [
          "package edu.course.lab06;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab06."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.NoSuchElementException;",
          "Подключаем исключение для операции над отсутствующим элементом для использования короткого имени в файле."
        ],
        [
          "import org.junit.jupiter.api.Test;",
          "Подключаем аннотацию тестов JUnit для использования короткого имени в файле."
        ],
        [
          "import static org.junit.jupiter.api.Assertions.*;",
          "Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "class StackTest {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void startsEmpty() {",
          "Входим в метод `startsEmpty`. Аргументы не требуются."
        ],
        [
          "        Stack<String> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        assertTrue(stack.isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertEquals(0, stack.size());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void pushUpdatesSize() {",
          "Входим в метод `pushUpdatesSize`. Аргументы не требуются."
        ],
        [
          "        Stack<Integer> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        stack.push(10);",
          "Выполняем `stack.push(10)` в текущем блоке."
        ],
        [
          "        stack.push(20);",
          "Выполняем `stack.push(20)` в текущем блоке."
        ],
        [
          "        assertFalse(stack.isEmpty());",
          "Тест проходит эту строку только если выражение ложно."
        ],
        [
          "        assertEquals(2, stack.size());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void peekDoesNotRemove() {",
          "Входим в метод `peekDoesNotRemove`. Аргументы не требуются."
        ],
        [
          "        Stack<String> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        stack.push(\"first\");",
          "Выполняем `stack.push(\"first\")` в текущем блоке."
        ],
        [
          "        stack.push(\"last\");",
          "Выполняем `stack.push(\"last\")` в текущем блоке."
        ],
        [
          "        assertEquals(\"last\", stack.peek());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(2, stack.size());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void popFollowsLifo() {",
          "Входим в метод `popFollowsLifo`. Аргументы не требуются."
        ],
        [
          "        Stack<Integer> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        stack.push(10);",
          "Выполняем `stack.push(10)` в текущем блоке."
        ],
        [
          "        stack.push(20);",
          "Выполняем `stack.push(20)` в текущем блоке."
        ],
        [
          "        stack.push(30);",
          "Выполняем `stack.push(30)` в текущем блоке."
        ],
        [
          "        assertEquals(Integer.valueOf(30), stack.pop());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(Integer.valueOf(20), stack.pop());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(Integer.valueOf(10), stack.pop());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertTrue(stack.isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void worksWithStrings() {",
          "Входим в метод `worksWithStrings`. Аргументы не требуются."
        ],
        [
          "        Stack<String> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        stack.push(\"cat\");",
          "Выполняем `stack.push(\"cat\")` в текущем блоке."
        ],
        [
          "        stack.push(\"dog\");",
          "Выполняем `stack.push(\"dog\")` в текущем блоке."
        ],
        [
          "        assertEquals(\"dog\", stack.pop());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(\"cat\", stack.peek());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void rejectsNull() {",
          "Входим в метод `rejectsNull`. Аргументы не требуются."
        ],
        [
          "        Stack<String> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        assertThrows(IllegalArgumentException.class, () -> stack.push(null));",
          "JUnit выполняет переданную лямбду и ожидает исключение заданного типа."
        ],
        [
          "        assertTrue(stack.isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void emptyPopThrows() {",
          "Входим в метод `emptyPopThrows`. Аргументы не требуются."
        ],
        [
          "        Stack<Integer> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        assertThrows(NoSuchElementException.class, stack::pop);",
          "JUnit выполняет переданную лямбду и ожидает исключение заданного типа."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void emptyPeekThrows() {",
          "Входим в метод `emptyPeekThrows`. Аргументы не требуются."
        ],
        [
          "        Stack<Integer> stack = new Stack<>();",
          "Сохраняем `new Stack<>()` в `stack` (стек отложенной работы)."
        ],
        [
          "        assertThrows(NoSuchElementException.class, stack::peek);",
          "JUnit выполняет переданную лямбду и ожидает исключение заданного типа."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    }
  ],
  "java/2": [
    {
      "name": "DataAnalytics.java",
      "path": "java7/DataAnalytics.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/DataAnalytics.java",
      "description": "Семь методов Stream API: от подготовки слов до среднего по группам.",
      "rows": [
        [
          "package edu.course.lab07;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.Comparator;",
          "Подключаем контракт сравнения двух объектов для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.Locale;",
          "Подключаем правила обработки языка и регистра для использования короткого имени в файле."
        ],
        [
          "import java.util.Map;",
          "Подключаем интерфейс карты ключей и значений для использования короткого имени в файле."
        ],
        [
          "import java.util.Optional;",
          "Подключаем контейнер для одного необязательного результата для использования короткого имени в файле."
        ],
        [
          "import java.util.stream.Collectors;",
          "Подключаем готовые операции для сборки Stream для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "public final class DataAnalytics {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private DataAnalytics() {}",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "",
          ""
        ],
        [
          "    public static List<String> prepareWords(List<String> words) {",
          "Удаляем пустые строки, переводим остальные в верхний регистр и сортируем по длине, затем по алфавиту."
        ],
        [
          "        return words.stream()",
          "Открываем последовательный конвейер по списку слов. Промежуточные стадии ниже пока не запускают обработку."
        ],
        [
          "                .filter(word -> !word.isEmpty())",
          "Лямбда оставляет строку, когда isEmpty дал false. Строка из пробелов здесь остаётся."
        ],
        [
          "                .map(word -> word.toUpperCase(Locale.ROOT))",
          "Каждое оставшееся слово переводим в верхний регистр по фиксированным правилам."
        ],
        [
          "                .sorted(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()))",
          "Сначала сравниваем длины уже преобразованных слов, а при равенстве сравниваем сами строки: API идёт перед GIT."
        ],
        [
          "                .toList();",
          "Запускаем проход и собираем значения. Возвращаемый этой операцией список немодифицируемый."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static List<DataSample> filterByStatus(List<DataSample> samples, SampleStatus status) {",
          "Выбираем наблюдения с нужным статусом, сохраняя их входной порядок."
        ],
        [
          "        return samples.stream().filter(sample -> sample.status() == status).toList();",
          "Предикат проверяет статус каждой записи. Оставшиеся DataSample собираются в List с исходным порядком."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static List<String> normalizedLabels(List<DataSample> samples) {",
          "Превращаем наблюдения в нормализованные строки и сортируем их. Повторы при этом остаются."
        ],
        [
          "        return samples.stream()",
          "Завершаем этот метод и возвращаем `samples.stream()`."
        ],
        [
          "                .map(sample -> sample.label().strip().toLowerCase(Locale.ROOT))",
          "Из каждого объекта берём метку, снимаем внешние пробелы и переводим в нижний регистр. При этом тип элемента становится String."
        ],
        [
          "                .sorted()",
          "Сортируем получившиеся строки по их естественному порядку. Например, cat идёт перед dog."
        ],
        [
          "                .toList();",
          "Запускаем проход и собираем значения. Возвращаемый этой операцией список немодифицируемый."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static Map<String, Long> countBySource(List<DataSample> samples) {",
          "Собираем карту «источник → количество наблюдений»."
        ],
        [
          "        return samples.stream().collect(Collectors.groupingBy(DataSample::source, Collectors.counting()));",
          "DataSample::source выбирает ключ группы. counting считает записи этой группы и возвращает Long. A, B, A дают A→2L и B→1L."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static Optional<DataSample> maxFeatures(List<DataSample> samples) {",
          "Возвращаем максимум по количеству признаков, при равенстве по ID. Пустая выборка даёт пустой Optional."
        ],
        [
          "        return samples.stream().max(Comparator.comparingInt(DataSample::featureCount)",
          "Завершаем этот метод и возвращаем `samples.stream().max(Comparator.comparingInt(DataSample::featureCount)`."
        ],
        [
          "                .thenComparing(DataSample::id));",
          "Разрешаем ничью по ID. В max при одинаковом числе признаков победит больший ID."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static List<DataSample> sortedSamples(List<DataSample> samples) {",
          "Строим отсортированный ответ по числу признаков, затем по ID, не переставляя элементы входного списка."
        ],
        [
          "        return samples.stream().sorted(Comparator.comparingInt(DataSample::featureCount)",
          "Завершаем этот метод и возвращаем `samples.stream().sorted(Comparator.comparingInt(DataSample::featureCount)`."
        ],
        [
          "                .thenComparing(DataSample::id)).toList();",
          "Разрешаем ничью по ID и собираем выдачу по возрастанию обоих ключей."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static Map<String, Double> averageFeaturesBySource(List<DataSample> samples) {",
          "Для каждого источника считаем среднее значение числа признаков."
        ],
        [
          "        return samples.stream().collect(Collectors.groupingBy(DataSample::source,",
          "Завершаем этот метод и возвращаем `samples.stream().collect(Collectors.groupingBy(DataSample::source,`."
        ],
        [
          "                Collectors.averagingInt(DataSample::featureCount)));",
          "Внутри каждой группы читаем число признаков и делим сумму на размер группы. Результат каждой группы — Double."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "DataSample.java",
      "path": "java7/DataSample.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/DataSample.java",
      "description": "Java record хранит неизменяемые компоненты наблюдения и проверяет их при создании.",
      "rows": [
        [
          "package edu.course.lab07;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07."
        ],
        [
          "",
          ""
        ],
        [
          "public record DataSample(String id, String label, String source,",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "                         int featureCount, SampleStatus status) {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    public DataSample {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        if (id == null || id.isBlank() || label == null || label.isBlank()",
          "Выполняем следующий блок только при условии `(id == null || id.isBlank() || label == null || label.isBlank()`."
        ],
        [
          "                || source == null || source.isBlank() || featureCount <= 0 || status == null) {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            throw new IllegalArgumentException(\"Invalid sample\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Invalid sample\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "SampleStatus.java",
      "path": "java7/SampleStatus.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/main/java/edu/course/lab07/SampleStatus.java",
      "description": "Перечисление для фильтра по статусу.",
      "rows": [
        [
          "package edu.course.lab07;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07."
        ],
        [
          "",
          ""
        ],
        [
          "public enum SampleStatus {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    NEW, READY, REJECT",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "DataAnalyticsTest.java",
      "path": "java7/DataAnalyticsTest.java",
      "url": "https://github.com/Flameek/java-labs-flameek/blob/lab/07-streams/lab07/src/test/java/edu/course/lab07/DataAnalyticsTest.java",
      "description": "",
      "rows": [
        [
          "package edu.course.lab07;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab07."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.ArrayList;",
          "Подключаем список на растущем массиве для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.Map;",
          "Подключаем интерфейс карты ключей и значений для использования короткого имени в файле."
        ],
        [
          "import org.junit.jupiter.api.Test;",
          "Подключаем аннотацию тестов JUnit для использования короткого имени в файле."
        ],
        [
          "import static org.junit.jupiter.api.Assertions.*;",
          "Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "class DataAnalyticsTest {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private final DataSample a = new DataSample(\"S-103\", \" Cat \", \"camera-1\", 128, SampleStatus.READY);",
          "Сохраняем `new DataSample(\"S-103\", \" Cat \", \"camera-1\", 128, SampleStatus.READY)` в `a` (входной массив или вектор). Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "    private final DataSample b = new DataSample(\"S-102\", \"DOG\", \"camera-2\", 64, SampleStatus.NEW);",
          "Сохраняем `new DataSample(\"S-102\", \"DOG\", \"camera-2\", 64, SampleStatus.NEW)` в `b`. Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "    private final DataSample c = new DataSample(\"S-101\", \"Bird\", \"camera-1\", 128, SampleStatus.READY);",
          "Сохраняем `new DataSample(\"S-101\", \"Bird\", \"camera-1\", 128, SampleStatus.READY)` в `c`. Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "    private final DataSample d = new DataSample(\"S-104\", \"Tree\", \"camera-3\", 256, SampleStatus.REJECT);",
          "Сохраняем `new DataSample(\"S-104\", \"Tree\", \"camera-3\", 256, SampleStatus.REJECT)` в `d`. Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void preparation() {",
          "Отдельное упражнение: три Callable с числами 10, 20 и 30 отправляются пулу и собираются по порядку."
        ],
        [
          "        var input = new ArrayList<>(List.of(\"java\", \"\", \"git\", \"maven\", \"api\"));",
          "Сохраняем `new ArrayList<>(List.of(\"java\", \"\", \"git\", \"maven\", \"api\"))` в `input`."
        ],
        [
          "        var copy = List.copyOf(input);",
          "Сохраняем `List.copyOf(input)` в `copy`."
        ],
        [
          "        assertEquals(List.of(\"API\", \"GIT\", \"JAVA\", \"MAVEN\"), DataAnalytics.prepareWords(input));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(copy, input);",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void empty() {",
          "Входим в метод `empty`. Аргументы не требуются."
        ],
        [
          "        List<DataSample> input = List.of();",
          "Сохраняем `List.of()` в `input`."
        ],
        [
          "        assertTrue(DataAnalytics.filterByStatus(input, SampleStatus.READY).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertTrue(DataAnalytics.normalizedLabels(input).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertTrue(DataAnalytics.countBySource(input).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertTrue(DataAnalytics.maxFeatures(input).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertTrue(DataAnalytics.sortedSamples(input).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertTrue(DataAnalytics.averageFeaturesBySource(input).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void singleton() {",
          "Входим в метод `singleton`. Аргументы не требуются."
        ],
        [
          "        assertEquals(List.of(a), DataAnalytics.sortedSamples(List.of(a)));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(a, DataAnalytics.maxFeatures(List.of(a)).orElseThrow());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(Map.of(\"camera-1\", 1L), DataAnalytics.countBySource(List.of(a)));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void analyticsAndInputUnchanged() {",
          "Входим в метод `analyticsAndInputUnchanged`. Аргументы не требуются."
        ],
        [
          "        var input = new ArrayList<>(List.of(a,b,d,c));",
          "Сохраняем `new ArrayList<>(List.of(a,b,d,c))` в `input`."
        ],
        [
          "        var copy = List.copyOf(input);",
          "Сохраняем `List.copyOf(input)` в `copy`."
        ],
        [
          "        assertEquals(List.of(a,c), DataAnalytics.filterByStatus(input, SampleStatus.READY));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertTrue(DataAnalytics.filterByStatus(List.of(a), SampleStatus.REJECT).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        assertEquals(List.of(\"bird\",\"cat\",\"dog\",\"tree\"), DataAnalytics.normalizedLabels(input));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(Map.of(\"camera-1\",2L,\"camera-2\",1L,\"camera-3\",1L), DataAnalytics.countBySource(input));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(d, DataAnalytics.maxFeatures(input).orElseThrow());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(List.of(b,c,a,d), DataAnalytics.sortedSamples(input));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertEquals(Map.of(\"camera-1\",128.0,\"camera-2\",64.0,\"camera-3\",256.0),",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "                DataAnalytics.averageFeaturesBySource(input));",
          "Выполняем `DataAnalytics.averageFeaturesBySource(input))` в текущем блоке."
        ],
        [
          "        assertEquals(copy, input);",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    }
  ],
  "java/3": [
    {
      "name": "BatchDemo.java",
      "path": "java8/BatchDemo.java",
      "url": null,
      "description": "Владелец пула и пример с суммой и средним по частям набора данных.",
      "rows": [
        [
          "package edu.course.lab08;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.ArrayList;",
          "Подключаем список на растущем массиве для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.Callable;",
          "Подключаем описание задачи с возвращаемым значением для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.ExecutionException;",
          "Подключаем обёртку ошибки внутри Future для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.ExecutorService;",
          "Подключаем интерфейс исполнительного пула для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.Executors;",
          "Подключаем фабрики пулов для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.Future;",
          "Подключаем способ дождаться результата запущенной задачи для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "/** Подготовительное упражнение и обработка частей набора данных для ИСИИ. */",
          "Комментарий для читателя. Java не выполняет этот текст."
        ],
        [
          "public final class BatchDemo {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private BatchDemo() {}",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "",
          ""
        ],
        [
          "    public record Summary(double sum, double mean) {}",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "",
          ""
        ],
        [
          "    public static List<Integer> preparation() throws InterruptedException, ExecutionException {",
          "Отдельное упражнение: три Callable с числами 10, 20 и 30 отправляются пулу и собираются по порядку."
        ],
        [
          "        ExecutorService executor = Executors.newFixedThreadPool(2);",
          "Сохраняем `Executors.newFixedThreadPool(2)` в `executor` (пул исполнения)."
        ],
        [
          "        try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "            List<Callable<Integer>> tasks = List.of(() -> 10, () -> 20, () -> 30);",
          "Сохраняем `List.of(() -> 10, () -> 20, () -> 30)` в `tasks`."
        ],
        [
          "            List<Future<Integer>> futures = new ArrayList<>(tasks.size());",
          "Сохраняем `new ArrayList<>(tasks.size())` в `futures` (результаты, которых можно дождаться)."
        ],
        [
          "            for (Callable<Integer> task : tasks) {",
          "Начинаем проход: `(Callable<Integer> task : tasks)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "                futures.add(executor.submit(task));",
          "Выполняем `futures.add(executor.submit(task))` в текущем блоке."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "            List<Integer> values = new ArrayList<>(tasks.size());",
          "Сохраняем `new ArrayList<>(tasks.size())` в `values`."
        ],
        [
          "            for (Future<Integer> future : futures) {",
          "Начинаем проход: `(Future<Integer> future : futures)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "                values.add(future.get());",
          "Выполняем `values.add(future.get())` в текущем блоке."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "            return values;",
          "Завершаем этот метод и возвращаем `values`."
        ],
        [
          "        } finally {",
          "Выполняем этот блок при любом выходе из try, в том числе при исключении."
        ],
        [
          "            executor.shutdown();",
          "Выполняем `executor.shutdown()` в текущем блоке."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static Summary summarize(double[] values) {",
          "Проверяем массив на пустоту и конечность чисел, затем возвращаем сумму и среднее."
        ],
        [
          "        if (values.length == 0) {",
          "Выполняем следующий блок только при условии `(values.length == 0)`."
        ],
        [
          "            throw new IllegalArgumentException(\"Empty dataset part\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Empty dataset part\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        double sum = 0;",
          "Сохраняем `0` в `sum`."
        ],
        [
          "        for (double value : values) {",
          "Начинаем проход: `(double value : values)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "            if (!Double.isFinite(value)) {",
          "Выполняем следующий блок только при условии `(!Double.isFinite(value))`."
        ],
        [
          "                throw new IllegalArgumentException(\"Non-finite dataset value\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Non-finite dataset value\")` описывает причину ошибки."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "            sum += value;",
          "Сохраняем `value` в `+`."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        if (!Double.isFinite(sum)) {",
          "Выполняем следующий блок только при условии `(!Double.isFinite(sum))`."
        ],
        [
          "            throw new IllegalArgumentException(\"Non-finite sum\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"Non-finite sum\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        return new Summary(sum, sum / values.length);",
          "Завершаем этот метод и возвращаем `new Summary(sum, sum / values.length)`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static List<TaskResult<Summary>> processParts(List<double[]> parts)",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            throws InterruptedException {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        ExecutorService executor = Executors.newFixedThreadPool(2);",
          "Сохраняем `Executors.newFixedThreadPool(2)` в `executor` (пул исполнения)."
        ],
        [
          "        try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "            return new BatchProcessor<double[], Summary>()",
          "Завершаем этот метод и возвращаем `new BatchProcessor<double[], Summary>()`."
        ],
        [
          "                    .processConcurrently(parts, BatchDemo::summarize, executor);",
          "Продолжаем цепочку: предыдущий результат передаётся в `processConcurrently(parts, BatchDemo::summarize, executor)`."
        ],
        [
          "        } finally {",
          "Выполняем этот блок при любом выходе из try, в том числе при исключении."
        ],
        [
          "            executor.shutdown();",
          "Выполняем `executor.shutdown()` в текущем блоке."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static void main(String[] args) throws InterruptedException, ExecutionException {",
          "Входим в метод `main`. Его параметры: String[] args."
        ],
        [
          "        System.out.println(preparation());",
          "Выполняем `System.out.println(preparation())` в текущем блоке."
        ],
        [
          "        var parts = List.of(new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9});",
          "Сохраняем `List.of(new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9})` в `parts`."
        ],
        [
          "        for (TaskResult<Summary> result : processParts(parts)) {",
          "Начинаем проход: `(TaskResult<Summary> result : processParts(parts))`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "            System.out.println(result.index() + \" -> \"",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "                    + (result.isSuccess() ? result.value() : result.error().getMessage()));",
          "Выполняем `+ (result.isSuccess() ? result.value() : result.error().getMessage()))` в текущем блоке."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "BatchProcessor.java",
      "path": "java8/BatchProcessor.java",
      "url": null,
      "description": "Основное решение. Последовательный вариант и пул используют одну обработку исхода отдельной задачи.",
      "rows": [
        [
          "package edu.course.lab08;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.ArrayList;",
          "Подключаем список на растущем массиве для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.Callable;",
          "Подключаем описание задачи с возвращаемым значением для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.ExecutionException;",
          "Подключаем обёртку ошибки внутри Future для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.ExecutorService;",
          "Подключаем интерфейс исполнительного пула для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.Future;",
          "Подключаем способ дождаться результата запущенной задачи для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "/** Выполняет независимые задачи и сохраняет порядок входа в результатах. */",
          "Комментарий для читателя. Java не выполняет этот текст."
        ],
        [
          "public final class BatchProcessor<T, R> {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "",
          ""
        ],
        [
          "    public List<TaskResult<R>> processSequentially(",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            List<T> inputs,",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            TaskFunction<T, R> function) {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        List<TaskResult<R>> results = new ArrayList<>(inputs.size());",
          "Выделяем список результатов с запасом под все входные элементы. У него пока размер 0; inputs.size() задаёт начальную ёмкость."
        ],
        [
          "        int index = 0;",
          "Сохраняем `0` в `index`."
        ],
        [
          "        for (T input : inputs) {",
          "Начинаем проход: `(T input : inputs)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "            results.add(runTask(index++, input, function));",
          "Передаём текущий индекс, элемент и функцию в runTask. Постинкремент увеличивает индекс для следующей итерации. Полученный исход добавляем в список."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        return results;",
          "Завершаем этот метод и возвращаем `results`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public List<TaskResult<R>> processConcurrently(",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            List<T> inputs,",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            TaskFunction<T, R> function,",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            ExecutorService executor) throws InterruptedException {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        List<Future<TaskResult<R>>> futures = new ArrayList<>(inputs.size());",
          "Сохраняем `new ArrayList<>(inputs.size())` в `futures` (результаты, которых можно дождаться)."
        ],
        [
          "        List<TaskResult<R>> results = new ArrayList<>(inputs.size());",
          "Выделяем список результатов с запасом под все входные элементы. У него пока размер 0; inputs.size() задаёт начальную ёмкость."
        ],
        [
          "        try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "            int index = 0;",
          "Сохраняем `0` в `index`."
        ],
        [
          "            for (T input : inputs) {",
          "Начинаем проход: `(T input : inputs)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "                int position = index++;",
          "Фиксируем индекс текущего элемента в отдельной локальной переменной position. Лямбда на следующей строке запомнит именно это значение."
        ],
        [
          "                Callable<TaskResult<R>> task = () -> runTask(position, input, function);",
          "Создаём описание работы без запуска. Когда пул вызовет Callable, тот вернёт TaskResult для захваченной позиции."
        ],
        [
          "                futures.add(executor.submit(task));",
          "Отправляем задачу в пул и сохраняем Future в том же порядке, что у inputs. Рабочий поток может начать задачу сразу после отправки."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "            for (Future<TaskResult<R>> future : futures) {",
          "Начинаем проход: `(Future<TaskResult<R>> future : futures)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "                results.add(future.get());",
          "Читаем очередной Future и добавляем результат. Если вычисление не готово, get ждёт; готовые последующие задачи могут уже лежать в памяти."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "            return results;",
          "Завершаем этот метод и возвращаем `results`."
        ],
        [
          "        } catch (ExecutionException exception) {",
          "Обрабатываем только исключение указанного типа из связанного блока try."
        ],
        [
          "            // Обычные исключения задачи уже упакованы в TaskResult.",
          "Комментарий для читателя. Java не выполняет этот текст."
        ],
        [
          "            if (exception.getCause() instanceof Error error) {",
          "Выполняем следующий блок только при условии `(exception.getCause() instanceof Error error)`."
        ],
        [
          "                throw error;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "            throw new IllegalStateException(\"Unexpected task failure\", exception.getCause());",
          "Останавливаем обычное выполнение: `IllegalStateException(\"Unexpected task failure\", exception.getCause())` описывает причину ошибки."
        ],
        [
          "        } finally {",
          "Выполняем этот блок при любом выходе из try, в том числе при исключении."
        ],
        [
          "            if (results.size() != inputs.size()) {",
          "Сбор неполный, например клиента прервали или пул отклонил задачу. Ниже пытаемся отменить незаконченные futures."
        ],
        [
          "                for (Future<TaskResult<R>> future : futures) {",
          "Начинаем проход: `(Future<TaskResult<R>> future : futures)`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "                    if (!future.isDone()) {",
          "Выполняем следующий блок только при условии `(!future.isDone())`."
        ],
        [
          "                        future.cancel(true);",
          "Просим отменить задачу. Если она уже работает, true разрешает послать рабочему потоку прерывание; остановка зависит от реакции кода."
        ],
        [
          "                    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "                }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    private TaskResult<R> runTask(int index, T input, TaskFunction<T, R> function) {",
          "Общий шаг для обоих вариантов. Возвращаем значение либо оборачиваем прикладное исключение в TaskResult с исходным индексом."
        ],
        [
          "        try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "            return TaskResult.success(index, function.apply(input));",
          "Пробуем прикладную функцию. При успехе сохраняем индекс и результат; при исключении передаём управление в catch ниже."
        ],
        [
          "        } catch (InterruptedException exception) {",
          "Обрабатываем только исключение указанного типа из связанного блока try."
        ],
        [
          "            Thread.currentThread().interrupt();",
          "Восстанавливаем флаг прерывания текущего потока после того, как поймали InterruptedException самой прикладной задачи."
        ],
        [
          "            return TaskResult.failure(index, exception);",
          "Завершаем этот метод и возвращаем `TaskResult.failure(index, exception)`."
        ],
        [
          "        } catch (Exception exception) {",
          "Обрабатываем только исключение указанного типа из связанного блока try."
        ],
        [
          "            return TaskResult.failure(index, exception);",
          "Завершаем этот метод и возвращаем `TaskResult.failure(index, exception)`."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "TaskFunction.java",
      "path": "java8/TaskFunction.java",
      "url": null,
      "description": "Интерфейс задачи: получить элемент T, вернуть значение R или выбросить исключение.",
      "rows": [
        [
          "package edu.course.lab08;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08."
        ],
        [
          "",
          ""
        ],
        [
          "@FunctionalInterface",
          "Компилятор проверяет наличие ровно одного абстрактного метода, чтобы интерфейс подходил для лямбды."
        ],
        [
          "public interface TaskFunction<T, R> {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    R apply(T input) throws Exception;",
          "Выполняем `R apply(T input) throws Exception` в текущем блоке."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "TaskResult.java",
      "path": "java8/TaskResult.java",
      "url": null,
      "description": "Объект одного исхода: индекс, значение либо исключение.",
      "rows": [
        [
          "package edu.course.lab08;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08."
        ],
        [
          "",
          ""
        ],
        [
          "import java.util.Objects;",
          "Подключаем проверки обычных ссылок для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "/** Результат одного элемента входного списка. */",
          "Комментарий для читателя. Java не выполняет этот текст."
        ],
        [
          "public final class TaskResult<R> {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private final int index;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    private final R value;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "    private final Exception error;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "",
          ""
        ],
        [
          "    private TaskResult(int index, R value, Exception error) {",
          "Входим в метод `TaskResult`. Его параметры: int index, R value, Exception error."
        ],
        [
          "        if (index < 0) {",
          "Выполняем следующий блок только при условии `(index < 0)`."
        ],
        [
          "            throw new IllegalArgumentException(\"index must be non-negative\");",
          "Останавливаем обычное выполнение: `IllegalArgumentException(\"index must be non-negative\")` описывает причину ошибки."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        this.index = index;",
          "Сохраняем `index` в `this.index`."
        ],
        [
          "        this.value = value;",
          "Сохраняем `value` в `this.value`."
        ],
        [
          "        this.error = error;",
          "Сохраняем `error` в `this.error`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static <R> TaskResult<R> success(int index, R value) {",
          "Входим в метод `success`. Его параметры: int index, R value."
        ],
        [
          "        return new TaskResult<>(index, value, null);",
          "Создаём успешную запись: значение может быть любым R, поле ошибки пустое."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public static <R> TaskResult<R> failure(int index, Exception error) {",
          "Входим в метод `failure`. Его параметры: int index, Exception error."
        ],
        [
          "        return new TaskResult<>(index, null, Objects.requireNonNull(error, \"error\"));",
          "Создаём запись об ошибке. Проверка requireNonNull не позволяет замаскировать ошибку пустой ссылкой."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public int index() {",
          "Строим индекс LSH: каждый ключ-подпись хранит список индексов вакансий, получивших эту подпись."
        ],
        [
          "        return index;",
          "Завершаем этот метод и возвращаем `index`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public R value() {",
          "Входим в метод `value`. Аргументы не требуются."
        ],
        [
          "        return value;",
          "Завершаем этот метод и возвращаем `value`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public Exception error() {",
          "Входим в метод `error`. Аргументы не требуются."
        ],
        [
          "        return error;",
          "Завершаем этот метод и возвращаем `error`."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    public boolean isSuccess() {",
          "Входим в метод `isSuccess`. Аргументы не требуются."
        ],
        [
          "        return error == null;",
          "Успех определяется отсутствием исключения. Даже допустимое значение null не путается с ошибкой."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    },
    {
      "name": "BatchProcessorTest.java",
      "path": "java8/BatchProcessorTest.java",
      "url": null,
      "description": "",
      "rows": [
        [
          "package edu.course.lab08;",
          "Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08."
        ],
        [
          "",
          ""
        ],
        [
          "import java.io.IOException;",
          "Подключаем `java.io.IOException` для использования короткого имени в файле."
        ],
        [
          "import java.time.Duration;",
          "Подключаем `java.time.Duration` для использования короткого имени в файле."
        ],
        [
          "import java.util.ArrayList;",
          "Подключаем список на растущем массиве для использования короткого имени в файле."
        ],
        [
          "import java.util.List;",
          "Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.CountDownLatch;",
          "Подключаем защёлку, позволяющую дождаться события в другом потоке для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.Executors;",
          "Подключаем фабрики пулов для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.FutureTask;",
          "Подключаем `java.util.concurrent.FutureTask` для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.LinkedBlockingQueue;",
          "Подключаем `java.util.concurrent.LinkedBlockingQueue` для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.ThreadPoolExecutor;",
          "Подключаем настраиваемый пул с возможностью наблюдать завершение задачи для использования короткого имени в файле."
        ],
        [
          "import java.util.concurrent.TimeUnit;",
          "Подключаем единицы времени у таймаутов для использования короткого имени в файле."
        ],
        [
          "import org.junit.jupiter.api.Test;",
          "Подключаем аннотацию тестов JUnit для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "import static org.junit.jupiter.api.Assertions.*;",
          "Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле."
        ],
        [
          "",
          ""
        ],
        [
          "class BatchProcessorTest {",
          "Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования."
        ],
        [
          "    private final BatchProcessor<Integer, Integer> processor = new BatchProcessor<>();",
          "Сохраняем `new BatchProcessor<>()` в `processor`. Ссылка или значение объявлены final и после присваивания не меняются."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void preparationReturnsSubmissionOrder() throws Exception {",
          "Входим в метод `preparationReturnsSubmissionOrder`. Аргументы не требуются."
        ],
        [
          "        assertEquals(List.of(10, 20, 30), BatchDemo.preparation());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void emptyInputDoesNotCallFunction() throws Exception {",
          "Входим в метод `emptyInputDoesNotCallFunction`. Аргументы не требуются."
        ],
        [
          "        var executor = Executors.newSingleThreadExecutor();",
          "Сохраняем `Executors.newSingleThreadExecutor()` в `executor` (пул исполнения)."
        ],
        [
          "        try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "            TaskFunction<Integer, Integer> unexpected = value -> fail(\"No task expected\");",
          "Сохраняем `value -> fail(\"No task expected\")` в `unexpected`."
        ],
        [
          "            assertTrue(processor.processSequentially(List.of(), unexpected).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "            assertTrue(processor.processConcurrently(List.of(), unexpected, executor).isEmpty());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "        } finally {",
          "Выполняем этот блок при любом выходе из try, в том числе при исключении."
        ],
        [
          "            executor.shutdown();",
          "Выполняем `executor.shutdown()` в текущем блоке."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        assertTrue(executor.isShutdown());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void bothModesKeepSuccessesAndInputsOnFailure() throws Exception {",
          "Входим в метод `bothModesKeepSuccessesAndInputsOnFailure`. Аргументы не требуются."
        ],
        [
          "        var input = new ArrayList<>(List.of(3, -1, 2));",
          "Сохраняем `new ArrayList<>(List.of(3, -1, 2))` в `input`."
        ],
        [
          "        var error = new IOException(\"part failed\");",
          "Сохраняем `new IOException(\"part failed\")` в `error`."
        ],
        [
          "        TaskFunction<Integer, Integer> task = value -> {",
          "Сохраняем `value -> {` в `task`."
        ],
        [
          "            if (value < 0) {",
          "Выполняем следующий блок только при условии `(value < 0)`."
        ],
        [
          "                throw error;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "            return value * 10;",
          "Завершаем этот метод и возвращаем `value * 10`."
        ],
        [
          "        };",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        var executor = Executors.newFixedThreadPool(2);",
          "Сохраняем `Executors.newFixedThreadPool(2)` в `executor` (пул исполнения)."
        ],
        [
          "        try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "            var sequential = processor.processSequentially(input, task);",
          "Сохраняем `processor.processSequentially(input, task)` в `sequential`."
        ],
        [
          "            var concurrent = processor.processConcurrently(input, task, executor);",
          "Сохраняем `processor.processConcurrently(input, task, executor)` в `concurrent`."
        ],
        [
          "            for (var results : List.of(sequential, concurrent)) {",
          "Начинаем проход: `(var results : List.of(sequential, concurrent))`. Тело повторяется для каждого значения или индекса."
        ],
        [
          "                assertEquals(List.of(0, 1, 2), results.stream().map(TaskResult::index).toList());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "                assertTrue(results.get(0).isSuccess());",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "                assertEquals(30, results.get(0).value());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "                assertFalse(results.get(1).isSuccess());",
          "Тест проходит эту строку только если выражение ложно."
        ],
        [
          "                assertSame(error, results.get(1).error());",
          "Проверяем, что обе ссылки указывают на один и тот же объект."
        ],
        [
          "                assertEquals(20, results.get(2).value());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "            assertEquals(List.of(3, -1, 2), input);",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "            assertFalse(executor.isShutdown());",
          "Тест проходит эту строку только если выражение ложно."
        ],
        [
          "            assertEquals(42, executor.submit(() -> 42).get(5, TimeUnit.SECONDS));",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        } finally {",
          "Выполняем этот блок при любом выходе из try, в том числе при исключении."
        ],
        [
          "            executor.shutdown();",
          "Выполняем `executor.shutdown()` в текущем блоке."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        assertTrue(executor.awaitTermination(5, TimeUnit.SECONDS));",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void preservesInputOrderWhenSecondFutureCompletesFirst() throws Exception {",
          "Входим в метод `preservesInputOrderWhenSecondFutureCompletesFirst`. Аргументы не требуются."
        ],
        [
          "        var secondFinished = new CountDownLatch(1);",
          "Сохраняем `new CountDownLatch(1)` в `secondFinished`."
        ],
        [
          "        // Первая задача ждёт. Первый afterExecute поэтому принадлежит второй.",
          "Комментарий для читателя. Java не выполняет этот текст."
        ],
        [
          "        var executor = new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS, new LinkedBlockingQueue<>()) {",
          "Сохраняем `new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS, new LinkedBlockingQueue<>()) {` в `executor` (пул исполнения)."
        ],
        [
          "            @Override",
          "Компилятор проверяет, что метод действительно переопределяет объявленный контракт."
        ],
        [
          "            protected void afterExecute(Runnable task, Throwable failure) {",
          "Входим в метод `afterExecute`. Его параметры: Runnable task, Throwable failure."
        ],
        [
          "                secondFinished.countDown();",
          "Выполняем `secondFinished.countDown()` в текущем блоке."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        };",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "            var results = processor.processConcurrently(List.of(10, 20), value -> {",
          "Сохраняем `processor.processConcurrently(List.of(10, 20), value -> {` в `results`."
        ],
        [
          "                if (value == 10 && !secondFinished.await(5, TimeUnit.SECONDS)) {",
          "Выполняем следующий блок только при условии `(value == 10 && !secondFinished.await(5, TimeUnit.SECONDS))`."
        ],
        [
          "                    throw new IllegalStateException(\"Second task did not finish\");",
          "Останавливаем обычное выполнение: `IllegalStateException(\"Second task did not finish\")` описывает причину ошибки."
        ],
        [
          "                }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "                return value;",
          "Завершаем этот метод и возвращаем `value`."
        ],
        [
          "            }, executor);",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "            assertTrue(results.stream().allMatch(TaskResult::isSuccess));",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "            assertEquals(List.of(10, 20), results.stream().map(TaskResult::value).toList());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        } finally {",
          "Выполняем этот блок при любом выходе из try, в том числе при исключении."
        ],
        [
          "            executor.shutdownNow();",
          "Выполняем `executor.shutdownNow()` в текущем блоке."
        ],
        [
          "        }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void interruptionReachesCallerAndCancelsRunningTask() {",
          "Входим в метод `interruptionReachesCallerAndCancelsRunningTask`. Аргументы не требуются."
        ],
        [
          "        assertTimeoutPreemptively(Duration.ofSeconds(10), () -> {",
          "JUnit ограничивает время проверки, чтобы зависание завершилось ошибкой."
        ],
        [
          "            var running = new CountDownLatch(1);",
          "Сохраняем `new CountDownLatch(1)` в `running`."
        ],
        [
          "            var cancelled = new CountDownLatch(1);",
          "Сохраняем `new CountDownLatch(1)` в `cancelled`."
        ],
        [
          "            var release = new CountDownLatch(1);",
          "Сохраняем `new CountDownLatch(1)` в `release`."
        ],
        [
          "            var executor = Executors.newSingleThreadExecutor();",
          "Сохраняем `Executors.newSingleThreadExecutor()` в `executor` (пул исполнения)."
        ],
        [
          "            var waiter = new FutureTask<Void>(() -> {",
          "Сохраняем `new FutureTask<Void>(() -> {` в `waiter`."
        ],
        [
          "                assertThrows(InterruptedException.class, () ->",
          "JUnit выполняет переданную лямбду и ожидает исключение заданного типа."
        ],
        [
          "                        processor.processConcurrently(List.of(1), value -> {",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "                            running.countDown();",
          "Выполняем `running.countDown()` в текущем блоке."
        ],
        [
          "                            try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "                                release.await();",
          "Выполняем `release.await()` в текущем блоке."
        ],
        [
          "                            } catch (InterruptedException exception) {",
          "Обрабатываем только исключение указанного типа из связанного блока try."
        ],
        [
          "                                cancelled.countDown();",
          "Выполняем `cancelled.countDown()` в текущем блоке."
        ],
        [
          "                                throw exception;",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "                            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "                            return value;",
          "Завершаем этот метод и возвращаем `value`."
        ],
        [
          "                        }, executor));",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "                return null;",
          "Завершаем этот метод и возвращаем `null`."
        ],
        [
          "            });",
          "Закрываем вызов или вложенную лямбду; её значения передаются во внешний вызов."
        ],
        [
          "            var caller = new Thread(waiter);",
          "Сохраняем `new Thread(waiter)` в `caller`."
        ],
        [
          "            caller.start();",
          "Выполняем `caller.start()` в текущем блоке."
        ],
        [
          "            try {",
          "Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку."
        ],
        [
          "                assertTrue(running.await(3, TimeUnit.SECONDS));",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "                caller.interrupt();",
          "Выполняем `caller.interrupt()` в текущем блоке."
        ],
        [
          "                waiter.get(3, TimeUnit.SECONDS);",
          "Выполняем `waiter.get(3, TimeUnit.SECONDS)` в текущем блоке."
        ],
        [
          "                assertTrue(cancelled.await(3, TimeUnit.SECONDS));",
          "Тест проходит эту строку только если выражение истинно."
        ],
        [
          "                assertFalse(executor.isShutdown());",
          "Тест проходит эту строку только если выражение ложно."
        ],
        [
          "            } finally {",
          "Выполняем этот блок при любом выходе из try, в том числе при исключении."
        ],
        [
          "                release.countDown();",
          "Выполняем `release.countDown()` в текущем блоке."
        ],
        [
          "                executor.shutdownNow();",
          "Выполняем `executor.shutdownNow()` в текущем блоке."
        ],
        [
          "            }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "        });",
          "Закрываем вызов или вложенную лямбду; её значения передаются во внешний вызов."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "",
          ""
        ],
        [
          "    @Test",
          "JUnit запускает следующий метод как отдельный тест."
        ],
        [
          "    void dataPartsProduceSumsMeansAndLocalErrors() throws InterruptedException {",
          "Входим в метод `dataPartsProduceSumsMeansAndLocalErrors`. Аргументы не требуются."
        ],
        [
          "        var results = BatchDemo.processParts(List.of(",
          "Сохраняем `BatchDemo.processParts(List.of(` в `results`."
        ],
        [
          "                new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9}));",
          "Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками."
        ],
        [
          "        assertEquals(new BatchDemo.Summary(6, 3), results.get(0).value());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertInstanceOf(IllegalArgumentException.class, results.get(1).error());",
          "Проверяем тип полученного объекта."
        ],
        [
          "        assertEquals(new BatchDemo.Summary(6, 2), results.get(2).value());",
          "JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй)."
        ],
        [
          "        assertThrows(IllegalArgumentException.class, () -> BatchDemo.summarize(new double[]{Double.NaN}));",
          "JUnit выполняет переданную лямбду и ожидает исключение заданного типа."
        ],
        [
          "    }",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ],
        [
          "}",
          "Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны."
        ]
      ]
    }
  ],
  "siaod/7": [
    {
      "name": "lab07-substring-search-completed.py",
      "path": "lab_07/lab07-substring-search-completed.py",
      "url": "https://github.com/Flameek/second_year/blob/main/lab_07/lab07-substring-search-completed.py",
      "description": "Четыре поисковых алгоритма, эталон, проверки, генерация и замеры в одном файле.",
      "rows": [
        [
          "#!/usr/bin/env python3",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# -*- coding: utf-8 -*-",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "\"\"\"ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка.",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "Решение КИМ-07; см. README и протокол верификации",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "(docs/ai-verification.md).",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "Соглашения:",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "- каждая функция поиска возвращает пару (occurrences, comparisons):",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "  список ВСЕХ индексов вхождений шаблона (включая перекрывающиеся,",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "  по возрастанию) и число выполненных сравнений символов;",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "- пустой шаблон считаем не встречающимся: возвращаем ([], 0);",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "- таблицу плохого символа стройте словарём {символ: индекс}, а не списком",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "  на 256 позиций — тексты могут содержать произвольные символы Юникода.",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "Запуск: python lab07-substring-search-starter.py --variant N",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "\"\"\"",
          "Часть описания: ЛР 7. Сравнительный анализ КМП, Рабина–Карпа и Бойера–Мура — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "from __future__ import annotations",
          "Подключаем `annotations`."
        ],
        [
          "",
          ""
        ],
        [
          "import argparse",
          "Подключаем разбор аргументов командной строки."
        ],
        [
          "import csv",
          "Подключаем чтение и запись CSV."
        ],
        [
          "from pathlib import Path",
          "Подключаем удобную работу с путями к файлам."
        ],
        [
          "import random",
          "Подключаем генерацию псевдослучайных входов."
        ],
        [
          "import statistics",
          "Подключаем статистические сводки замеров."
        ],
        [
          "import time",
          "Подключаем измерение времени."
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 1. Алгоритмы поиска подстрок (реализуются вручную, без re и str.find",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "#    в основной части; str.find используется только в эталоне для сверки)",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def naive_search(text: str, pattern: str) -> tuple[list[int], int]:",
          "Перебираем начало окна. Для каждого начала проверяем шаблон слева направо и собираем все индексы, даже если окна перекрываются."
        ],
        [
          "    \"\"\"Наивный поиск со сдвигом на одну позицию. Ожидаемая сложность: O(n*m).",
          "Часть описания: Наивный поиск со сдвигом на одну позицию. Ожидаемая сложность: O(n*m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Эталон для сверки остальных алгоритмов: прост настолько, что в его",
          "Часть описания: Наивный поиск со сдвигом на одну позицию. Ожидаемая сложность: O(n*m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    корректности легко убедиться. Считайте каждое сравнение символов.",
          "Часть описания: Наивный поиск со сдвигом на одну позицию. Ожидаемая сложность: O(n*m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Наивный поиск со сдвигом на одну позицию. Ожидаемая сложность: O(n*m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    if not pattern or len(pattern) > len(text):",
          "Выполняем следующий блок, если (проверка отсутствия или ложности `pattern` (искомый шаблон)) или (число элементов в `pattern` (искомый шаблон) больше число элементов в `text` (строка поиска))."
        ],
        [
          "        return [], 0",
          "Завершаем функцию и отдаём кортеж (пустой список, `0`)."
        ],
        [
          "    occurrences, comparisons = [], 0",
          "Готовим пустой список ответов и нулевой счётчик фактически выполненных сравнений символов."
        ],
        [
          "    for start in range(len(text) - len(pattern) + 1):",
          "Проверяем каждое начало, при котором шаблон целиком помещается в текст. Для n=5 и m=3 это 0, 1, 2."
        ],
        [
          "        for j, char in enumerate(pattern):",
          "Перебираем пары «индекс, значение» из `pattern` (искомый шаблон). Текущий элемент получает имя кортеж (`j`, `char`)."
        ],
        [
          "            comparisons += 1",
          "Прибавляем `1`. Меняется `comparisons` (счётчик сравнений символов)."
        ],
        [
          "            if text[start + j] != char:",
          "Сопоставляем j-й символ шаблона с символом текста в той же позиции окна. Одного различия достаточно, чтобы отвергнуть окно."
        ],
        [
          "                break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "        else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "            occurrences.append(start)",
          "Выполняем добавление в конец у `occurrences` (индексы найденных вхождений) с аргументами `start` (начало текущего окна); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return occurrences, comparisons",
          "Завершаем функцию и отдаём кортеж (`occurrences` (индексы найденных вхождений), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def prefix_function(pattern: str) -> list[int]:",
          "Обёртка возвращает только π, поскольку пользователю этой функции счётчик сравнений не нужен."
        ],
        [
          "    \"\"\"Префикс-функция шаблона: pi[i] — длина наибольшего собственного",
          "Часть описания: Префикс-функция шаблона: pi[i] — длина наибольшего собственного Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    префикса подстроки pattern[:i+1], совпадающего с её суффиксом.",
          "Часть описания: Префикс-функция шаблона: pi[i] — длина наибольшего собственного Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Ожидаемая сложность построения: O(m).",
          "Часть описания: Префикс-функция шаблона: pi[i] — длина наибольшего собственного Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Префикс-функция шаблона: pi[i] — длина наибольшего собственного Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    return _prefix_with_count(pattern)[0]",
          "Завершаем функцию и отдаём элемент вызов `_prefix_with_count` с аргументами `pattern` (искомый шаблон) по индексу `0`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def _prefix_with_count(pattern):",
          "Строим π: подбираем самую длинную подходящую границу каждого префикса и отдельно считаем сравнения."
        ],
        [
          "    pi = [0] * len(pattern)",
          "Выделяем по одной длине границы на символ шаблона. Для префикса длины 1 ответ уже равен нулю."
        ],
        [
          "    comparisons = 0",
          "Записываем `0` в `comparisons` (счётчик сравнений символов)."
        ],
        [
          "    for i in range(1, len(pattern)):",
          "Перебираем последовательность целых с исключённой правой границей `1`, число элементов в `pattern` (искомый шаблон). Текущий элемент получает имя `i`."
        ],
        [
          "        j = pi[i - 1]",
          "Берём длину границы предыдущего префикса и пробуем продлить её новым символом."
        ],
        [
          "        while True:",
          "Повторяем блок, пока `True`."
        ],
        [
          "            comparisons += 1",
          "Прибавляем `1`. Меняется `comparisons` (счётчик сравнений символов)."
        ],
        [
          "            if pattern[i] == pattern[j]:",
          "Выполняем следующий блок, если элемент `pattern` (искомый шаблон) по индексу `i` равно элемент `pattern` (искомый шаблон) по индексу `j`."
        ],
        [
          "                j += 1",
          "Прибавляем `1`. Меняется `j`."
        ],
        [
          "                break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "            if j == 0:",
          "Выполняем следующий блок, если `j` равно `0`."
        ],
        [
          "                break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "            j = pi[j - 1]",
          "Переходим к следующей меньшей границе уже совпавшей части. Символ текста или шаблона, который сейчас проверяем, остаётся прежним."
        ],
        [
          "        pi[i] = j",
          "Фиксируем найденную длину собственной границы для префикса pattern[:i+1]."
        ],
        [
          "    return pi, comparisons",
          "Завершаем функцию и отдаём кортеж (`pi` (таблица длин границ), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def kmp_search(text: str, pattern: str) -> tuple[list[int], int]:",
          "КМП проходит текст слева направо. j хранит длину совпавшего начала шаблона, а π позволяет уменьшать j без повторного чтения предыдущих символов текста."
        ],
        [
          "    \"\"\"Поиск Кнута–Морриса–Пратта. Ожидаемая сложность: O(n+m).",
          "Часть описания: Поиск Кнута–Морриса–Пратта. Ожидаемая сложность: O(n+m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    После найденного вхождения продолжайте по префикс-функции —",
          "Часть описания: Поиск Кнута–Морриса–Пратта. Ожидаемая сложность: O(n+m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    перекрывающиеся вхождения не должны теряться.",
          "Часть описания: Поиск Кнута–Морриса–Пратта. Ожидаемая сложность: O(n+m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Поиск Кнута–Морриса–Пратта. Ожидаемая сложность: O(n+m). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    if not pattern or len(pattern) > len(text):",
          "Выполняем следующий блок, если (проверка отсутствия или ложности `pattern` (искомый шаблон)) или (число элементов в `pattern` (искомый шаблон) больше число элементов в `text` (строка поиска))."
        ],
        [
          "        return [], 0",
          "Завершаем функцию и отдаём кортеж (пустой список, `0`)."
        ],
        [
          "    pi, comparisons = _prefix_with_count(pattern)",
          "Записываем вызов `_prefix_with_count` с аргументами `pattern` (искомый шаблон) в кортеж (`pi` (таблица длин границ), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "    occurrences, j = [], 0",
          "Записываем кортеж (пустой список, `0`) в кортеж (`occurrences` (индексы найденных вхождений), `j`)."
        ],
        [
          "    for i, char in enumerate(text):",
          "Перебираем пары «индекс, значение» из `text` (строка поиска). Текущий элемент получает имя кортеж (`i`, `char`)."
        ],
        [
          "        while True:",
          "Повторяем блок, пока `True`."
        ],
        [
          "            comparisons += 1",
          "Прибавляем `1`. Меняется `comparisons` (счётчик сравнений символов)."
        ],
        [
          "            if char == pattern[j]:",
          "Выполняем следующий блок, если `char` равно элемент `pattern` (искомый шаблон) по индексу `j`."
        ],
        [
          "                j += 1",
          "Прибавляем `1`. Меняется `j`."
        ],
        [
          "                break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "            if j == 0:",
          "Выполняем следующий блок, если `j` равно `0`."
        ],
        [
          "                break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "            j = pi[j - 1]",
          "Переходим к следующей меньшей границе уже совпавшей части. Символ текста или шаблона, который сейчас проверяем, остаётся прежним."
        ],
        [
          "        if j == len(pattern):",
          "Набрали полную длину шаблона. Текущий символ текста завершает совпадение."
        ],
        [
          "            occurrences.append(i - j + 1)",
          "i указывает на последний символ совпадения. Вычитаем длину и возвращаем один шаг, чтобы получить индекс начала."
        ],
        [
          "            j = pi[j - 1]",
          "Переходим к следующей меньшей границе уже совпавшей части. Символ текста или шаблона, который сейчас проверяем, остаётся прежним."
        ],
        [
          "    return occurrences, comparisons",
          "Завершаем функцию и отдаём кортеж (`occurrences` (индексы найденных вхождений), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def rabin_karp_search(text: str, pattern: str,",
          "Рабин–Карп проходит все окна, но сравнивает символы только там, где совпали хеши. Посимвольная проверка отсекает коллизии."
        ],
        [
          "                      base: int = 256, mod: int = 1_000_000_007) -> tuple[list[int], int]:",
          "Продолжение выражения со строки 103. Рабин–Карп проходит все окна, но сравнивает символы только там, где совпали хеши. Посимвольная проверка отсекает коллизии."
        ],
        [
          "    \"\"\"Поиск Рабина–Карпа с полиномиальным хешем по модулю mod.",
          "Часть описания: Поиск Рабина–Карпа с полиномиальным хешем по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Хеш окна пересчитывается за O(1) при сдвиге на один символ.",
          "Часть описания: Поиск Рабина–Карпа с полиномиальным хешем по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    При совпадении хешей ОБЯЗАТЕЛЬНА посимвольная проверка окна:",
          "Часть описания: Поиск Рабина–Карпа с полиномиальным хешем по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    равенство хешей не гарантирует равенства строк (коллизии).",
          "Часть описания: Поиск Рабина–Карпа с полиномиальным хешем по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    Ожидаемая сложность: O(n+m) в благоприятном случае, O(n*m) в худшем.",
          "Часть описания: Поиск Рабина–Карпа с полиномиальным хешем по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Поиск Рабина–Карпа с полиномиальным хешем по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    n, m = len(text), len(pattern)",
          "Записываем кортеж (число элементов в `text` (строка поиска), число элементов в `pattern` (искомый шаблон)) в кортеж (`n`, `m` (длина шаблона либо число гиперплоскостей))."
        ],
        [
          "    if not m or m > n:",
          "Выполняем следующий блок, если (проверка отсутствия или ложности `m` (длина шаблона либо число гиперплоскостей)) или (`m` (длина шаблона либо число гиперплоскостей) больше `n`)."
        ],
        [
          "        return [], 0",
          "Завершаем функцию и отдаём кортеж (пустой список, `0`)."
        ],
        [
          "    target = window = 0",
          "Записываем `0` в `target` (хеш искомого шаблона), `window` (хеш текущего окна)."
        ],
        [
          "    high = pow(base, m - 1, mod)",
          "Вычисляем вес первого символа окна: основание в степени m−1 по модулю. Он понадобится для исключения уходящего символа."
        ],
        [
          "    for i in range(m):",
          "Перебираем последовательность целых с исключённой правой границей `m` (длина шаблона либо число гиперплоскостей). Текущий элемент получает имя `i`."
        ],
        [
          "        target = (target * base + ord(pattern[i])) % mod",
          "Записываем (((`target` (хеш искомого шаблона) × `base` (база векторов либо основание хеша)) + код символа элемент `pattern` (искомый шаблон) по индексу `i`) по модулю `mod` (модуль, ограничивающий остаток)) в `target` (хеш искомого шаблона)."
        ],
        [
          "        window = (window * base + ord(text[i])) % mod",
          "Записываем (((`window` (хеш текущего окна) × `base` (база векторов либо основание хеша)) + код символа элемент `text` (строка поиска) по индексу `i`) по модулю `mod` (модуль, ограничивающий остаток)) в `window` (хеш текущего окна)."
        ],
        [
          "    occurrences, comparisons = [], 0",
          "Готовим пустой список ответов и нулевой счётчик фактически выполненных сравнений символов."
        ],
        [
          "    for i in range(n - m + 1):",
          "Перебираем последовательность целых с исключённой правой границей ((`n` − `m` (длина шаблона либо число гиперплоскостей)) + `1`). Текущий элемент получает имя `i`."
        ],
        [
          "        if window == target:",
          "Одинаковые хеши дают кандидата. Ниже идёт точная проверка, поскольку разные строки способны иметь одинаковый хеш."
        ],
        [
          "            for j in range(m):",
          "Перебираем последовательность целых с исключённой правой границей `m` (длина шаблона либо число гиперплоскостей). Текущий элемент получает имя `j`."
        ],
        [
          "                comparisons += 1",
          "Прибавляем `1`. Меняется `comparisons` (счётчик сравнений символов)."
        ],
        [
          "                if text[i + j] != pattern[j]:",
          "Выполняем следующий блок, если элемент `text` (строка поиска) по индексу (`i` + `j`) отличается от элемент `pattern` (искомый шаблон) по индексу `j`."
        ],
        [
          "                    break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "            else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "                occurrences.append(i)",
          "Выполняем добавление в конец у `occurrences` (индексы найденных вхождений) с аргументами `i`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        if i < n - m:",
          "Выполняем следующий блок, если `i` меньше (`n` − `m` (длина шаблона либо число гиперплоскостей))."
        ],
        [
          "            window = ((window - ord(text[i]) * high) * base + ord(text[i + m])) % mod",
          "Из хеша удаляем старший символ text[i], сдвигаем оставшиеся цифры умножением на base и дописываем text[i+m]. Остаток сохраняет значение в диапазоне модуля."
        ],
        [
          "    return occurrences, comparisons",
          "Завершаем функцию и отдаём кортеж (`occurrences` (индексы найденных вхождений), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def bad_char_table(pattern: str) -> dict[str, int]:",
          "Создаём таблицу правейших позиций символов шаблона. По ней поиск рассчитывает сдвиг плохого символа."
        ],
        [
          "    \"\"\"Таблица плохого символа: для каждого символа шаблона — индекс его",
          "Часть описания: Таблица плохого символа: для каждого символа шаблона — индекс его Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    последнего вхождения в pattern. Используется Бойером–Муром для сдвига.",
          "Часть описания: Таблица плохого символа: для каждого символа шаблона — индекс его Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Таблица плохого символа: для каждого символа шаблона — индекс его Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    return {char: i for i, char in enumerate(pattern)}",
          "Перебираем позиции слева направо. Повторный символ перезаписывает старый индекс, так остаётся самая правая позиция."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def good_suffix_table(pattern):",
          "Вычисляем безопасные сдвиги по уже совпавшим хвостам шаблона. Первый проход ищет внутренние совпадения, второй заполняет пропуски сдвигами по границам."
        ],
        [
          "    m = len(pattern)",
          "Записываем число элементов в `pattern` (искомый шаблон) в `m` (длина шаблона либо число гиперплоскостей)."
        ],
        [
          "    shifts = [0] * (m + 1)",
          "Записываем (список (`0`) × (`m` (длина шаблона либо число гиперплоскостей) + `1`)) в `shifts` (безопасные сдвиги шаблона)."
        ],
        [
          "    borders = [0] * (m + 1)",
          "Записываем (список (`0`) × (`m` (длина шаблона либо число гиперплоскостей) + `1`)) в `borders` (ссылки на границы суффиксов)."
        ],
        [
          "    i, j, comparisons = m, m + 1, 0",
          "Записываем кортеж (`m` (длина шаблона либо число гиперплоскостей), (`m` (длина шаблона либо число гиперплоскостей) + `1`), `0`) в кортеж (`i`, `j`, `comparisons` (счётчик сравнений символов))."
        ],
        [
          "    borders[i] = j",
          "Запоминаем индекс начала границы хвоста, начинающегося в i. Для пустого хвоста сначала используется сторожевое m+1."
        ],
        [
          "    while i > 0:",
          "Повторяем блок, пока `i` больше `0`."
        ],
        [
          "        while j <= m:",
          "Повторяем блок, пока `j` не больше `m` (длина шаблона либо число гиперплоскостей)."
        ],
        [
          "            comparisons += 1",
          "Прибавляем `1`. Меняется `comparisons` (счётчик сравнений символов)."
        ],
        [
          "            if pattern[i - 1] == pattern[j - 1]:",
          "Выполняем следующий блок, если элемент `pattern` (искомый шаблон) по индексу (`i` − `1`) равно элемент `pattern` (искомый шаблон) по индексу (`j` − `1`)."
        ],
        [
          "                break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "            if shifts[j] == 0:",
          "Выполняем следующий блок, если элемент `shifts` (безопасные сдвиги шаблона) по индексу `j` равно `0`."
        ],
        [
          "                shifts[j] = j - i",
          "Первый найденный подходящий сдвиг выравнивает равные хвосты, расположенные в i и j. Разница — сколько позиций нужно пройти вправо."
        ],
        [
          "            j = borders[j]",
          "Текущая граница не подошла. Переходим к следующей известной границе, которая короче."
        ],
        [
          "        i -= 1",
          "Вычитаем `1`. Меняется `i`."
        ],
        [
          "        j -= 1",
          "Вычитаем `1`. Меняется `j`."
        ],
        [
          "        borders[i] = j",
          "Запоминаем индекс начала границы хвоста, начинающегося в i. Для пустого хвоста сначала используется сторожевое m+1."
        ],
        [
          "    j = borders[0]",
          "Переходим к самой длинной собственной границе всего шаблона: ею заполняются позиции, для которых не нашли сильный сдвиг."
        ],
        [
          "    for i in range(m + 1):",
          "Перебираем последовательность целых с исключённой правой границей (`m` (длина шаблона либо число гиперплоскостей) + `1`). Текущий элемент получает имя `i`."
        ],
        [
          "        if shifts[i] == 0:",
          "Выполняем следующий блок, если элемент `shifts` (безопасные сдвиги шаблона) по индексу `i` равно `0`."
        ],
        [
          "            shifts[i] = j",
          "Записываем `j` в элемент `shifts` (безопасные сдвиги шаблона) по индексу `i`."
        ],
        [
          "        if i == j:",
          "Выполняем следующий блок, если `i` равно `j`."
        ],
        [
          "            j = borders[j]",
          "Текущая граница не подошла. Переходим к следующей известной границе, которая короче."
        ],
        [
          "    return shifts, comparisons",
          "Завершаем функцию и отдаём кортеж (`shifts` (безопасные сдвиги шаблона), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def boyer_moore_search(text: str, pattern: str) -> tuple[list[int], int]:",
          "Проверяем окно справа налево. При промахе выбираем больший из двух безопасных сдвигов, при совпадении сохраняем возможность перекрытия."
        ],
        [
          "    \"\"\"Поиск Бойера–Мура: сравнение с конца шаблона, сдвиг по эвристике",
          "Часть описания: Поиск Бойера–Мура: сравнение с конца шаблона, сдвиг по эвристике Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    плохого символа (сдвиг всегда не меньше 1).",
          "Часть описания: Поиск Бойера–Мура: сравнение с конца шаблона, сдвиг по эвристике Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Эвристика хорошего суффикса — дополнительное требование уровня «10»",
          "Часть описания: Поиск Бойера–Мура: сравнение с конца шаблона, сдвиг по эвристике Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    рубрики; добавьте её отдельной таблицей и берите максимум сдвигов.",
          "Часть описания: Поиск Бойера–Мура: сравнение с конца шаблона, сдвиг по эвристике Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    Ожидаемая сложность: O(n+m) в благоприятном случае, O(n*m) в худшем.",
          "Часть описания: Поиск Бойера–Мура: сравнение с конца шаблона, сдвиг по эвристике Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Поиск Бойера–Мура: сравнение с конца шаблона, сдвиг по эвристике Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    n, m = len(text), len(pattern)",
          "Записываем кортеж (число элементов в `text` (строка поиска), число элементов в `pattern` (искомый шаблон)) в кортеж (`n`, `m` (длина шаблона либо число гиперплоскостей))."
        ],
        [
          "    if not m or m > n:",
          "Выполняем следующий блок, если (проверка отсутствия или ложности `m` (длина шаблона либо число гиперплоскостей)) или (`m` (длина шаблона либо число гиперплоскостей) больше `n`)."
        ],
        [
          "        return [], 0",
          "Завершаем функцию и отдаём кортеж (пустой список, `0`)."
        ],
        [
          "    bad = bad_char_table(pattern)",
          "Записываем вызов `bad_char_table` с аргументами `pattern` (искомый шаблон) в `bad`."
        ],
        [
          "    suffix, comparisons = good_suffix_table(pattern)",
          "Записываем вызов `good_suffix_table` с аргументами `pattern` (искомый шаблон) в кортеж (`suffix` (таблица хорошего суффикса), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "    occurrences, start = [], 0",
          "Записываем кортеж (пустой список, `0`) в кортеж (`occurrences` (индексы найденных вхождений), `start` (начало текущего окна))."
        ],
        [
          "    while start <= n - m:",
          "Повторяем блок, пока `start` (начало текущего окна) не больше (`n` − `m` (длина шаблона либо число гиперплоскостей))."
        ],
        [
          "        j = m - 1",
          "Записываем (`m` (длина шаблона либо число гиперплоскостей) − `1`) в `j`."
        ],
        [
          "        while j >= 0:",
          "Повторяем блок, пока `j` не меньше `0`."
        ],
        [
          "            comparisons += 1",
          "Прибавляем `1`. Меняется `comparisons` (счётчик сравнений символов)."
        ],
        [
          "            if pattern[j] != text[start + j]:",
          "Выполняем следующий блок, если элемент `pattern` (искомый шаблон) по индексу `j` отличается от элемент `text` (строка поиска) по индексу (`start` (начало текущего окна) + `j`)."
        ],
        [
          "                break",
          "Выходим из ближайшего цикла; к следующей итерации не переходим."
        ],
        [
          "            j -= 1",
          "Вычитаем `1`. Меняется `j`."
        ],
        [
          "        if j < 0:",
          "Выполняем следующий блок, если `j` меньше `0`."
        ],
        [
          "            occurrences.append(start)",
          "Выполняем добавление в конец у `occurrences` (индексы найденных вхождений) с аргументами `start` (начало текущего окна); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            start += suffix[0]",
          "Сдвиг после полного совпадения выравнивает собственную границу шаблона и сохраняет потенциальное перекрытие."
        ],
        [
          "        else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "            start += max(1, j - bad.get(text[start + j], -1), suffix[j + 1])",
          "Берём больший из двух безопасных сдвигов. Плохой символ вычисляется по последней позиции, хороший суффикс — по части после j; минимум 1 гарантирует движение."
        ],
        [
          "    return occurrences, comparisons",
          "Завершаем функцию и отдаём кортеж (`occurrences` (индексы найденных вхождений), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 2. Репрезентативные тесты и инварианты (шаги 1–3 методики верификации)",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def reference_occurrences(text: str, pattern: str) -> list[int]:",
          "Стандартный str.find служит эталоном. После результата начинаем новый поиск на один индекс правее начала, чтобы учесть перекрытия."
        ],
        [
          "    \"\"\"Эталон из стандартной библиотеки: все вхождения через str.find",
          "Часть описания: Эталон из стандартной библиотеки: все вхождения через str.find Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    с шагом 1 (перекрывающиеся вхождения учитываются).\"\"\"",
          "Часть описания: Эталон из стандартной библиотеки: все вхождения через str.find Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    if not pattern:",
          "Выполняем следующий блок, если проверка отсутствия или ложности `pattern` (искомый шаблон)."
        ],
        [
          "        return []",
          "Завершаем функцию и отдаём пустой список."
        ],
        [
          "    result = []",
          "Записываем пустой список в `result` (накапливаемый ответ)."
        ],
        [
          "    pos = text.find(pattern)",
          "Записываем поиск подстроки у `text` (строка поиска) с аргументами `pattern` (искомый шаблон) в `pos` (позиция совпадения)."
        ],
        [
          "    while pos != -1:",
          "Повторяем блок, пока `pos` (позиция совпадения) отличается от отрицание `1`."
        ],
        [
          "        result.append(pos)",
          "Выполняем добавление в конец у `result` (накапливаемый ответ) с аргументами `pos` (позиция совпадения); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        pos = text.find(pattern, pos + 1)",
          "Ищем следующее начало на одну позицию правее предыдущего. Это эталонная проверка, которая тоже учитывает перекрытия."
        ],
        [
          "    return result",
          "Завершаем функцию и отдаём `result` (накапливаемый ответ)."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def self_check() -> None:",
          "Репрезентативные и граничные проверки перед экспериментом. assert останавливает прогон, если код разошёлся с ожидаемым результатом."
        ],
        [
          "    \"\"\"Граничные и типовые случаи + сверка всех алгоритмов с эталоном.\"\"\"",
          "Часть описания: Граничные и типовые случаи + сверка всех алгоритмов с эталоном. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    # эталон сам по себе должен вести себя ожидаемо",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "    assert reference_occurrences(\"aaaa\", \"aa\") == [0, 1, 2]",
          "Проверяем, что вызов `reference_occurrences` с аргументами `'aaaa'`, `'aa'` равно список (`0`, `1`, `2`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    assert reference_occurrences(\"abc\", \"abcd\") == []",
          "Проверяем, что вызов `reference_occurrences` с аргументами `'abc'`, `'abcd'` равно пустой список. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "",
          ""
        ],
        [
          "    # префикс-функция: классические примеры (проверьте вручную на бумаге)",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "    assert prefix_function(\"abcabcd\") == [0, 0, 0, 1, 2, 3, 0]",
          "Проверяем, что вызов `prefix_function` с аргументами `'abcabcd'` равно список (`0`, `0`, `0`, `1`, `2`, `3`, `0`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    assert prefix_function(\"aabaaab\") == [0, 1, 0, 1, 2, 2, 3]",
          "Проверяем, что вызов `prefix_function` с аргументами `'aabaaab'` равно список (`0`, `1`, `0`, `1`, `2`, `2`, `3`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "",
          ""
        ],
        [
          "    algorithms = [naive_search, kmp_search, rabin_karp_search, boyer_moore_search]",
          "Записываем список (`naive_search`, `kmp_search`, `rabin_karp_search`, `boyer_moore_search`) в `algorithms`."
        ],
        [
          "    for search in algorithms:",
          "Перебираем `algorithms`. Текущий элемент получает имя `search`."
        ],
        [
          "        name = search.__name__",
          "Записываем поле `__name__` у `search` в `name`."
        ],
        [
          "        occ, _ = search(\"aaaa\", \"aa\")",
          "Записываем вызов `search` с аргументами `'aaaa'`, `'aa'` в кортеж (`occ`, `_`)."
        ],
        [
          "        assert occ == [0, 1, 2], f\"{name}: перекрывающиеся вхождения теряются\"",
          "Проверяем, что `occ` равно список (`0`, `1`, `2`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "        occ, _ = search(\"abc\", \"abc\")",
          "Записываем вызов `search` с аргументами `'abc'`, `'abc'` в кортеж (`occ`, `_`)."
        ],
        [
          "        assert occ == [0], f\"{name}: шаблон, равный тексту\"",
          "Проверяем, что `occ` равно список (`0`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "        occ, _ = search(\"abc\", \"abcd\")",
          "Записываем вызов `search` с аргументами `'abc'`, `'abcd'` в кортеж (`occ`, `_`)."
        ],
        [
          "        assert occ == [], f\"{name}: шаблон длиннее текста\"",
          "Проверяем, что `occ` равно пустой список. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "        occ, _ = search(\"\", \"a\")",
          "Записываем вызов `search` с аргументами `''`, `'a'` в кортеж (`occ`, `_`)."
        ],
        [
          "        assert occ == [], f\"{name}: пустой текст\"",
          "Проверяем, что `occ` равно пустой список. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "        occ, _ = search(\"abc\", \"\")",
          "Записываем вызов `search` с аргументами `'abc'`, `''` в кортеж (`occ`, `_`)."
        ],
        [
          "        assert occ == [], f\"{name}: пустой шаблон (инвариант заготовки)\"",
          "Проверяем, что `occ` равно пустой список. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "",
          ""
        ],
        [
          "    # сверка с эталоном на случайных строках над малым алфавитом:",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "    # короткий алфавит провоцирует и перекрытия, и коллизии хешей",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "    rng = random.Random(0)",
          "Записываем вызов `random.Random` с аргументами `0` в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    for _ in range(300):",
          "Перебираем последовательность целых с исключённой правой границей `300`. Текущий элемент получает имя `_`."
        ],
        [
          "        text = \"\".join(rng.choice(\"ab\") for _ in range(rng.randint(1, 60)))",
          "Записываем склейку у `''` с аргументами выражение, которое вычисляет вызов `rng.choice` с аргументами `'ab'`: пройти последовательность целых с исключённой правой границей вызов `rng.randint` с аргументами `1`, `60` и взять `_` в `text` (строка поиска)."
        ],
        [
          "        pattern = \"\".join(rng.choice(\"ab\") for _ in range(rng.randint(1, 5)))",
          "Записываем склейку у `''` с аргументами выражение, которое вычисляет вызов `rng.choice` с аргументами `'ab'`: пройти последовательность целых с исключённой правой границей вызов `rng.randint` с аргументами `1`, `5` и взять `_` в `pattern` (искомый шаблон)."
        ],
        [
          "        expected = reference_occurrences(text, pattern)",
          "Записываем вызов `reference_occurrences` с аргументами `text` (строка поиска), `pattern` (искомый шаблон) в `expected` (эталонный результат)."
        ],
        [
          "        for search in algorithms:",
          "Перебираем `algorithms`. Текущий элемент получает имя `search`."
        ],
        [
          "            occ, comparisons = search(text, pattern)",
          "Записываем вызов `search` с аргументами `text` (строка поиска), `pattern` (искомый шаблон) в кортеж (`occ`, `comparisons` (счётчик сравнений символов))."
        ],
        [
          "            assert occ == expected, (",
          "Проверяем, что `occ` равно `expected` (эталонный результат). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "                f\"{search.__name__}: text={text!r}, pattern={pattern!r}, \"",
          "Продолжение выражения со строки 247. Проверяем, что `occ` равно `expected` (эталонный результат). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "                f\"получено {occ}, ожидалось {expected}\"",
          "Продолжение выражения со строки 247. Проверяем, что `occ` равно `expected` (эталонный результат). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "            )",
          "Продолжение выражения со строки 247. Проверяем, что `occ` равно `expected` (эталонный результат). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "            assert comparisons >= 0",
          "Проверяем, что `comparisons` (счётчик сравнений символов) не меньше `0`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    print(\"self_check: OK\")",
          "Выполняем вывод на экран `'self_check: OK'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 3. Данные по варианту и бенчмарк (методика — docs/reproducibility.md;",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "#    полные наборы по варианту генерирует scripts/generate_data.py)",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "TEXT_SIZE = 100_000",
          "Записываем `100000` в `TEXT_SIZE`."
        ],
        [
          "PATTERN_LENGTHS = [4, 16, 64]",
          "Записываем список (`4`, `16`, `64`) в `PATTERN_LENGTHS`."
        ],
        [
          "REPEATS = 5",
          "Записываем `5` в `REPEATS`."
        ],
        [
          "",
          ""
        ],
        [
          "# небольшой лексикон для естественно-подобного текста (частоты символов",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# и длины слов ближе к обычному тексту, чем равномерный случайный шум)",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "LEXICON = [",
          "Записываем список (`'data'`, `'search'`, `'pattern'`, `'index'`, `'hash'`, `'log'`, `'event'`, `'system'`, `'error'`, `'server'`, `'signal'`, `'buffer'`, `'stream'`, `'packet'`, `'record'`) в `LEXICON`."
        ],
        [
          "    \"data\", \"search\", \"pattern\", \"index\", \"hash\", \"log\", \"event\", \"system\",",
          "Продолжение выражения со строки 266. Записываем список (`'data'`, `'search'`, `'pattern'`, `'index'`, `'hash'`, `'log'`, `'event'`, `'system'`, `'error'`, `'server'`, `'signal'`, `'buffer'`, `'stream'`, `'packet'`, `'record'`) в `LEXICON`."
        ],
        [
          "    \"error\", \"server\", \"signal\", \"buffer\", \"stream\", \"packet\", \"record\",",
          "Продолжение выражения со строки 266. Записываем список (`'data'`, `'search'`, `'pattern'`, `'index'`, `'hash'`, `'log'`, `'event'`, `'system'`, `'error'`, `'server'`, `'signal'`, `'buffer'`, `'stream'`, `'packet'`, `'record'`) в `LEXICON`."
        ],
        [
          "]",
          "Продолжение выражения со строки 266. Записываем список (`'data'`, `'search'`, `'pattern'`, `'index'`, `'hash'`, `'log'`, `'event'`, `'system'`, `'error'`, `'server'`, `'signal'`, `'buffer'`, `'stream'`, `'packet'`, `'record'`) в `LEXICON`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def make_small_alphabet_text(rng: random.Random, length: int) -> str:",
          "Начало функции `make_small_alphabet_text`. Вход: `rng` (генератор воспроизводимых случайных данных), `length`."
        ],
        [
          "    \"\"\"Текст над малым алфавитом {a, b} — худший режим для наивного поиска.\"\"\"",
          "Часть описания: Текст над малым алфавитом {a, b} — худший режим для наивного поиска. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    return \"\".join(rng.choice(\"ab\") for _ in range(length))",
          "Завершаем функцию и отдаём склейку у `''` с аргументами выражение, которое вычисляет вызов `rng.choice` с аргументами `'ab'`: пройти последовательность целых с исключённой правой границей `length` и взять `_`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def make_natural_text(rng: random.Random, length: int) -> str:",
          "Начало функции `make_natural_text`. Вход: `rng` (генератор воспроизводимых случайных данных), `length`."
        ],
        [
          "    \"\"\"Естественно-подобный текст: случайные слова лексикона через пробел.\"\"\"",
          "Часть описания: Естественно-подобный текст: случайные слова лексикона через пробел. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    words = []",
          "Записываем пустой список в `words`."
        ],
        [
          "    total = 0",
          "Записываем `0` в `total` (накопленная сумма)."
        ],
        [
          "    while total < length:",
          "Повторяем блок, пока `total` (накопленная сумма) меньше `length`."
        ],
        [
          "        word = rng.choice(LEXICON)",
          "Записываем вызов `rng.choice` с аргументами `LEXICON` в `word`."
        ],
        [
          "        words.append(word)",
          "Выполняем добавление в конец у `words` с аргументами `word`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        total += len(word) + 1",
          "Прибавляем (число элементов в `word` + `1`). Меняется `total` (накопленная сумма)."
        ],
        [
          "    return \" \".join(words)[:length]",
          "Завершаем функцию и отдаём элемент склейку у `' '` с аргументами `words` по индексу срез от начала до `length` (правая граница исключена)."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def plant_pattern(rng: random.Random, text: str, pattern: str, count: int) -> str:",
          "Начало функции `plant_pattern`. Вход: `rng` (генератор воспроизводимых случайных данных), `text` (строка поиска), `pattern` (искомый шаблон), `count` (накопленное количество)."
        ],
        [
          "    \"\"\"Вставить count гарантированных вхождений шаблона в копию текста.\"\"\"",
          "Часть описания: Вставить count гарантированных вхождений шаблона в копию текста. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    chars = list(text)",
          "Записываем новый список из `text` (строка поиска) в `chars`."
        ],
        [
          "    for _ in range(count):",
          "Перебираем последовательность целых с исключённой правой границей `count` (накопленное количество). Текущий элемент получает имя `_`."
        ],
        [
          "        pos = rng.randrange(0, len(chars) - len(pattern) + 1)",
          "Записываем вызов `rng.randrange` с аргументами `0`, ((число элементов в `chars` − число элементов в `pattern` (искомый шаблон)) + `1`) в `pos` (позиция совпадения)."
        ],
        [
          "        chars[pos:pos + len(pattern)] = pattern",
          "Записываем `pattern` (искомый шаблон) в элемент `chars` по индексу срез от `pos` (позиция совпадения) до (`pos` (позиция совпадения) + число элементов в `pattern` (искомый шаблон)) (правая граница исключена)."
        ],
        [
          "    return \"\".join(chars)",
          "Завершаем функцию и отдаём склейку у `''` с аргументами `chars`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def bench(search, text: str, pattern: str) -> float:",
          "Начало функции `bench`. Вход: `search`, `text` (строка поиска), `pattern` (искомый шаблон)."
        ],
        [
          "    \"\"\"Медиана времени выполнения search(text, pattern) по REPEATS запускам.\"\"\"",
          "Часть описания: Медиана времени выполнения search(text, pattern) по REPEATS запускам. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    search(text, pattern)  # прогрев — не учитывается",
          "Выполняем вызов `search` с аргументами `text` (строка поиска), `pattern` (искомый шаблон); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    times = []",
          "Записываем пустой список в `times` (серия результатов замеров)."
        ],
        [
          "    for _ in range(REPEATS):",
          "Перебираем последовательность целых с исключённой правой границей `REPEATS`. Текущий элемент получает имя `_`."
        ],
        [
          "        t0 = time.perf_counter()",
          "Записываем показание точного таймера в `t0`."
        ],
        [
          "        search(text, pattern)",
          "Выполняем вызов `search` с аргументами `text` (строка поиска), `pattern` (искомый шаблон); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        times.append(time.perf_counter() - t0)",
          "Выполняем добавление в конец у `times` (серия результатов замеров) с аргументами (показание точного таймера − `t0`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return statistics.median(times)",
          "Завершаем функцию и отдаём медиану `times` (серия результатов замеров)."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def run_benchmarks(seed: int) -> None:",
          "Готовим воспроизводимые входы, вызываем алгоритмы на сопоставимых данных и сохраняем результаты замеров в CSV."
        ],
        [
          "    rng = random.Random(seed)",
          "Записываем вызов `random.Random` с аргументами `seed` (начальное состояние генератора) в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    texts = {",
          "Записываем карта из 2 пар в `texts`."
        ],
        [
          "        \"малый алфавит (ab)\": make_small_alphabet_text(rng, TEXT_SIZE),",
          "Продолжение выражения со строки 310. Записываем карта из 2 пар в `texts`."
        ],
        [
          "        \"естественно-подобный\": make_natural_text(rng, TEXT_SIZE),",
          "Продолжение выражения со строки 310. Записываем карта из 2 пар в `texts`."
        ],
        [
          "    }",
          "Продолжение выражения со строки 310. Записываем карта из 2 пар в `texts`."
        ],
        [
          "    algorithms = [",
          "Записываем список (кортеж (`'наивный'`, `naive_search`), кортеж (`'КМП'`, `kmp_search`), кортеж (`'Рабин–Карп'`, `rabin_karp_search`), кортеж (`'Бойер–Мур'`, `boyer_moore_search`)) в `algorithms`."
        ],
        [
          "        (\"наивный\", naive_search),",
          "Продолжение выражения со строки 314. Записываем список (кортеж (`'наивный'`, `naive_search`), кортеж (`'КМП'`, `kmp_search`), кортеж (`'Рабин–Карп'`, `rabin_karp_search`), кортеж (`'Бойер–Мур'`, `boyer_moore_search`)) в `algorithms`."
        ],
        [
          "        (\"КМП\", kmp_search),",
          "Продолжение выражения со строки 314. Записываем список (кортеж (`'наивный'`, `naive_search`), кортеж (`'КМП'`, `kmp_search`), кортеж (`'Рабин–Карп'`, `rabin_karp_search`), кортеж (`'Бойер–Мур'`, `boyer_moore_search`)) в `algorithms`."
        ],
        [
          "        (\"Рабин–Карп\", rabin_karp_search),",
          "Продолжение выражения со строки 314. Записываем список (кортеж (`'наивный'`, `naive_search`), кортеж (`'КМП'`, `kmp_search`), кортеж (`'Рабин–Карп'`, `rabin_karp_search`), кортеж (`'Бойер–Мур'`, `boyer_moore_search`)) в `algorithms`."
        ],
        [
          "        (\"Бойер–Мур\", boyer_moore_search),",
          "Продолжение выражения со строки 314. Записываем список (кортеж (`'наивный'`, `naive_search`), кортеж (`'КМП'`, `kmp_search`), кортеж (`'Рабин–Карп'`, `rabin_karp_search`), кортеж (`'Бойер–Мур'`, `boyer_moore_search`)) в `algorithms`."
        ],
        [
          "    ]",
          "Продолжение выражения со строки 314. Записываем список (кортеж (`'наивный'`, `naive_search`), кортеж (`'КМП'`, `kmp_search`), кортеж (`'Рабин–Карп'`, `rabin_karp_search`), кортеж (`'Бойер–Мур'`, `boyer_moore_search`)) в `algorithms`."
        ],
        [
          "    rows = []",
          "Записываем пустой список в `rows` (строки журнала или таблицы)."
        ],
        [
          "    for text_name, text in texts.items():",
          "Перебираем вызов `texts.items`. Текущий элемент получает имя кортеж (`text_name`, `text` (строка поиска))."
        ],
        [
          "        for m in PATTERN_LENGTHS:",
          "Перебираем `PATTERN_LENGTHS`. Текущий элемент получает имя `m` (длина шаблона либо число гиперплоскостей)."
        ],
        [
          "            # шаблон берём из самого текста (вхождение гарантировано)",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "            # и дополнительно вставляем ещё несколько копий",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "            start = rng.randrange(0, len(text) - m + 1)",
          "Записываем вызов `rng.randrange` с аргументами `0`, ((число элементов в `text` (строка поиска) − `m` (длина шаблона либо число гиперплоскостей)) + `1`) в `start` (начало текущего окна)."
        ],
        [
          "            pattern = text[start:start + m]",
          "Записываем элемент `text` (строка поиска) по индексу срез от `start` (начало текущего окна) до (`start` (начало текущего окна) + `m` (длина шаблона либо число гиперплоскостей)) (правая граница исключена) в `pattern` (искомый шаблон)."
        ],
        [
          "            sample = plant_pattern(rng, text, pattern, 5)",
          "Записываем вызов `plant_pattern` с аргументами `rng` (генератор воспроизводимых случайных данных), `text` (строка поиска), `pattern` (искомый шаблон), `5` в `sample`."
        ],
        [
          "            print(f\"\\nТекст: {text_name}, |T| = {len(sample)}, |P| = {m}\")",
          "Выполняем вывод на экран `f'\\nТекст: {text_name}, |T| = {len(sample)}, |P| = {m}'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            for name, search in algorithms:",
          "Перебираем `algorithms`. Текущий элемент получает имя кортеж (`name`, `search`)."
        ],
        [
          "                occurrences, comparisons = search(sample, pattern)",
          "Записываем вызов `search` с аргументами `sample`, `pattern` (искомый шаблон) в кортеж (`occurrences` (индексы найденных вхождений), `comparisons` (счётчик сравнений символов))."
        ],
        [
          "                assert occurrences == reference_occurrences(sample, pattern)",
          "Проверяем, что `occurrences` (индексы найденных вхождений) равно вызов `reference_occurrences` с аргументами `sample`, `pattern` (искомый шаблон). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "                t = bench(search, sample, pattern)",
          "Записываем вызов `bench` с аргументами `search`, `sample`, `pattern` (искомый шаблон) в `t`."
        ],
        [
          "                rows.append([text_name, m, name, len(occurrences), comparisons, t])",
          "Выполняем добавление в конец у `rows` (строки журнала или таблицы) с аргументами список (`text_name`, `m` (длина шаблона либо число гиперплоскостей), `name`, число элементов в `occurrences` (индексы найденных вхождений), `comparisons` (счётчик сравнений символов), `t`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                print(f\"  {name:<12} вхождений = {len(occurrences):>5}  \"",
          "Выполняем вывод на экран `f'  {name:<12} вхождений = {len(occurrences):>5}  сравнений = {comparisons:>10}  t = {t:.6f} c'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                      f\"сравнений = {comparisons:>10}  t = {t:.6f} c\")",
          "Продолжение выражения со строки 334. Выполняем вывод на экран `f'  {name:<12} вхождений = {len(occurrences):>5}  сравнений = {comparisons:>10}  t = {t:.6f} c'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    with Path(__file__).with_name(\"benchmark.csv\").open(\"w\", newline=\"\", encoding=\"utf-8\") as file:",
          "Открываем контекст: открытие файла у вызов `Path(__file__).with_name` с аргументами `'benchmark.csv'` с аргументами `'w'` под именем `file`. При выходе ресурс закрывается."
        ],
        [
          "        writer = csv.writer(file)",
          "Записываем вызов `csv.writer` с аргументами `file` в `writer`."
        ],
        [
          "        writer.writerow([\"text\", \"pattern_length\", \"algorithm\", \"matches\", \"comparisons\", \"seconds\"])",
          "Выполняем запись строки CSV у `writer` с аргументами список (`'text'`, `'pattern_length'`, `'algorithm'`, `'matches'`, `'comparisons'`, `'seconds'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        writer.writerows(rows)",
          "Выполняем вызов `writer.writerows` с аргументами `rows` (строки журнала или таблицы); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def main() -> None:",
          "Начало функции `main`. Вход: без позиционных аргументов."
        ],
        [
          "    ap = argparse.ArgumentParser(description=__doc__)",
          "Записываем вызов `argparse.ArgumentParser` в `ap`."
        ],
        [
          "    ap.add_argument(\"--variant\", type=int, required=True, help=\"номер варианта\")",
          "Выполняем вызов `ap.add_argument` с аргументами `'--variant'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    args = ap.parse_args()",
          "Записываем вызов `ap.parse_args` в `args`."
        ],
        [
          "    seed = 30 + args.variant",
          "Записываем (`30` + поле `variant` у `args`) в `seed` (начальное состояние генератора)."
        ],
        [
          "    random.seed(seed)",
          "Выполняем вызов `random.seed` с аргументами `seed` (начальное состояние генератора); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    self_check()",
          "Выполняем вызов `self_check`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    assert rabin_karp_search(\"abc\", \"z\", mod=1)[0] == []",
          "Проверяем, что элемент вызов `rabin_karp_search` с аргументами `'abc'`, `'z'` по индексу `0` равно пустой список. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    rng = random.Random(seed)",
          "Записываем вызов `random.Random` с аргументами `seed` (начальное состояние генератора) в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    for _ in range(1000):",
          "Перебираем последовательность целых с исключённой правой границей `1000`. Текущий элемент получает имя `_`."
        ],
        [
          "        text = \"\".join(rng.choices(\"abя🙂\", k=rng.randrange(80)))",
          "Записываем склейку у `''` с аргументами вызов `rng.choices` с аргументами `'abя🙂'` в `text` (строка поиска)."
        ],
        [
          "        pattern = \"\".join(rng.choices(\"abя🙂\", k=rng.randrange(12)))",
          "Записываем склейку у `''` с аргументами вызов `rng.choices` с аргументами `'abя🙂'` в `pattern` (искомый шаблон)."
        ],
        [
          "        expected = reference_occurrences(text, pattern)",
          "Записываем вызов `reference_occurrences` с аргументами `text` (строка поиска), `pattern` (искомый шаблон) в `expected` (эталонный результат)."
        ],
        [
          "        for search in (naive_search, kmp_search, rabin_karp_search, boyer_moore_search):",
          "Перебираем кортеж (`naive_search`, `kmp_search`, `rabin_karp_search`, `boyer_moore_search`). Текущий элемент получает имя `search`."
        ],
        [
          "            assert search(text, pattern)[0] == expected",
          "Проверяем, что элемент вызов `search` с аргументами `text` (строка поиска), `pattern` (искомый шаблон) по индексу `0` равно `expected` (эталонный результат). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "        assert rabin_karp_search(text, pattern, mod=2)[0] == expected",
          "Проверяем, что элемент вызов `rabin_karp_search` с аргументами `text` (строка поиска), `pattern` (искомый шаблон) по индексу `0` равно `expected` (эталонный результат). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    print(\"Дополнительные проверки: 1000 наборов, Unicode, принудительные коллизии: OK\")",
          "Выполняем вывод на экран `'Дополнительные проверки: 1000 наборов, Unicode, принудительные коллизии: OK'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    run_benchmarks(seed)",
          "Выполняем вызов `run_benchmarks` с аргументами `seed` (начальное состояние генератора); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "if __name__ == \"__main__\":",
          "Выполняем следующий блок, если `__name__` равно `'__main__'`."
        ],
        [
          "    main()",
          "Выполняем вызов `main`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ]
      ]
    }
  ],
  "siaod/8": [
    {
      "name": "lab08-hash-table-completed.py",
      "path": "lab_08/lab08-hash-table-completed.py",
      "url": "https://github.com/Flameek/second_year/blob/main/lab_08/lab08-hash-table-completed.py",
      "description": "Два хеша, цепочечная таблица, проверка инвариантов и два эксперимента.",
      "rows": [
        [
          "#!/usr/bin/env python3",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# -*- coding: utf-8 -*-",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "\"\"\"ЛР 8. Хеш-таблица с отдельным цепочечным хешированием — заполненная заготовка.",
          "Часть описания: ЛР 8. Хеш-таблица с отдельным цепочечным хешированием — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "Решение КИМ-08; см. README и протокол верификации",
          "Часть описания: ЛР 8. Хеш-таблица с отдельным цепочечным хешированием — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "(docs/ai-verification.md).",
          "Часть описания: ЛР 8. Хеш-таблица с отдельным цепочечным хешированием — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "Запуск: python lab08-hash-table-starter.py --variant N",
          "Часть описания: ЛР 8. Хеш-таблица с отдельным цепочечным хешированием — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "\"\"\"",
          "Часть описания: ЛР 8. Хеш-таблица с отдельным цепочечным хешированием — заполненная заготовка. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "from __future__ import annotations",
          "Подключаем `annotations`."
        ],
        [
          "",
          ""
        ],
        [
          "import argparse",
          "Подключаем разбор аргументов командной строки."
        ],
        [
          "import csv",
          "Подключаем чтение и запись CSV."
        ],
        [
          "from collections import Counter",
          "Подключаем словарь количества повторов."
        ],
        [
          "from pathlib import Path",
          "Подключаем удобную работу с путями к файлам."
        ],
        [
          "import random",
          "Подключаем генерацию псевдослучайных входов."
        ],
        [
          "import statistics",
          "Подключаем статистические сводки замеров."
        ],
        [
          "import string",
          "Подключаем `string`."
        ],
        [
          "import time",
          "Подключаем измерение времени."
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 1. Хеш-функции для строковых ключей",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "P = 31  # основание полинома (простое число, близкое к размеру алфавита)",
          "Записываем `31` в `P`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def poly_hash(key: str, mod: int) -> int:",
          "Переводим строку в индекс полиномом по схеме Горнера. На каждый символ приходится одно умножение, сложение и остаток."
        ],
        [
          "    \"\"\"Полиномиальный хеш строки по модулю mod.",
          "Часть описания: Полиномиальный хеш строки по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    h(s) = (s[0]·P^(k-1) + s[1]·P^(k-2) + … + s[k-1]) mod mod,",
          "Часть описания: Полиномиальный хеш строки по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    где s[i] — код символа (ord). Ожидаемое свойство: равномерное",
          "Часть описания: Полиномиальный хеш строки по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    распределение ключей по бакетам (обосновать в отчёте).",
          "Часть описания: Полиномиальный хеш строки по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Полиномиальный хеш строки по модулю mod. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    result = 0",
          "Записываем `0` в `result` (накапливаемый ответ)."
        ],
        [
          "    for char in key:",
          "Перебираем `key` (ключ). Текущий элемент получает имя `char`."
        ],
        [
          "        result = (result * P + ord(char)) % mod",
          "Сдвигаем уже собранный полином на один разряд, прибавляем код текущего символа и берём остаток. Так получаем индекс, меньший mod."
        ],
        [
          "    return result",
          "Завершаем функцию и отдаём `result` (накапливаемый ответ)."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def bad_hash(key: str, mod: int) -> int:",
          "Берём только первый символ. Плохое распределение используется как контрольный контрпример."
        ],
        [
          "    \"\"\"Заведомо плохая хеш-функция: только первый символ ключа.",
          "Часть описания: Заведомо плохая хеш-функция: только первый символ ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Все ключи с общим первым символом попадают в один бакет — используется",
          "Часть описания: Заведомо плохая хеш-функция: только первый символ ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    в эксперименте с гистограммой длин цепочек как контрпример.",
          "Часть описания: Заведомо плохая хеш-функция: только первый символ ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Заведомо плохая хеш-функция: только первый символ ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    return (ord(key[0]) if key else 0) % mod",
          "Для непустой строки учитываем только код первого символа, для пустой берём 0. Ключи с общей первой буквой попадают в одну цепочку."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 2. Хеш-таблица с отдельными цепочками",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "class HashTable:",
          "Таблица массива бакетов. Каждый бакет — отдельный список пар; совпадение индекса не заменяет сравнение ключей внутри цепочки."
        ],
        [
          "    \"\"\"Хеш-таблица: бакеты — списки пар (ключ, значение) (отдельные цепочки).",
          "Часть описания: Хеш-таблица: бакеты — списки пар (ключ, значение) (отдельные цепочки). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Инварианты (проверяются в check_invariants):",
          "Часть описания: Хеш-таблица: бакеты — списки пар (ключ, значение) (отдельные цепочки). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "      1) каждая пара лежит в бакете с индексом hash_fn(ключ, число бакетов);",
          "Часть описания: Хеш-таблица: бакеты — списки пар (ключ, значение) (отдельные цепочки). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "      2) сумма длин всех цепочек равна len(таблицы);",
          "Часть описания: Хеш-таблица: бакеты — списки пар (ключ, значение) (отдельные цепочки). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "      3) ключи внутри таблицы не повторяются.",
          "Часть описания: Хеш-таблица: бакеты — списки пар (ключ, значение) (отдельные цепочки). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Хеш-таблица: бакеты — списки пар (ключ, значение) (отдельные цепочки). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    INITIAL_CAPACITY = 8",
          "Записываем `8` в `INITIAL_CAPACITY`."
        ],
        [
          "",
          ""
        ],
        [
          "    def __init__(self, capacity: int = INITIAL_CAPACITY, hash_fn=poly_hash,",
          "Начало функции `__init__`. Вход: `self`, `capacity` (число бакетов), `hash_fn`, `max_load_factor`."
        ],
        [
          "                 max_load_factor: float = 0.75) -> None:",
          "Продолжение выражения со строки 66. Начало функции `__init__`. Вход: `self`, `capacity` (число бакетов), `hash_fn`, `max_load_factor`."
        ],
        [
          "        if capacity <= 0 or max_load_factor <= 0:",
          "Выполняем следующий блок, если (`capacity` (число бакетов) не больше `0`) или (`max_load_factor` не больше `0`)."
        ],
        [
          "            raise ValueError(\"Invalid capacity/load factor\")",
          "Прерываем обычное выполнение: сигнал об ошибке через вызов `ValueError` с аргументами `'Invalid capacity/load factor'`."
        ],
        [
          "        self._buckets: list[list[tuple[str, object]]] = [[] for _ in range(capacity)]",
          "Создаём список отдельных пустых цепочек. Благодаря генерации каждый бакет получает собственный список, добавление в один не меняет остальные."
        ],
        [
          "        self._size = 0",
          "Записываем `0` в поле `_size` у `self`."
        ],
        [
          "        self._hash_fn = hash_fn",
          "Записываем `hash_fn` в поле `_hash_fn` у `self`."
        ],
        [
          "        # max_load_factor=float(\"inf\") отключает rehash — нужно в эксперименте,",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "        # где коэффициент загрузки задаётся вручную",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "        self._max_load_factor = max_load_factor",
          "Записываем `max_load_factor` в поле `_max_load_factor` у `self`."
        ],
        [
          "",
          ""
        ],
        [
          "    def _bucket_index(self, key: str) -> int:",
          "Вычисляем индекс ключа под текущую ёмкость. После роста тот же ключ может попасть в другой бакет."
        ],
        [
          "        \"\"\"Индекс бакета для ключа при текущем числе бакетов.\"\"\"",
          "Часть описания: Индекс бакета для ключа при текущем числе бакетов. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        return self._hash_fn(key, len(self._buckets))",
          "Завершаем функцию и отдаём вызов `self._hash_fn` с аргументами `key` (ключ), число элементов в поле `_buckets` у `self`."
        ],
        [
          "",
          ""
        ],
        [
          "    @property",
          "Декоратор относится к объявлению ниже; @property позволяет читать метод как атрибут."
        ],
        [
          "    def load_factor(self) -> float:",
          "Делим число пар на число бакетов. Значение может быть больше 1, если отключён автоматический рост."
        ],
        [
          "        \"\"\"Коэффициент загрузки α = размер / число бакетов.\"\"\"",
          "Часть описания: Коэффициент загрузки α = размер / число бакетов. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        return self._size / len(self._buckets)",
          "Завершаем функцию и отдаём (поле `_size` у `self` ÷ число элементов в поле `_buckets` у `self`)."
        ],
        [
          "",
          ""
        ],
        [
          "    def put(self, key: str, value: object) -> None:",
          "Начало функции `put`. Вход: `self`, `key` (ключ), `value` (значение)."
        ],
        [
          "        \"\"\"Вставить пару или обновить значение существующего ключа.",
          "Часть описания: Вставить пару или обновить значение существующего ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "        После вставки нового ключа при load_factor > max_load_factor",
          "Часть описания: Вставить пару или обновить значение существующего ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        вызвать _rehash(). Средняя сложность: O(k+α) амортизированно при хорошем хеше.",
          "Часть описания: Вставить пару или обновить значение существующего ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        \"\"\"",
          "Часть описания: Вставить пару или обновить значение существующего ключа. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        bucket = self._buckets[self._bucket_index(key)]",
          "Вычисляем индекс по текущей ёмкости и берём единственную цепочку, где может лежать ключ."
        ],
        [
          "        for i, (existing, _) in enumerate(bucket):",
          "Перебираем пары «индекс, значение» из `bucket` (цепочка бакета). Текущий элемент получает имя кортеж (`i`, кортеж (`existing`, `_`))."
        ],
        [
          "            if existing == key:",
          "Выполняем следующий блок, если `existing` равно `key` (ключ)."
        ],
        [
          "                bucket[i] = (key, value)",
          "Заменяем пару в той же ячейке цепочки. Размер таблицы остаётся прежним."
        ],
        [
          "                return",
          "Завершаем функцию сразу; следующие строки этого блока не выполняются."
        ],
        [
          "        bucket.append((key, value))",
          "В цепочке не нашли такой ключ. Дописываем новую пару в конец."
        ],
        [
          "        self._size += 1",
          "Прибавляем `1`. Меняется поле `_size` у `self`."
        ],
        [
          "        while self.load_factor > self._max_load_factor:",
          "Пока пар на бакет слишком много, удваиваем ёмкость. Равенство порогу разрешено."
        ],
        [
          "            self._rehash()",
          "Выполняем вызов `self._rehash`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "    def get(self, key: str, default: object = None) -> object:",
          "Начало функции `get`. Вход: `self`, `key` (ключ), `default` (значение при промахе)."
        ],
        [
          "        \"\"\"Вернуть значение по ключу или default, если ключа нет.\"\"\"",
          "Часть описания: Вернуть значение по ключу или default, если ключа нет. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        for existing, value in self._buckets[self._bucket_index(key)]:",
          "Перебираем элемент поле `_buckets` у `self` по индексу вызов `self._bucket_index` с аргументами `key` (ключ). Текущий элемент получает имя кортеж (`existing`, `value` (значение))."
        ],
        [
          "            if existing == key:",
          "Выполняем следующий блок, если `existing` равно `key` (ключ)."
        ],
        [
          "                return value",
          "Завершаем функцию и отдаём `value` (значение)."
        ],
        [
          "        return default",
          "В выбранном бакете ключа нет. Возвращаем именно fallback, переданный вызывающим кодом; по умолчанию это None."
        ],
        [
          "",
          ""
        ],
        [
          "    def delete(self, key: str) -> None:",
          "Начало функции `delete`. Вход: `self`, `key` (ключ)."
        ],
        [
          "        \"\"\"Удалить ключ; если ключа нет — возбудить KeyError.\"\"\"",
          "Часть описания: Удалить ключ; если ключа нет — возбудить KeyError. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        bucket = self._buckets[self._bucket_index(key)]",
          "Вычисляем индекс по текущей ёмкости и берём единственную цепочку, где может лежать ключ."
        ],
        [
          "        for i, (existing, _) in enumerate(bucket):",
          "Перебираем пары «индекс, значение» из `bucket` (цепочка бакета). Текущий элемент получает имя кортеж (`i`, кортеж (`existing`, `_`))."
        ],
        [
          "            if existing == key:",
          "Выполняем следующий блок, если `existing` равно `key` (ключ)."
        ],
        [
          "                del bucket[i]",
          "Убираем найденную пару. Остальные ключи в этой цепочке, даже коллидирующие, остаются."
        ],
        [
          "                self._size -= 1",
          "Вычитаем `1`. Меняется поле `_size` у `self`."
        ],
        [
          "                return",
          "Завершаем функцию сразу; следующие строки этого блока не выполняются."
        ],
        [
          "        raise KeyError(key)",
          "Прерываем обычное выполнение: сигнал об ошибке через вызов `KeyError` с аргументами `key` (ключ)."
        ],
        [
          "",
          ""
        ],
        [
          "    def __len__(self) -> int:",
          "Начало функции `__len__`. Вход: `self`."
        ],
        [
          "        return self._size",
          "Завершаем функцию и отдаём поле `_size` у `self`."
        ],
        [
          "",
          ""
        ],
        [
          "    def _rehash(self) -> None:",
          "Удваиваем число бакетов и ещё раз хешируем старые пары. Размер таблицы не меняется: это перенос существующих записей."
        ],
        [
          "        \"\"\"Удвоить число бакетов и заново распределить все пары.\"\"\"",
          "Часть описания: Удвоить число бакетов и заново распределить все пары. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        old = self._buckets",
          "Записываем поле `_buckets` у `self` в `old` (бакеты до роста)."
        ],
        [
          "        self._buckets = [[] for _ in range(2 * len(old))]",
          "Создаём вдвое больше новых пустых цепочек. Старые пока доступны через old."
        ],
        [
          "        for bucket in old:",
          "Перебираем `old` (бакеты до роста). Текущий элемент получает имя `bucket` (цепочка бакета)."
        ],
        [
          "            for key, value in bucket:",
          "Перебираем `bucket` (цепочка бакета). Текущий элемент получает имя кортеж (`key` (ключ), `value` (значение))."
        ],
        [
          "                self._buckets[self._bucket_index(key)].append((key, value))",
          "Считаем индекс уже по новой ёмкости и переносим старую пару. _size не меняем, потому что новых ключей нет."
        ],
        [
          "",
          ""
        ],
        [
          "    def chain_lengths(self) -> list[int]:",
          "Начало функции `chain_lengths`. Вход: `self`."
        ],
        [
          "        \"\"\"Длины всех цепочек — сырьё для гистограммы.\"\"\"",
          "Часть описания: Длины всех цепочек — сырьё для гистограммы. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        return [len(bucket) for bucket in self._buckets]",
          "Завершаем функцию и отдаём выражение, которое вычисляет число элементов в `bucket` (цепочка бакета): пройти поле `_buckets` у `self` и взять `bucket` (цепочка бакета)."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 3. Верификация: инварианты, граничные случаи, сверка с dict",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def check_invariants(table: HashTable) -> None:",
          "Проверяем три свойства: положение каждой пары, уникальность ключей и совпадение размера с суммой длин цепочек."
        ],
        [
          "    \"\"\"Программная проверка инвариантов таблицы (см. docstring HashTable).\"\"\"",
          "Часть описания: Программная проверка инвариантов таблицы (см. docstring HashTable). Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    n_buckets = len(table._buckets)",
          "Записываем число элементов в поле `_buckets` у `table` в `n_buckets` (число бакетов)."
        ],
        [
          "    seen: set[str] = set()",
          "Записываем множество из в `seen`."
        ],
        [
          "    for i, bucket in enumerate(table._buckets):",
          "Перебираем пары «индекс, значение» из поле `_buckets` у `table`. Текущий элемент получает имя кортеж (`i`, `bucket` (цепочка бакета))."
        ],
        [
          "        for key, _value in bucket:",
          "Перебираем `bucket` (цепочка бакета). Текущий элемент получает имя кортеж (`key` (ключ), `_value`)."
        ],
        [
          "            assert table._hash_fn(key, n_buckets) == i, \\",
          "Для каждой пары независимо пересчитываем ожидаемый индекс. Текущий бакет i обязан совпасть с ним."
        ],
        [
          "                f\"ключ {key!r} лежит не в своём бакете\"",
          "Продолжение выражения со строки 146. Проверяем, что вызов `table._hash_fn` с аргументами `key` (ключ), `n_buckets` (число бакетов) равно `i`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "            assert key not in seen, f\"ключ {key!r} встречается дважды\"",
          "Проверяем уникальность ключа среди уже просмотренных бакетов и записей."
        ],
        [
          "            seen.add(key)",
          "Выполняем добавление в множество у `seen` с аргументами `key` (ключ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    assert sum(table.chain_lengths()) == len(table), \\",
          "Проверяем, что сумму вызов `table.chain_lengths` равно число элементов в `table`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "        \"сумма длин цепочек не равна размеру таблицы\"",
          "Продолжение выражения со строки 150. Проверяем, что сумму вызов `table.chain_lengths` равно число элементов в `table`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def random_keys(rng: random.Random, n: int, length: int = 8) -> list[str]:",
          "Начало функции `random_keys`. Вход: `rng` (генератор воспроизводимых случайных данных), `n`, `length`."
        ],
        [
          "    \"\"\"n различных случайных строковых ключей фиксированной длины.\"\"\"",
          "Часть описания: n различных случайных строковых ключей фиксированной длины. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    keys: set[str] = set()",
          "Записываем множество из в `keys`."
        ],
        [
          "    while len(keys) < n:",
          "Повторяем блок, пока число элементов в `keys` меньше `n`."
        ],
        [
          "        keys.add(\"\".join(rng.choice(string.ascii_lowercase) for _ in range(length)))",
          "Выполняем добавление в множество у `keys` с аргументами склейку у `''` с аргументами выражение, которое вычисляет вызов `rng.choice` с аргументами поле `ascii_lowercase` у `string`: пройти последовательность целых с исключённой правой границей `length` и взять `_`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return sorted(keys)",
          "Завершаем функцию и отдаём отсортированную копию `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def self_check() -> None:",
          "Репрезентативные и граничные проверки перед экспериментом. assert останавливает прогон, если код разошёлся с ожидаемым результатом."
        ],
        [
          "    \"\"\"Граничные и типовые случаи + сверка поведения с эталоном dict.\"\"\"",
          "Часть описания: Граничные и типовые случаи + сверка поведения с эталоном dict. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    t = HashTable()",
          "Записываем вызов `HashTable` в `t`."
        ],
        [
          "    assert len(t) == 0",
          "Проверяем, что число элементов в `t` равно `0`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    assert t.get(\"нет\") is None  # отсутствующий ключ -> default",
          "Проверяем, что чтение ключа у `t` с аргументами `'нет'` это `None` — значения нет. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    t.put(\"a\", 1)",
          "Выполняем запись пары у `t` с аргументами `'a'`, `1`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    t.put(\"a\", 2)  # обновление значения, а не дубликат",
          "Выполняем запись пары у `t` с аргументами `'a'`, `2`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    assert len(t) == 1 and t.get(\"a\") == 2",
          "Проверяем, что (число элементов в `t` равно `1`) и (чтение ключа у `t` с аргументами `'a'` равно `2`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    t.delete(\"a\")",
          "Выполняем вызов `t.delete` с аргументами `'a'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    assert len(t) == 0",
          "Проверяем, что число элементов в `t` равно `0`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    try:",
          "Пробуем выполнить блок; обработчики ниже задают реакцию на ошибки."
        ],
        [
          "        t.delete(\"a\")",
          "Выполняем вызов `t.delete` с аргументами `'a'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        raise AssertionError(\"delete отсутствующего ключа обязан дать KeyError\")",
          "Прерываем обычное выполнение: сигнал об ошибке через вызов `AssertionError` с аргументами `'delete отсутствующего ключа обязан дать KeyError'`."
        ],
        [
          "    except KeyError:",
          "Сюда попадаем только при исключении `KeyError` из блока try."
        ],
        [
          "        pass",
          "Оставляем ветку пустой: в этом случае дополнительно ничего не выполняется."
        ],
        [
          "",
          ""
        ],
        [
          "    # rehash: после массовой вставки α не превышает порога, ключи не теряются",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "    t = HashTable()",
          "Записываем вызов `HashTable` в `t`."
        ],
        [
          "    rng = random.Random(0)",
          "Записываем вызов `random.Random` с аргументами `0` в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    for key in random_keys(rng, 100):",
          "Перебираем вызов `random_keys` с аргументами `rng` (генератор воспроизводимых случайных данных), `100`. Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "        t.put(key, 0)",
          "Выполняем запись пары у `t` с аргументами `key` (ключ), `0`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    assert len(t) == 100 and t.load_factor <= t._max_load_factor",
          "Проверяем, что (число элементов в `t` равно `100`) и (поле `load_factor` у `t` не больше поле `_max_load_factor` у `t`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    check_invariants(t)",
          "Выполняем вызов `check_invariants` с аргументами `t`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "    # сверка с dict на последовательности случайных операций",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "    t, etalon = HashTable(), {}",
          "Записываем кортеж (вызов `HashTable`, пустая карта) в кортеж (`t`, `etalon`)."
        ],
        [
          "    keys = random_keys(rng, 40)",
          "Записываем вызов `random_keys` с аргументами `rng` (генератор воспроизводимых случайных данных), `40` в `keys`."
        ],
        [
          "    for _ in range(2000):",
          "Перебираем последовательность целых с исключённой правой границей `2000`. Текущий элемент получает имя `_`."
        ],
        [
          "        key, op = rng.choice(keys), rng.random()",
          "Записываем кортеж (вызов `rng.choice` с аргументами `keys`, вызов `rng.random`) в кортеж (`key` (ключ), `op`)."
        ],
        [
          "        if op < 0.5:",
          "Выполняем следующий блок, если `op` меньше `0.5`."
        ],
        [
          "            value = rng.randint(0, 999)",
          "Записываем вызов `rng.randint` с аргументами `0`, `999` в `value` (значение)."
        ],
        [
          "            t.put(key, value)",
          "Выполняем запись пары у `t` с аргументами `key` (ключ), `value` (значение); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            etalon[key] = value",
          "Записываем `value` (значение) в элемент `etalon` по индексу `key` (ключ)."
        ],
        [
          "        elif op < 0.8:",
          "Выполняем следующий блок, если `op` меньше `0.8`."
        ],
        [
          "            assert t.get(key, -1) == etalon.get(key, -1)",
          "Проверяем, что чтение ключа у `t` с аргументами `key` (ключ), отрицание `1` равно чтение ключа у `etalon` с аргументами `key` (ключ), отрицание `1`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "        elif key in etalon:",
          "Выполняем следующий блок, если `key` (ключ) входит в `etalon`."
        ],
        [
          "            t.delete(key)",
          "Выполняем вызов `t.delete` с аргументами `key` (ключ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            del etalon[key]",
          "Удаляем элемент `etalon` по индексу `key` (ключ). Индексы после удалённой позиции сдвигаются, если это список."
        ],
        [
          "        assert len(t) == len(etalon)",
          "Проверяем, что число элементов в `t` равно число элементов в `etalon`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    check_invariants(t)",
          "Выполняем вызов `check_invariants` с аргументами `t`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    print(\"self_check: OK\")",
          "Выполняем вывод на экран `'self_check: OK'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 4. Эксперимент: гистограмма длин цепочек для двух хеш-функций",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def chain_length_experiment(seed: int, n_keys: int = 2000, capacity: int = 512) -> None:",
          "Сравниваем качество двух хешей на одном наборе ключей при фиксированной ёмкости."
        ],
        [
          "    \"\"\"Распределение длин цепочек: poly_hash против bad_hash на одном наборе ключей.\"\"\"",
          "Часть описания: Распределение длин цепочек: poly_hash против bad_hash на одном наборе ключей. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    rng = random.Random(seed)",
          "Записываем вызов `random.Random` с аргументами `seed` (начальное состояние генератора) в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    keys = random_keys(rng, n_keys)",
          "Записываем вызов `random_keys` с аргументами `rng` (генератор воспроизводимых случайных данных), `n_keys` в `keys`."
        ],
        [
          "    rows = []",
          "Записываем пустой список в `rows` (строки журнала или таблицы)."
        ],
        [
          "    for name, fn in [(\"poly_hash\", poly_hash), (\"bad_hash\", bad_hash)]:",
          "Перебираем список (кортеж (`'poly_hash'`, `poly_hash`), кортеж (`'bad_hash'`, `bad_hash`)). Текущий элемент получает имя кортеж (`name`, `fn` (функция под проверкой или число пропусков в расчёте метрик))."
        ],
        [
          "        # ёмкость фиксирована (rehash отключён), чтобы гистограммы были сравнимы",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "        table = HashTable(capacity=capacity, hash_fn=fn, max_load_factor=float(\"inf\"))",
          "Записываем вызов `HashTable` в `table`."
        ],
        [
          "        for key in keys:",
          "Перебираем `keys`. Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "            table.put(key, 0)",
          "Выполняем запись пары у `table` с аргументами `key` (ключ), `0`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        check_invariants(table)",
          "Выполняем вызов `check_invariants` с аргументами `table`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        lengths = table.chain_lengths()",
          "Записываем вызов `table.chain_lengths` в `lengths`."
        ],
        [
          "        print(f\"{name}: max цепочка = {max(lengths)}, \"",
          "Выполняем вывод на экран `f'{name}: max цепочка = {max(lengths)}, пустых бакетов = {lengths.count(0)} из {capacity}'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "              f\"пустых бакетов = {lengths.count(0)} из {capacity}\")",
          "Продолжение выражения со строки 222. Выполняем вывод на экран `f'{name}: max цепочка = {max(lengths)}, пустых бакетов = {lengths.count(0)} из {capacity}'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        rows.extend((name, length, count) for length, count in sorted(Counter(lengths).items()))",
          "Выполняем добавление серии в конец у `rows` (строки журнала или таблицы) с аргументами выражение, которое вычисляет кортеж (`name`, `length`, `count` (накопленное количество)): пройти отсортированную копию вызов `Counter(lengths).items` и взять кортеж (`length`, `count` (накопленное количество)); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    with Path(__file__).with_name(\"chains.csv\").open(\"w\", newline=\"\") as file:",
          "Открываем контекст: открытие файла у вызов `Path(__file__).with_name` с аргументами `'chains.csv'` с аргументами `'w'` под именем `file`. При выходе ресурс закрывается."
        ],
        [
          "        writer = csv.writer(file)",
          "Записываем вызов `csv.writer` с аргументами `file` в `writer`."
        ],
        [
          "        writer.writerow([\"hash\", \"chain_length\", \"buckets\"])",
          "Выполняем запись строки CSV у `writer` с аргументами список (`'hash'`, `'chain_length'`, `'buckets'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        writer.writerows(rows)",
          "Выполняем вызов `writer.writerows` с аргументами `rows` (строки журнала или таблицы); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# 5. Бенчмарк: среднее время операций от α (методика — docs/reproducibility.md)",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# ---------------------------------------------------------------------------",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "",
          ""
        ],
        [
          "ALPHAS = [0.1, 0.25, 0.5, 0.75, 1.0, 2.0]",
          "Записываем список (`0.1`, `0.25`, `0.5`, `0.75`, `1.0`, `2.0`) в `ALPHAS`."
        ],
        [
          "CAPACITY = 4096  # фиксированная ёмкость: α регулируется числом ключей",
          "Записываем `4096` в `CAPACITY`."
        ],
        [
          "N_PROBES = 1000  # число операций get в одном замере",
          "Записываем `1000` в `N_PROBES`."
        ],
        [
          "REPEATS = 5",
          "Записываем `5` в `REPEATS`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def bench(fn) -> float:",
          "Начало функции `bench`. Вход: `fn` (функция под проверкой или число пропусков в расчёте метрик)."
        ],
        [
          "    \"\"\"Медиана времени выполнения fn() по REPEATS запускам, с прогревом.\"\"\"",
          "Часть описания: Медиана времени выполнения fn() по REPEATS запускам, с прогревом. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    fn()  # прогрев — не учитывается",
          "Выполняем вызов `fn`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    times = []",
          "Записываем пустой список в `times` (серия результатов замеров)."
        ],
        [
          "    for _ in range(REPEATS):",
          "Перебираем последовательность целых с исключённой правой границей `REPEATS`. Текущий элемент получает имя `_`."
        ],
        [
          "        t0 = time.perf_counter()",
          "Записываем показание точного таймера в `t0`."
        ],
        [
          "        fn()",
          "Выполняем вызов `fn`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        times.append(time.perf_counter() - t0)",
          "Выполняем добавление в конец у `times` (серия результатов замеров) с аргументами (показание точного таймера − `t0`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return statistics.median(times)",
          "Завершаем функцию и отдаём медиану `times` (серия результатов замеров)."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def run_benchmarks(seed: int) -> None:",
          "Готовим воспроизводимые входы, вызываем алгоритмы на сопоставимых данных и сохраняем результаты замеров в CSV."
        ],
        [
          "    \"\"\"Среднее время get при разных α + сравнение со встроенным dict.\"\"\"",
          "Часть описания: Среднее время get при разных α + сравнение со встроенным dict. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    rng = random.Random(seed)",
          "Записываем вызов `random.Random` с аргументами `seed` (начальное состояние генератора) в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    print(\"\\nсреднее время get, мкс/операция:\")",
          "Выполняем вывод на экран `'\\nсреднее время get, мкс/операция:'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    rows = []",
          "Записываем пустой список в `rows` (строки журнала или таблицы)."
        ],
        [
          "    for alpha in ALPHAS:",
          "Перебираем `ALPHAS`. Текущий элемент получает имя `alpha`."
        ],
        [
          "        n = int(CAPACITY * alpha)",
          "Записываем целое из (`CAPACITY` × `alpha`) в `n`."
        ],
        [
          "        keys = random_keys(rng, n)",
          "Записываем вызов `random_keys` с аргументами `rng` (генератор воспроизводимых случайных данных), `n` в `keys`."
        ],
        [
          "        table = HashTable(capacity=CAPACITY, max_load_factor=float(\"inf\"))",
          "Записываем вызов `HashTable` в `table`."
        ],
        [
          "        etalon = {}",
          "Записываем пустая карта в `etalon`."
        ],
        [
          "        for key in keys:",
          "Перебираем `keys`. Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "            table.put(key, 0)",
          "Выполняем запись пары у `table` с аргументами `key` (ключ), `0`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            etalon[key] = 0",
          "Записываем `0` в элемент `etalon` по индексу `key` (ключ)."
        ],
        [
          "        probes = [rng.choice(keys) for _ in range(N_PROBES)]",
          "Записываем выражение, которое вычисляет вызов `rng.choice` с аргументами `keys`: пройти последовательность целых с исключённой правой границей `N_PROBES` и взять `_` в `probes` (ключи тестовых запросов)."
        ],
        [
          "",
          ""
        ],
        [
          "        def probe_table() -> None:",
          "Начало функции `probe_table`. Вход: без позиционных аргументов."
        ],
        [
          "            for key in probes:",
          "Перебираем `probes` (ключи тестовых запросов). Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "                table.get(key)",
          "Выполняем чтение ключа у `table` с аргументами `key` (ключ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "        def probe_dict() -> None:",
          "Начало функции `probe_dict`. Вход: без позиционных аргументов."
        ],
        [
          "            for key in probes:",
          "Перебираем `probes` (ключи тестовых запросов). Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "                etalon.get(key)",
          "Выполняем чтение ключа у `etalon` с аргументами `key` (ключ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "        t_table = bench(probe_table) / N_PROBES * 1e6",
          "Записываем ((вызов `bench` с аргументами `probe_table` ÷ `N_PROBES`) × `1000000.0`) в `t_table`."
        ],
        [
          "        t_dict = bench(probe_dict) / N_PROBES * 1e6",
          "Записываем ((вызов `bench` с аргументами `probe_dict` ÷ `N_PROBES`) × `1000000.0`) в `t_dict`."
        ],
        [
          "        print(f\"  α={alpha:>4}  HashTable={t_table:8.3f}  dict={t_dict:8.3f}\")",
          "Выполняем вывод на экран `f'  α={alpha:>4}  HashTable={t_table:8.3f}  dict={t_dict:8.3f}'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        # Обновления существующих ключей: α остаётся постоянным.",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "        def update_table():",
          "Начало функции `update_table`. Вход: без позиционных аргументов."
        ],
        [
          "            for key in probes:",
          "Перебираем `probes` (ключи тестовых запросов). Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "                table.put(key, 1)",
          "Выполняем запись пары у `table` с аргументами `key` (ключ), `1`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "        def update_dict():",
          "Начало функции `update_dict`. Вход: без позиционных аргументов."
        ],
        [
          "            for key in probes:",
          "Перебираем `probes` (ключи тестовых запросов). Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "                etalon[key] = 1",
          "Записываем `1` в элемент `etalon` по индексу `key` (ключ)."
        ],
        [
          "",
          ""
        ],
        [
          "        # Вставка новых ключей: восстановление исходной таблицы вне таймера.",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "        new_keys = [key + \"!\" for key in probes]",
          "Записываем выражение, которое вычисляет (`key` (ключ) + `'!'`): пройти `probes` (ключи тестовых запросов) и взять `key` (ключ) в `new_keys`."
        ],
        [
          "        new_keys = list(dict.fromkeys(new_keys))",
          "Записываем новый список из вызов `dict.fromkeys` с аргументами `new_keys` в `new_keys`."
        ],
        [
          "        def insertion_time(custom):",
          "Начало функции `insertion_time`. Вход: `custom`."
        ],
        [
          "            times = []",
          "Записываем пустой список в `times` (серия результатов замеров)."
        ],
        [
          "            for repeat in range(REPEATS + 1):",
          "Перебираем последовательность целых с исключённой правой границей (`REPEATS` + `1`). Текущий элемент получает имя `repeat`."
        ],
        [
          "                obj = HashTable(CAPACITY, max_load_factor=float(\"inf\")) if custom else {}",
          "Записываем вызов `HashTable` с аргументами `CAPACITY`, если `custom`; иначе пустая карта в `obj`."
        ],
        [
          "                for key in keys:",
          "Перебираем `keys`. Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "                    if custom:",
          "Выполняем следующий блок, если `custom`."
        ],
        [
          "                        obj.put(key, 0)",
          "Выполняем запись пары у `obj` с аргументами `key` (ключ), `0`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                    else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "                        obj[key] = 0",
          "Записываем `0` в элемент `obj` по индексу `key` (ключ)."
        ],
        [
          "                t0 = time.perf_counter()",
          "Записываем показание точного таймера в `t0`."
        ],
        [
          "                for key in new_keys:",
          "Перебираем `new_keys`. Текущий элемент получает имя `key` (ключ)."
        ],
        [
          "                    if custom:",
          "Выполняем следующий блок, если `custom`."
        ],
        [
          "                        obj.put(key, 1)",
          "Выполняем запись пары у `obj` с аргументами `key` (ключ), `1`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                    else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "                        obj[key] = 1",
          "Записываем `1` в элемент `obj` по индексу `key` (ключ)."
        ],
        [
          "                dt = time.perf_counter() - t0",
          "Записываем (показание точного таймера − `t0`) в `dt`."
        ],
        [
          "                if repeat:",
          "Выполняем следующий блок, если `repeat`."
        ],
        [
          "                    times.append(dt)",
          "Выполняем добавление в конец у `times` (серия результатов замеров) с аргументами `dt`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            return statistics.median(times) / len(new_keys) * 1e6",
          "Завершаем функцию и отдаём ((медиану `times` (серия результатов замеров) ÷ число элементов в `new_keys`) × `1000000.0`)."
        ],
        [
          "",
          ""
        ],
        [
          "        rows.append([n / CAPACITY, t_table, t_dict, bench(update_table)/N_PROBES*1e6,",
          "Выполняем добавление в конец у `rows` (строки журнала или таблицы) с аргументами список ((`n` ÷ `CAPACITY`), `t_table`, `t_dict`, ((вызов `bench` с аргументами `update_table` ÷ `N_PROBES`) × `1000000.0`), ((вызов `bench` с аргументами `update_dict` ÷ `N_PROBES`) × `1000000.0`), вызов `insertion_time` с аргументами `True`, вызов `insertion_time` с аргументами `False`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                     bench(update_dict)/N_PROBES*1e6, insertion_time(True), insertion_time(False)])",
          "Продолжение выражения со строки 310. Выполняем добавление в конец у `rows` (строки журнала или таблицы) с аргументами список ((`n` ÷ `CAPACITY`), `t_table`, `t_dict`, ((вызов `bench` с аргументами `update_table` ÷ `N_PROBES`) × `1000000.0`), ((вызов `bench` с аргументами `update_dict` ÷ `N_PROBES`) × `1000000.0`), вызов `insertion_time` с аргументами `True`, вызов `insertion_time` с аргументами `False`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    with Path(__file__).with_name(\"benchmark.csv\").open(\"w\", newline=\"\") as file:",
          "Открываем контекст: открытие файла у вызов `Path(__file__).with_name` с аргументами `'benchmark.csv'` с аргументами `'w'` под именем `file`. При выходе ресурс закрывается."
        ],
        [
          "        writer = csv.writer(file)",
          "Записываем вызов `csv.writer` с аргументами `file` в `writer`."
        ],
        [
          "        writer.writerow([\"alpha\", \"table_get_us\", \"dict_get_us\", \"table_update_us\", \"dict_update_us\",",
          "Выполняем запись строки CSV у `writer` с аргументами список (`'alpha'`, `'table_get_us'`, `'dict_get_us'`, `'table_update_us'`, `'dict_update_us'`, `'table_insert_us'`, `'dict_insert_us'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                         \"table_insert_us\", \"dict_insert_us\"])",
          "Продолжение выражения со строки 314. Выполняем запись строки CSV у `writer` с аргументами список (`'alpha'`, `'table_get_us'`, `'dict_get_us'`, `'table_update_us'`, `'dict_update_us'`, `'table_insert_us'`, `'dict_insert_us'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        writer.writerows(rows)",
          "Выполняем вызов `writer.writerows` с аргументами `rows` (строки журнала или таблицы); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def main() -> None:",
          "Начало функции `main`. Вход: без позиционных аргументов."
        ],
        [
          "    ap = argparse.ArgumentParser(description=__doc__)",
          "Записываем вызов `argparse.ArgumentParser` в `ap`."
        ],
        [
          "    ap.add_argument(\"--variant\", type=int, required=True, help=\"номер варианта\")",
          "Выполняем вызов `ap.add_argument` с аргументами `'--variant'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    args = ap.parse_args()",
          "Записываем вызов `ap.parse_args` в `args`."
        ],
        [
          "    seed = 30 + args.variant",
          "Записываем (`30` + поле `variant` у `args`) в `seed` (начальное состояние генератора)."
        ],
        [
          "    random.seed(seed)",
          "Выполняем вызов `random.seed` с аргументами `seed` (начальное состояние генератора); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    self_check()",
          "Выполняем вызов `self_check`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    rng = random.Random(seed)",
          "Записываем вызов `random.Random` с аргументами `seed` (начальное состояние генератора) в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    for fn in (poly_hash, bad_hash):",
          "Перебираем кортеж (`poly_hash`, `bad_hash`). Текущий элемент получает имя `fn` (функция под проверкой или число пропусков в расчёте метрик)."
        ],
        [
          "        table, expected = HashTable(hash_fn=fn), {}",
          "Записываем кортеж (вызов `HashTable`, пустая карта) в кортеж (`table`, `expected` (эталонный результат))."
        ],
        [
          "        keys = [\"\", \"ёж\", \"🙂\"] + random_keys(rng, 60)",
          "Записываем (список (`''`, `'ёж'`, `'🙂'`) + вызов `random_keys` с аргументами `rng` (генератор воспроизводимых случайных данных), `60`) в `keys`."
        ],
        [
          "        for _ in range(2000):",
          "Перебираем последовательность целых с исключённой правой границей `2000`. Текущий элемент получает имя `_`."
        ],
        [
          "            key = rng.choice(keys)",
          "Записываем вызов `rng.choice` с аргументами `keys` в `key` (ключ)."
        ],
        [
          "            op = rng.randrange(3)",
          "Записываем вызов `rng.randrange` с аргументами `3` в `op`."
        ],
        [
          "            if op == 0:",
          "Выполняем следующий блок, если `op` равно `0`."
        ],
        [
          "                value = rng.randrange(100)",
          "Записываем вызов `rng.randrange` с аргументами `100` в `value` (значение)."
        ],
        [
          "                table.put(key, value)",
          "Выполняем запись пары у `table` с аргументами `key` (ключ), `value` (значение); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                expected[key] = value",
          "Записываем `value` (значение) в элемент `expected` (эталонный результат) по индексу `key` (ключ)."
        ],
        [
          "            elif op == 1:",
          "Выполняем следующий блок, если `op` равно `1`."
        ],
        [
          "                assert table.get(key, -1) == expected.get(key, -1)",
          "Проверяем, что чтение ключа у `table` с аргументами `key` (ключ), отрицание `1` равно чтение ключа у `expected` (эталонный результат) с аргументами `key` (ключ), отрицание `1`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "            elif key in expected:",
          "Выполняем следующий блок, если `key` (ключ) входит в `expected` (эталонный результат)."
        ],
        [
          "                table.delete(key)",
          "Выполняем вызов `table.delete` с аргументами `key` (ключ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                del expected[key]",
          "Удаляем элемент `expected` (эталонный результат) по индексу `key` (ключ). Индексы после удалённой позиции сдвигаются, если это список."
        ],
        [
          "            else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "                try:",
          "Пробуем выполнить блок; обработчики ниже задают реакцию на ошибки."
        ],
        [
          "                    table.delete(key)",
          "Выполняем вызов `table.delete` с аргументами `key` (ключ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                except KeyError:",
          "Сюда попадаем только при исключении `KeyError` из блока try."
        ],
        [
          "                    pass",
          "Оставляем ветку пустой: в этом случае дополнительно ничего не выполняется."
        ],
        [
          "                else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "                    raise AssertionError(\"Expected KeyError\")",
          "Прерываем обычное выполнение: сигнал об ошибке через вызов `AssertionError` с аргументами `'Expected KeyError'`."
        ],
        [
          "            check_invariants(table)",
          "Выполняем вызов `check_invariants` с аргументами `table`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            assert len(table) == len(expected)",
          "Проверяем, что число элементов в `table` равно число элементов в `expected` (эталонный результат). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "            assert all(table.get(k) == v for k, v in expected.items())",
          "Проверяем, что вызов `all` с аргументами выражение, которое вычисляет чтение ключа у `table` с аргументами `k` равно `v`: пройти вызов `expected.items` и взять кортеж (`k`, `v`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    print(\"Дополнительная сверка: 4000 операций, обе хеш-функции: OK\")",
          "Выполняем вывод на экран `'Дополнительная сверка: 4000 операций, обе хеш-функции: OK'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    chain_length_experiment(seed)",
          "Выполняем вызов `chain_length_experiment` с аргументами `seed` (начальное состояние генератора); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    run_benchmarks(seed)",
          "Выполняем вызов `run_benchmarks` с аргументами `seed` (начальное состояние генератора); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "if __name__ == \"__main__\":",
          "Выполняем следующий блок, если `__name__` равно `'__main__'`."
        ],
        [
          "    main()",
          "Выполняем вызов `main`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ]
      ]
    }
  ],
  "siaod/9": [
    {
      "name": "solution.py",
      "path": "tasks/01/solution.py",
      "url": "https://github.com/Flameek/second_year/blob/main/tasks/01/solution.py",
      "description": "Исправленная сортировка, проверка контрактов и сравнение времени с исходником.",
      "rows": [
        [
          "\"\"\"ДЗ 1: проверка исходного quicksort и исправление.\"\"\"",
          "Часть описания: ДЗ 1: проверка исходного quicksort и исправление. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "from pathlib import Path",
          "Подключаем удобную работу с путями к файлам."
        ],
        [
          "import csv, random, statistics, time, sys",
          "Подключаем чтение и запись CSV, генерацию псевдослучайных входов, статистические сводки замеров, измерение времени, `sys`."
        ],
        [
          "from collections import Counter",
          "Подключаем словарь количества повторов."
        ],
        [
          "import importlib.util",
          "Подключаем загрузку Python-модуля по пути."
        ],
        [
          "HERE = Path(__file__).resolve().parent",
          "Записываем поле `parent` у вызов `Path(__file__).resolve` в `HERE`."
        ],
        [
          "spec = importlib.util.spec_from_file_location('original', HERE.parent/'teacher/dz01-ai-code.py')",
          "Записываем вызов `importlib.util.spec_from_file_location` с аргументами `'original'`, (поле `parent` у `HERE` ÷ `'teacher/dz01-ai-code.py'`) в `spec`."
        ],
        [
          "original = importlib.util.module_from_spec(spec)",
          "Записываем вызов `importlib.util.module_from_spec` с аргументами `spec` в `original`."
        ],
        [
          "spec.loader.exec_module(original)",
          "Выполняем вызов `spec.loader.exec_module` с аргументами `original`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "def quicksort(data):",
          "Сортируем рекурсивным разбиением: выделяем опору и решаем меньшие задачи. Группы и способ выбора опоры определяются строками ниже."
        ],
        [
          "    if len(data) < 2:",
          "Выполняем следующий блок, если число элементов в `data` (вход либо папка данных в зависимости от функции) меньше `2`."
        ],
        [
          "        return list(data)",
          "Завершаем функцию и отдаём новый список из `data` (вход либо папка данных в зависимости от функции)."
        ],
        [
          "    pivot = data[len(data)//2]",
          "Берём элемент, стоящий посередине массива по индексу. Это не вычисление медианы значений."
        ],
        [
          "    less, equal, greater = [], [], []",
          "Записываем кортеж (пустой список, пустой список, пустой список) в кортеж (`less`, `equal`, `greater`)."
        ],
        [
          "    for x in data:",
          "Перебираем `data` (вход либо папка данных в зависимости от функции). Текущий элемент получает имя `x`."
        ],
        [
          "        (less if x < pivot else greater if x > pivot else equal).append(x)",
          "Выбираем одну из трёх групп и добавляем x. При равенстве опоре x обязательно попадает в equal, даже если там уже есть такое же число."
        ],
        [
          "    return quicksort(less) + equal + quicksort(greater)",
          "Рекурсивно сортируем строго меньшие и большие значения. Группу равных добавляем между ними без сортировки: все её ключи одинаковы."
        ],
        [
          "",
          ""
        ],
        [
          "def verify(fn, seed):",
          "На одинаковых типовых и случайных входах проверяем неубывание, кратность, sorted и неизменность исходного списка."
        ],
        [
          "    rng = random.Random(seed)",
          "Записываем вызов `random.Random` с аргументами `seed` (начальное состояние генератора) в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    cases = [[], [1], [2,1], [1,1], [7]*20, list(range(40)), list(range(40,0,-1)), [-4,0,-4,1]]",
          "Записываем список (пустой список, список (`1`), список (`2`, `1`), список (`1`, `1`), (список (`7`) × `20`), новый список из последовательность целых с исключённой правой границей `40`, новый список из последовательность целых с исключённой правой границей `40`, `0`, отрицание `1`, список (отрицание `4`, `0`, отрицание `4`, `1`)) в `cases`."
        ],
        [
          "    cases += [[rng.randint(-30,30) for _ in range(rng.randrange(200))] for _ in range(300)]",
          "Прибавляем выражение, которое вычисляет выражение, которое вычисляет вызов `rng.randint` с аргументами отрицание `30`, `30`: пройти последовательность целых с исключённой правой границей вызов `rng.randrange` с аргументами `200` и взять `_`: пройти последовательность целых с исключённой правой границей `300` и взять `_`. Меняется `cases`."
        ],
        [
          "    failures = []",
          "Записываем пустой список в `failures`."
        ],
        [
          "    for i, xs in enumerate(cases):",
          "Перебираем пары «индекс, значение» из `cases`. Текущий элемент получает имя кортеж (`i`, `xs`)."
        ],
        [
          "        saved = xs[:]",
          "Создаём копию значений перед вызовом. Если функция изменит xs, сможем сравнить новый xs с исходным saved."
        ],
        [
          "        actual = fn(xs)",
          "Записываем вызов `fn` с аргументами `xs` в `actual`."
        ],
        [
          "        if not (all(a<=b for a,b in zip(actual,actual[1:])) and Counter(actual)==Counter(saved)",
          "Выполняем следующий блок, если проверка отсутствия или ложности (вызов `all` с аргументами выражение, которое вычисляет `a` (входной массив или вектор) не больше `b`: пройти пары из соответствующих позиций `actual`, элемент `actual` по индексу срез от `1` до конца (правая граница исключена) и взять кортеж (`a` (входной массив или вектор), `b`)) и (карту кратностей для `actual` равно карту кратностей для `saved` (копия входных данных)) и (`actual` равно отсортированную копию `saved` (копия входных данных)) и (`xs` равно `saved` (копия входных данных))."
        ],
        [
          "                and actual==sorted(saved) and xs==saved):",
          "Продолжение выражения со строки 28. Выполняем следующий блок, если проверка отсутствия или ложности (вызов `all` с аргументами выражение, которое вычисляет `a` (входной массив или вектор) не больше `b`: пройти пары из соответствующих позиций `actual`, элемент `actual` по индексу срез от `1` до конца (правая граница исключена) и взять кортеж (`a` (входной массив или вектор), `b`)) и (карту кратностей для `actual` равно карту кратностей для `saved` (копия входных данных)) и (`actual` равно отсортированную копию `saved` (копия входных данных)) и (`xs` равно `saved` (копия входных данных))."
        ],
        [
          "            failures.append(i)",
          "Выполняем добавление в конец у `failures` с аргументами `i`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return len(cases), failures",
          "Завершаем функцию и отдаём кортеж (число элементов в `cases`, `failures`)."
        ],
        [
          "",
          ""
        ],
        [
          "def bench(fn, xs):",
          "Начало функции `bench`. Вход: `fn` (функция под проверкой или число пропусков в расчёте метрик), `xs`."
        ],
        [
          "    try:",
          "Пробуем выполнить блок; обработчики ниже задают реакцию на ошибки."
        ],
        [
          "        fn(xs)",
          "Выполняем вызов `fn` с аргументами `xs`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        times=[]",
          "Записываем пустой список в `times` (серия результатов замеров)."
        ],
        [
          "        for _ in range(5):",
          "Перебираем последовательность целых с исключённой правой границей `5`. Текущий элемент получает имя `_`."
        ],
        [
          "            t=time.perf_counter(); fn(xs); times.append(time.perf_counter()-t)",
          "Записываем показание точного таймера в `t`. Выполняем вызов `fn` с аргументами `xs`; эта строка не сохраняет отдельный возвращённый результат. Выполняем добавление в конец у `times` (серия результатов замеров) с аргументами (показание точного таймера − `t`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        return statistics.median(times)",
          "Завершаем функцию и отдаём медиану `times` (серия результатов замеров)."
        ],
        [
          "    except RecursionError:",
          "Сюда попадаем только при исключении `RecursionError` из блока try."
        ],
        [
          "        return 'RecursionError'",
          "Завершаем функцию и отдаём `'RecursionError'`."
        ],
        [
          "",
          ""
        ],
        [
          "def main():",
          "Начало функции `main`. Вход: без позиционных аргументов."
        ],
        [
          "    seed=69",
          "Записываем `69` в `seed` (начальное состояние генератора)."
        ],
        [
          "    for name,fn in [('original',original.quicksort),('fixed',quicksort)]:",
          "Перебираем список (кортеж (`'original'`, поле `quicksort` у `original`), кортеж (`'fixed'`, `quicksort`)). Текущий элемент получает имя кортеж (`name`, `fn` (функция под проверкой или число пропусков в расчёте метрик))."
        ],
        [
          "        total,bad=verify(fn,seed)",
          "Записываем вызов `verify` с аргументами `fn` (функция под проверкой или число пропусков в расчёте метрик), `seed` (начальное состояние генератора) в кортеж (`total` (накопленная сумма), `bad`)."
        ],
        [
          "        print(name, 'cases=',total,'failed=',len(bad),'first=',bad[:8])",
          "Выполняем вывод на экран `name`, `'cases='`, `total` (накопленная сумма), `'failed='`, число элементов в `bad`, `'first='`, элемент `bad` по индексу срез от начала до `8` (правая граница исключена); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        if name=='fixed': assert not bad",
          "Выполняем следующий блок, если `name` равно `'fixed'`. Проверяем, что проверка отсутствия или ложности `bad`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    rng=random.Random(seed)",
          "Записываем вызов `random.Random` с аргументами `seed` (начальное состояние генератора) в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    with (HERE/'benchmark.csv').open('w',newline='') as f:",
          "Открываем контекст: открытие файла у (`HERE` ÷ `'benchmark.csv'`) с аргументами `'w'` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        w=csv.writer(f);w.writerow(['n','input','original_s','fixed_s'])",
          "Записываем вызов `csv.writer` с аргументами `f` в `w`. Выполняем запись строки CSV у `w` с аргументами список (`'n'`, `'input'`, `'original_s'`, `'fixed_s'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        for n in (500,1000,2000,4000,8000):",
          "Перебираем кортеж (`500`, `1000`, `2000`, `4000`, `8000`). Текущий элемент получает имя `n`."
        ],
        [
          "            random_data=rng.sample(range(n*3),n)",
          "Записываем вызов `rng.sample` с аргументами последовательность целых с исключённой правой границей (`n` × `3`), `n` в `random_data`."
        ],
        [
          "            for name,xs in [('random',random_data),('sorted',sorted(random_data)),('reversed',sorted(random_data,reverse=True))]:",
          "Перебираем список (кортеж (`'random'`, `random_data`), кортеж (`'sorted'`, отсортированную копию `random_data`), кортеж (`'reversed'`, отсортированную копию `random_data`)). Текущий элемент получает имя кортеж (`name`, `xs`)."
        ],
        [
          "                w.writerow([n,name,bench(original.quicksort,xs),bench(quicksort,xs)])",
          "Выполняем запись строки CSV у `w` с аргументами список (`n`, `name`, вызов `bench` с аргументами поле `quicksort` у `original`, `xs`, вызов `bench` с аргументами `quicksort`, `xs`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "if __name__=='__main__': main()",
          "Выполняем следующий блок, если `__name__` равно `'__main__'`. Выполняем вызов `main`; эта строка не сохраняет отдельный возвращённый результат."
        ]
      ]
    },
    {
      "name": "dz01-ai-code.py",
      "path": "tasks/teacher/dz01-ai-code.py",
      "url": "https://github.com/Flameek/second_year/blob/main/tasks/teacher/dz01-ai-code.py",
      "description": "Исходник для проверки. Здесь намеренно сохранена потеря кратностей при равенстве опоре.",
      "rows": [
        [
          "#!/usr/bin/env python3",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# -*- coding: utf-8 -*-",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# Код получен от ИИ-ассистента. НЕ исправляйте его до завершения верификации (см. КИМ-01).",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "\"\"\"Fast sorting utilities.",
          "Часть описания: Fast sorting utilities. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "Efficient quicksort implementation. Time complexity: O(n log n).",
          "Часть описания: Fast sorting utilities. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "\"\"\"",
          "Часть описания: Fast sorting utilities. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "from __future__ import annotations",
          "Подключаем `annotations`."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "def quicksort(data: list[int]) -> list[int]:",
          "Сортируем рекурсивным разбиением: выделяем опору и решаем меньшие задачи. Группы и способ выбора опоры определяются строками ниже."
        ],
        [
          "    \"\"\"Sort a list of integers using the quicksort algorithm.",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Efficient quicksort implementation based on the classic",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    divide-and-conquer strategy. Time complexity: O(n log n),",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    space complexity: O(log n) for the recursion stack.",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    The input list is not modified; a new sorted list is returned.",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Examples",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    --------",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    >>> quicksort([3, 1, 2])",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    [1, 2, 3]",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    >>> quicksort([])",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    []",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Sort a list of integers using the quicksort algorithm. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    if len(data) <= 1:",
          "Выполняем следующий блок, если число элементов в `data` (вход либо папка данных в зависимости от функции) не больше `1`."
        ],
        [
          "        return list(data)",
          "Завершаем функцию и отдаём новый список из `data` (вход либо папка данных в зависимости от функции)."
        ],
        [
          "    pivot = data[0]",
          "Всегда берём первый элемент. На возрастающем массиве он минимальный, поэтому каждая следующая задача меньше всего на один элемент."
        ],
        [
          "    smaller = [x for x in data if x < pivot]",
          "Забираем строго меньшие значения. Равные опоре экземпляры не проходят условие."
        ],
        [
          "    larger = [x for x in data if x > pivot]",
          "Забираем строго большие значения. Равные опоре экземпляры снова не проходят, поэтому будут потеряны."
        ],
        [
          "    return quicksort(smaller) + [pivot] + quicksort(larger)",
          "Склеиваем две отсортированные части и ровно один pivot. Для [2,2] ответ [2], что нарушает кратность."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "if __name__ == \"__main__\":",
          "Выполняем следующий блок, если `__name__` равно `'__main__'`."
        ],
        [
          "    example = [5, 2, 9, 1, 7]",
          "Записываем список (`5`, `2`, `9`, `1`, `7`) в `example`."
        ],
        [
          "    print(\"Input :\", example)",
          "Выполняем вывод на экран `'Input :'`, `example`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    print(\"Sorted:\", quicksort(example))",
          "Выполняем вывод на экран `'Sorted:'`, вызов `quicksort` с аргументами `example`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ]
      ]
    }
  ],
  "siaod/10": [
    {
      "name": "solution.py",
      "path": "tasks/02/solution.py",
      "url": "https://github.com/Flameek/second_year/blob/main/tasks/02/solution.py",
      "description": "Обход для измерения глубин и эксперимент с двумя порядками вставки.",
      "rows": [
        [
          "\"\"\"ДЗ 2: высота и глубина BST из ЛР 5, итеративные измерения.\"\"\"",
          "Часть описания: ДЗ 2: высота и глубина BST из ЛР 5, итеративные измерения. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "from pathlib import Path",
          "Подключаем удобную работу с путями к файлам."
        ],
        [
          "import sys, random, csv, math, statistics, time",
          "Подключаем `sys`, генерацию псевдослучайных входов, чтение и запись CSV, `math`, статистические сводки замеров, измерение времени."
        ],
        [
          "HERE=Path(__file__).resolve().parent",
          "Записываем поле `parent` у вызов `Path(__file__).resolve` в `HERE`."
        ],
        [
          "sys.path.insert(0,str(HERE.parents[1]/'lab_05'))",
          "Выполняем вызов `sys.path.insert` с аргументами `0`, строку из (элемент поле `parents` у `HERE` по индексу `1` ÷ `'lab_05'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "from bst import BST",
          "Подключаем `BST`."
        ],
        [
          "",
          ""
        ],
        [
          "def metrics(root):",
          "Итеративно вычисляем максимальную и среднюю глубину BST. В стеке храним узел вместе с его глубиной."
        ],
        [
          "    if root is None: return -1,0.,0",
          "Выполняем следующий блок, если `root` (корень дерева) это `None` — значения нет. Завершаем функцию и отдаём кортеж (отрицание `1`, `0.0`, `0`)."
        ],
        [
          "    stack=[(root,0)]; h=total=n=0",
          "Кладём корень вместе с глубиной 0. Начинаем с нулевой максимальной глубины h, суммы глубин total и количества посещений n."
        ],
        [
          "    while stack:",
          "Повторяем блок, пока `stack` (стек отложенной работы)."
        ],
        [
          "        node,d=stack.pop(); h=max(h,d); total+=d; n+=1",
          "Снимаем узел и его глубину. Обновляем максимум, добавляем глубину к сумме и засчитываем ещё один узел."
        ],
        [
          "        if node.left: stack.append((node.left,d+1))",
          "Выполняем следующий блок, если поле `left` у `node` (текущий узел). Выполняем добавление в конец у `stack` (стек отложенной работы) с аргументами кортеж (поле `left` у `node` (текущий узел), (`d` + `1`)); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        if node.right: stack.append((node.right,d+1))",
          "Выполняем следующий блок, если поле `right` у `node` (текущий узел). Выполняем добавление в конец у `stack` (стек отложенной работы) с аргументами кортеж (поле `right` у `node` (текущий узел), (`d` + `1`)); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return h,total/n,n",
          "Возвращаем высоту, среднюю глубину и число посещённых узлов. Пустое дерево обработано до этого, так что знаменатель n положителен."
        ],
        [
          "",
          ""
        ],
        [
          "def inorder(root):",
          "Обходим BST в порядке «лево, корень, право». Для уникальных ключей ожидаем возрастающую последовательность."
        ],
        [
          "    stack=[]; out=[]",
          "Записываем пустой список в `stack` (стек отложенной работы). Записываем пустой список в `out` (строящийся ответ)."
        ],
        [
          "    while root or stack:",
          "Повторяем блок, пока (`root` (корень дерева)) или (`stack` (стек отложенной работы))."
        ],
        [
          "        while root: stack.append(root); root=root.left",
          "Повторяем блок, пока `root` (корень дерева). Выполняем добавление в конец у `stack` (стек отложенной работы) с аргументами `root` (корень дерева); эта строка не сохраняет отдельный возвращённый результат. Записываем поле `left` у `root` (корень дерева) в `root` (корень дерева)."
        ],
        [
          "        root=stack.pop();out.append(root.key);root=root.right",
          "Записываем извлечение с удалением у `stack` (стек отложенной работы) в `root` (корень дерева). Выполняем добавление в конец у `out` (строящийся ответ) с аргументами поле `key` у `root` (корень дерева); эта строка не сохраняет отдельный возвращённый результат. Записываем поле `right` у `root` (корень дерева) в `root` (корень дерева)."
        ],
        [
          "    return out",
          "Завершаем функцию и отдаём `out` (строящийся ответ)."
        ],
        [
          "",
          ""
        ],
        [
          "def build(keys):",
          "Начало функции `build`. Вход: `keys`."
        ],
        [
          "    t=BST()",
          "Записываем вызов `BST` в `t`."
        ],
        [
          "    for x in keys: t.insert(x)",
          "Перебираем `keys`. Текущий элемент получает имя `x`. Выполняем вызов `t.insert` с аргументами `x`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    assert inorder(t.root)==sorted(set(keys))",
          "Проверяем, что вызов `inorder` с аргументами поле `root` у `t` равно отсортированную копию множество из `keys`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    return t",
          "Завершаем функцию и отдаём `t`."
        ],
        [
          "",
          ""
        ],
        [
          "def main():",
          "Начало функции `main`. Вход: без позиционных аргументов."
        ],
        [
          "    assert metrics(None)==(-1,0.,0)",
          "Проверяем, что вызов `metrics` с аргументами `None` — значения нет равно кортеж (отрицание `1`, `0.0`, `0`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    assert metrics(build([5]).root)==(0,0.,1)",
          "Проверяем, что вызов `metrics` с аргументами поле `root` у вызов `build` с аргументами список (`5`) равно кортеж (`0`, `0.0`, `1`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    rng=random.Random(69)",
          "Записываем вызов `random.Random` с аргументами `69` в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    with (HERE/'benchmark.csv').open('w',newline='') as f:",
          "Открываем контекст: открытие файла у (`HERE` ÷ `'benchmark.csv'`) с аргументами `'w'` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        w=csv.writer(f);w.writerow(['n','order','height','mean_depth','log2_n','search_us'])",
          "Записываем вызов `csv.writer` с аргументами `f` в `w`. Выполняем запись строки CSV у `w` с аргументами список (`'n'`, `'order'`, `'height'`, `'mean_depth'`, `'log2_n'`, `'search_us'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        for n in (100,300,1000,3000,10000):",
          "Перебираем кортеж (`100`, `300`, `1000`, `3000`, `10000`). Текущий элемент получает имя `n`."
        ],
        [
          "            keys=list(range(1,n+1))",
          "Записываем новый список из последовательность целых с исключённой правой границей `1`, (`n` + `1`) в `keys`."
        ],
        [
          "            mixed=keys[:];rng.shuffle(mixed)",
          "Записываем элемент `keys` по индексу срез от начала до конца (правая граница исключена) в `mixed`. Выполняем вызов `rng.shuffle` с аргументами `mixed`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            for name,seq in [('random',mixed),('ordered',keys)]:",
          "Перебираем список (кортеж (`'random'`, `mixed`), кортеж (`'ordered'`, `keys`)). Текущий элемент получает имя кортеж (`name`, `seq`)."
        ],
        [
          "                t=build(seq); h,d,count=metrics(t.root)",
          "Записываем вызов `build` с аргументами `seq` в `t`. Записываем вызов `metrics` с аргументами поле `root` у `t` в кортеж (`h` (максимальная глубина), `d`, `count` (накопленное количество))."
        ],
        [
          "                assert count==n",
          "Проверяем, что `count` (накопленное количество) равно `n`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "                if name=='ordered': assert h==n-1 and d==(n-1)/2",
          "Для возрастающего входа ожидаем цепь. Формулы высоты и средней глубины дают независимую проверку метрик."
        ],
        [
          "                probes=[rng.choice(keys) for _ in range(100)]",
          "Записываем выражение, которое вычисляет вызов `rng.choice` с аргументами `keys`: пройти последовательность целых с исключённой правой границей `100` и взять `_` в `probes` (ключи тестовых запросов)."
        ],
        [
          "                def run(): ",
          "Начало функции `run`. Вход: без позиционных аргументов."
        ],
        [
          "                    for x in probes: assert t.search(x)",
          "Перебираем `probes` (ключи тестовых запросов). Текущий элемент получает имя `x`. Проверяем, что вызов `t.search` с аргументами `x`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "                run();times=[]",
          "Выполняем вызов `run`; эта строка не сохраняет отдельный возвращённый результат. Записываем пустой список в `times` (серия результатов замеров)."
        ],
        [
          "                for _ in range(5):",
          "Перебираем последовательность целых с исключённой правой границей `5`. Текущий элемент получает имя `_`."
        ],
        [
          "                    start=time.perf_counter();run();times.append((time.perf_counter()-start)*1e6/len(probes))",
          "Записываем показание точного таймера в `start` (начало текущего окна). Выполняем вызов `run`; эта строка не сохраняет отдельный возвращённый результат. Выполняем добавление в конец у `times` (серия результатов замеров) с аргументами (((показание точного таймера − `start` (начало текущего окна)) × `1000000.0`) ÷ число элементов в `probes` (ключи тестовых запросов)); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                w.writerow([n,name,h,d,math.log2(n),statistics.median(times)])",
          "Выполняем запись строки CSV у `w` с аргументами список (`n`, `name`, `h` (максимальная глубина), `d`, вызов `math.log2` с аргументами `n`, медиану `times` (серия результатов замеров)); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    print('Проверки пустого, единичного, цепочки и in-order: OK')",
          "Выполняем вывод на экран `'Проверки пустого, единичного, цепочки и in-order: OK'`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "if __name__=='__main__': main()",
          "Выполняем следующий блок, если `__name__` равно `'__main__'`. Выполняем вызов `main`; эта строка не сохраняет отдельный возвращённый результат."
        ]
      ]
    },
    {
      "name": "bst.py",
      "path": "lab_05/bst.py",
      "url": "https://github.com/Flameek/second_year/blob/main/lab_05/bst.py",
      "description": "Реализация дерева, которую использует ДЗ 2: узлы, операции, обходы и метрики.",
      "rows": [
        [
          "#!/usr/bin/env python3",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "# -*- coding: utf-8 -*-",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "\"\"\"Бинарное дерево поиска для лабораторной работы 5.\"\"\"",
          "Часть описания: Бинарное дерево поиска для лабораторной работы 5. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "from __future__ import annotations",
          "Подключаем `annotations`."
        ],
        [
          "",
          ""
        ],
        [
          "from collections import deque",
          "Подключаем двустороннюю очередь."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "class Node:",
          "Объявляем класс `Node`: его методы и поля идут внутри блока."
        ],
        [
          "    \"\"\"Узел BST с ключом и ссылками на два поддерева.\"\"\"",
          "Часть описания: Узел BST с ключом и ссылками на два поддерева. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    __slots__ = (\"key\", \"left\", \"right\")",
          "Записываем кортеж (`'key'`, `'left'`, `'right'`) в `__slots__`."
        ],
        [
          "",
          ""
        ],
        [
          "    def __init__(self, key: int) -> None:",
          "Начало функции `__init__`. Вход: `self`, `key` (ключ)."
        ],
        [
          "        self.key = key",
          "Записываем `key` (ключ) в поле `key` у `self`."
        ],
        [
          "        self.left: Node | None = None",
          "У созданного узла пока нет левого ребёнка. В будущем здесь будет ссылка на Node с меньшим ключом."
        ],
        [
          "        self.right: Node | None = None",
          "У созданного узла пока нет правого ребёнка. В будущем здесь будет ссылка на Node с большим ключом."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "class BST:",
          "Объявляем класс `BST`: его методы и поля идут внутри блока."
        ],
        [
          "    \"\"\"Бинарное дерево поиска без дубликатов.",
          "Часть описания: Бинарное дерево поиска без дубликатов. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    Ключи слева от каждого узла меньше его ключа, а справа — больше.",
          "Часть описания: Бинарное дерево поиска без дубликатов. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    Вставка, поиск и удаление занимают O(h + 1) времени в непустом дереве.",
          "Часть описания: Бинарное дерево поиска без дубликатов. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "    \"\"\"",
          "Часть описания: Бинарное дерево поиска без дубликатов. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "",
          ""
        ],
        [
          "    def __init__(self) -> None:",
          "Начало функции `__init__`. Вход: `self`."
        ],
        [
          "        self.root: Node | None = None",
          "Новое дерево пустое: у объекта BST пока нет ссылки на корень."
        ],
        [
          "",
          ""
        ],
        [
          "    def insert(self, key: int) -> None:",
          "Начало функции `insert`. Вход: `self`, `key` (ключ)."
        ],
        [
          "        \"\"\"Вставляет ключ, если его ещё нет в дереве.\"\"\"",
          "Часть описания: Вставляет ключ, если его ещё нет в дереве. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        if self.root is None:",
          "Выполняем следующий блок, если поле `root` у `self` это `None` — значения нет."
        ],
        [
          "            self.root = Node(key)",
          "Создаём первый узел и сохраняем на него ссылку в самом дереве. Этот узел становится корнем."
        ],
        [
          "            return",
          "Завершаем функцию сразу; следующие строки этого блока не выполняются."
        ],
        [
          "",
          ""
        ],
        [
          "        node = self.root",
          "Записываем поле `root` у `self` в `node` (текущий узел)."
        ],
        [
          "        while node.key != key:",
          "Повторяем блок, пока поле `key` у `node` (текущий узел) отличается от `key` (ключ)."
        ],
        [
          "            if key < node.key:",
          "Выполняем следующий блок, если `key` (ключ) меньше поле `key` у `node` (текущий узел)."
        ],
        [
          "                if node.left is None:",
          "Выполняем следующий блок, если поле `left` у `node` (текущий узел) это `None` — значения нет."
        ],
        [
          "                    node.left = Node(key)",
          "Левая ссылка пустая, а новый ключ меньше текущего. Создаём новый узел и записываем ссылку именно в поле left текущего объекта."
        ],
        [
          "                    return",
          "Завершаем функцию сразу; следующие строки этого блока не выполняются."
        ],
        [
          "                node = node.left",
          "Сдвигаем локальный указатель на левого ребёнка, не меняя ни одной связи в дереве."
        ],
        [
          "            else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "                if node.right is None:",
          "Выполняем следующий блок, если поле `right` у `node` (текущий узел) это `None` — значения нет."
        ],
        [
          "                    node.right = Node(key)",
          "Правая ссылка пустая, а ключ больше текущего. Помещаем ссылку на новый объект в поле right."
        ],
        [
          "                    return",
          "Завершаем функцию сразу; следующие строки этого блока не выполняются."
        ],
        [
          "                node = node.right",
          "Сдвигаем локальный указатель на правого ребёнка. Само дерево на этой строке не меняется."
        ],
        [
          "",
          ""
        ],
        [
          "    def search(self, key: int) -> bool:",
          "Начало функции `search`. Вход: `self`, `key` (ключ)."
        ],
        [
          "        \"\"\"Возвращает True, если дерево содержит ключ.\"\"\"",
          "Часть описания: Возвращает True, если дерево содержит ключ. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        node = self.root",
          "Записываем поле `root` у `self` в `node` (текущий узел)."
        ],
        [
          "        while node is not None:",
          "Повторяем блок, пока `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "            if key == node.key:",
          "Выполняем следующий блок, если `key` (ключ) равно поле `key` у `node` (текущий узел)."
        ],
        [
          "                return True",
          "Завершаем функцию и отдаём `True`."
        ],
        [
          "            node = node.left if key < node.key else node.right",
          "Записываем поле `left` у `node` (текущий узел), если `key` (ключ) меньше поле `key` у `node` (текущий узел); иначе поле `right` у `node` (текущий узел) в `node` (текущий узел)."
        ],
        [
          "        return False",
          "Завершаем функцию и отдаём `False`."
        ],
        [
          "",
          ""
        ],
        [
          "    def delete(self, key: int) -> None:",
          "Начало функции `delete`. Вход: `self`, `key` (ключ)."
        ],
        [
          "        \"\"\"Удаляет ключ, заменяя узел с двумя детьми его преемником.\"\"\"",
          "Часть описания: Удаляет ключ, заменяя узел с двумя детьми его преемником. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        parent = None",
          "Записываем `None` — значения нет в `parent`."
        ],
        [
          "        node = self.root",
          "Записываем поле `root` у `self` в `node` (текущий узел)."
        ],
        [
          "        while node is not None and node.key != key:",
          "Повторяем блок, пока (`node` (текущий узел) это не `None` — значения нет) и (поле `key` у `node` (текущий узел) отличается от `key` (ключ))."
        ],
        [
          "            parent = node",
          "Записываем `node` (текущий узел) в `parent`."
        ],
        [
          "            node = node.left if key < node.key else node.right",
          "Записываем поле `left` у `node` (текущий узел), если `key` (ключ) меньше поле `key` у `node` (текущий узел); иначе поле `right` у `node` (текущий узел) в `node` (текущий узел)."
        ],
        [
          "        if node is None:",
          "Выполняем следующий блок, если `node` (текущий узел) это `None` — значения нет."
        ],
        [
          "            return",
          "Завершаем функцию сразу; следующие строки этого блока не выполняются."
        ],
        [
          "",
          ""
        ],
        [
          "        if node.left is not None and node.right is not None:",
          "Выполняем следующий блок, если (поле `left` у `node` (текущий узел) это не `None` — значения нет) и (поле `right` у `node` (текущий узел) это не `None` — значения нет)."
        ],
        [
          "            successor_parent = node",
          "Записываем `node` (текущий узел) в `successor_parent`."
        ],
        [
          "            successor = node.right",
          "Записываем поле `right` у `node` (текущий узел) в `successor`."
        ],
        [
          "            while successor.left is not None:",
          "Повторяем блок, пока поле `left` у `successor` это не `None` — значения нет."
        ],
        [
          "                successor_parent = successor",
          "Записываем `successor` в `successor_parent`."
        ],
        [
          "                successor = successor.left",
          "Записываем поле `left` у `successor` в `successor`."
        ],
        [
          "            node.key = successor.key",
          "Копируем ключ преемника в удаляемый узел. Следующие строки удалят прежний узел преемника, чтобы ключ не остался дважды."
        ],
        [
          "            parent, node = successor_parent, successor",
          "Записываем кортеж (`successor_parent`, `successor`) в кортеж (`parent`, `node` (текущий узел))."
        ],
        [
          "",
          ""
        ],
        [
          "        # Здесь у физически удаляемого узла не более одного ребёнка.",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "        child = node.left if node.left is not None else node.right",
          "Записываем поле `left` у `node` (текущий узел), если поле `left` у `node` (текущий узел) это не `None` — значения нет; иначе поле `right` у `node` (текущий узел) в `child`."
        ],
        [
          "        if parent is None:",
          "Выполняем следующий блок, если `parent` это `None` — значения нет."
        ],
        [
          "            self.root = child",
          "Записываем `child` в поле `root` у `self`."
        ],
        [
          "        elif parent.left is node:",
          "Выполняем следующий блок, если поле `left` у `parent` это `node` (текущий узел)."
        ],
        [
          "            parent.left = child",
          "Старая левая ссылка родителя вела к удаляемому узлу. Перенаправляем её к единственному ребёнку или в None."
        ],
        [
          "        else:",
          "Запасная ветка. У if она выполняется, если условие ложно; у for/while — если цикл закончился без break."
        ],
        [
          "            parent.right = child",
          "Старая правая ссылка родителя вела к удаляемому узлу. Подключаем вместо него его ребёнка либо None."
        ],
        [
          "",
          ""
        ],
        [
          "    def in_order(self) -> list[int]:",
          "Начало функции `in_order`. Вход: `self`."
        ],
        [
          "        \"\"\"Рекурсивно обходит дерево в порядке лево, узел, право.\"\"\"",
          "Часть описания: Рекурсивно обходит дерево в порядке лево, узел, право. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        keys: list[int] = []",
          "Записываем пустой список в `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "        def visit(node: Node | None) -> None:",
          "Начало функции `visit`. Вход: `node` (текущий узел)."
        ],
        [
          "            if node is not None:",
          "Выполняем следующий блок, если `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                visit(node.left)",
          "Выполняем вызов `visit` с аргументами поле `left` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                keys.append(node.key)",
          "Выполняем добавление в конец у `keys` с аргументами поле `key` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                visit(node.right)",
          "Выполняем вызов `visit` с аргументами поле `right` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "        visit(self.root)",
          "Выполняем вызов `visit` с аргументами поле `root` у `self`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        return keys",
          "Завершаем функцию и отдаём `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "    def pre_order(self) -> list[int]:",
          "Начало функции `pre_order`. Вход: `self`."
        ],
        [
          "        \"\"\"Рекурсивно обходит дерево в порядке узел, лево, право.\"\"\"",
          "Часть описания: Рекурсивно обходит дерево в порядке узел, лево, право. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        keys: list[int] = []",
          "Записываем пустой список в `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "        def visit(node: Node | None) -> None:",
          "Начало функции `visit`. Вход: `node` (текущий узел)."
        ],
        [
          "            if node is not None:",
          "Выполняем следующий блок, если `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                keys.append(node.key)",
          "Выполняем добавление в конец у `keys` с аргументами поле `key` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                visit(node.left)",
          "Выполняем вызов `visit` с аргументами поле `left` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                visit(node.right)",
          "Выполняем вызов `visit` с аргументами поле `right` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "        visit(self.root)",
          "Выполняем вызов `visit` с аргументами поле `root` у `self`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        return keys",
          "Завершаем функцию и отдаём `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "    def post_order(self) -> list[int]:",
          "Начало функции `post_order`. Вход: `self`."
        ],
        [
          "        \"\"\"Рекурсивно обходит дерево в порядке лево, право, узел.\"\"\"",
          "Часть описания: Рекурсивно обходит дерево в порядке лево, право, узел. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        keys: list[int] = []",
          "Записываем пустой список в `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "        def visit(node: Node | None) -> None:",
          "Начало функции `visit`. Вход: `node` (текущий узел)."
        ],
        [
          "            if node is not None:",
          "Выполняем следующий блок, если `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                visit(node.left)",
          "Выполняем вызов `visit` с аргументами поле `left` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                visit(node.right)",
          "Выполняем вызов `visit` с аргументами поле `right` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "                keys.append(node.key)",
          "Выполняем добавление в конец у `keys` с аргументами поле `key` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "",
          ""
        ],
        [
          "        visit(self.root)",
          "Выполняем вызов `visit` с аргументами поле `root` у `self`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        return keys",
          "Завершаем функцию и отдаём `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "    def level_order(self) -> list[int]:",
          "Начало функции `level_order`. Вход: `self`."
        ],
        [
          "        \"\"\"Обходит дерево по уровням слева направо через очередь.\"\"\"",
          "Часть описания: Обходит дерево по уровням слева направо через очередь. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        if self.root is None:",
          "Выполняем следующий блок, если поле `root` у `self` это `None` — значения нет."
        ],
        [
          "            return []",
          "Завершаем функцию и отдаём пустой список."
        ],
        [
          "",
          ""
        ],
        [
          "        keys: list[int] = []",
          "Записываем пустой список в `keys`."
        ],
        [
          "        queue = deque([self.root])",
          "Записываем вызов `deque` с аргументами список (поле `root` у `self`) в `queue`."
        ],
        [
          "        while queue:",
          "Повторяем блок, пока `queue`."
        ],
        [
          "            node = queue.popleft()",
          "Записываем вызов `queue.popleft` в `node` (текущий узел)."
        ],
        [
          "            keys.append(node.key)",
          "Выполняем добавление в конец у `keys` с аргументами поле `key` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            if node.left is not None:",
          "Выполняем следующий блок, если поле `left` у `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                queue.append(node.left)",
          "Выполняем добавление в конец у `queue` с аргументами поле `left` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            if node.right is not None:",
          "Выполняем следующий блок, если поле `right` у `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                queue.append(node.right)",
          "Выполняем добавление в конец у `queue` с аргументами поле `right` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        return keys",
          "Завершаем функцию и отдаём `keys`."
        ],
        [
          "",
          ""
        ],
        [
          "    def height(self) -> int:",
          "Начало функции `height`. Вход: `self`."
        ],
        [
          "        \"\"\"Возвращает высоту в рёбрах или -1 для пустого дерева.\"\"\"",
          "Часть описания: Возвращает высоту в рёбрах или -1 для пустого дерева. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        if self.root is None:",
          "Выполняем следующий блок, если поле `root` у `self` это `None` — значения нет."
        ],
        [
          "            return -1",
          "Завершаем функцию и отдаём отрицание `1`."
        ],
        [
          "",
          ""
        ],
        [
          "        height = 0",
          "Записываем `0` в `height`."
        ],
        [
          "        stack = [(self.root, 0)]",
          "Записываем список (кортеж (поле `root` у `self`, `0`)) в `stack` (стек отложенной работы)."
        ],
        [
          "        while stack:",
          "Повторяем блок, пока `stack` (стек отложенной работы)."
        ],
        [
          "            node, depth = stack.pop()",
          "Записываем извлечение с удалением у `stack` (стек отложенной работы) в кортеж (`node` (текущий узел), `depth` (глубина в рёбрах))."
        ],
        [
          "            height = max(height, depth)",
          "Записываем максимум из `height`, `depth` (глубина в рёбрах) в `height`."
        ],
        [
          "            if node.left is not None:",
          "Выполняем следующий блок, если поле `left` у `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                stack.append((node.left, depth + 1))",
          "Выполняем добавление в конец у `stack` (стек отложенной работы) с аргументами кортеж (поле `left` у `node` (текущий узел), (`depth` (глубина в рёбрах) + `1`)); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            if node.right is not None:",
          "Выполняем следующий блок, если поле `right` у `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                stack.append((node.right, depth + 1))",
          "Выполняем добавление в конец у `stack` (стек отложенной работы) с аргументами кортеж (поле `right` у `node` (текущий узел), (`depth` (глубина в рёбрах) + `1`)); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        return height",
          "Завершаем функцию и отдаём `height`."
        ],
        [
          "",
          ""
        ],
        [
          "    def size(self) -> int:",
          "Возвращаем текущее количество элементов стека."
        ],
        [
          "        \"\"\"Возвращает число узлов в дереве.\"\"\"",
          "Часть описания: Возвращает число узлов в дереве. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "        if self.root is None:",
          "Выполняем следующий блок, если поле `root` у `self` это `None` — значения нет."
        ],
        [
          "            return 0",
          "Завершаем функцию и отдаём `0`."
        ],
        [
          "",
          ""
        ],
        [
          "        count = 0",
          "Записываем `0` в `count` (накопленное количество)."
        ],
        [
          "        stack = [self.root]",
          "Записываем список (поле `root` у `self`) в `stack` (стек отложенной работы)."
        ],
        [
          "        while stack:",
          "Повторяем блок, пока `stack` (стек отложенной работы)."
        ],
        [
          "            node = stack.pop()",
          "Записываем извлечение с удалением у `stack` (стек отложенной работы) в `node` (текущий узел)."
        ],
        [
          "            count += 1",
          "Прибавляем `1`. Меняется `count` (накопленное количество)."
        ],
        [
          "            if node.left is not None:",
          "Выполняем следующий блок, если поле `left` у `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                stack.append(node.left)",
          "Выполняем добавление в конец у `stack` (стек отложенной работы) с аргументами поле `left` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            if node.right is not None:",
          "Выполняем следующий блок, если поле `right` у `node` (текущий узел) это не `None` — значения нет."
        ],
        [
          "                stack.append(node.right)",
          "Выполняем добавление в конец у `stack` (стек отложенной работы) с аргументами поле `right` у `node` (текущий узел); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        return count",
          "Завершаем функцию и отдаём `count` (накопленное количество)."
        ]
      ]
    }
  ],
  "siaod/11": [
    {
      "name": "solution.py",
      "path": "tasks/03/solution.py",
      "url": "https://github.com/Flameek/second_year/blob/main/tasks/03/solution.py",
      "description": "Чтение журнала, счётчики, всплески, сигнатуры, верификация и измерение времени.",
      "rows": [
        [
          "\"\"\"ДЗ 3: частоты, окна и поиск сигнатур в синтетическом журнале.\"\"\"",
          "Часть описания: ДЗ 3: частоты, окна и поиск сигнатур в синтетическом журнале. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "from pathlib import Path",
          "Подключаем удобную работу с путями к файлам."
        ],
        [
          "import sys,csv,json,random,statistics,time",
          "Подключаем `sys`, чтение и запись CSV, обмен данными через JSON, генерацию псевдослучайных входов, статистические сводки замеров, измерение времени."
        ],
        [
          "from datetime import datetime",
          "Подключаем разбор меток времени."
        ],
        [
          "from collections import Counter",
          "Подключаем словарь количества повторов."
        ],
        [
          "from bisect import bisect_left",
          "Подключаем `bisect_left`."
        ],
        [
          "import importlib.util",
          "Подключаем загрузку Python-модуля по пути."
        ],
        [
          "HERE=Path(__file__).resolve().parent",
          "Записываем поле `parent` у вызов `Path(__file__).resolve` в `HERE`."
        ],
        [
          "def module(name,path):",
          "Начало функции `module`. Вход: `name`, `path`."
        ],
        [
          "    spec=importlib.util.spec_from_file_location(name,path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m",
          "Записываем вызов `importlib.util.spec_from_file_location` с аргументами `name`, `path` в `spec`. Записываем вызов `importlib.util.module_from_spec` с аргументами `spec` в `m` (длина шаблона либо число гиперплоскостей). Выполняем вызов `spec.loader.exec_module` с аргументами `m` (длина шаблона либо число гиперплоскостей); эта строка не сохраняет отдельный возвращённый результат. Завершаем функцию и отдаём `m` (длина шаблона либо число гиперплоскостей)."
        ],
        [
          "gen=module('gen',HERE.parent/'teacher/generate_data.py')",
          "Записываем вызов `module` с аргументами `'gen'`, (поле `parent` у `HERE` ÷ `'teacher/generate_data.py'`) в `gen`."
        ],
        [
          "ht=module('ht',HERE.parents[1]/'lab_08/lab08-hash-table-completed.py')",
          "Записываем вызов `module` с аргументами `'ht'`, (элемент поле `parents` у `HERE` по индексу `1` ÷ `'lab_08/lab08-hash-table-completed.py'`) в `ht`."
        ],
        [
          "search=module('search',HERE.parents[1]/'lab_07/lab07-substring-search-completed.py')",
          "Записываем вызов `module` с аргументами `'search'`, (элемент поле `parents` у `HERE` по индексу `1` ÷ `'lab_07/lab07-substring-search-completed.py'`) в `search`."
        ],
        [
          "# Параметры выбраны до чтения файла-ответа; преподавательские значения не предоставлены.",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "THRESHOLD=30",
          "Записываем `30` в `THRESHOLD`."
        ],
        [
          "TYPES=('login','net_conn','exec')",
          "Записываем кортеж (`'login'`, `'net_conn'`, `'exec'`) в `TYPES`."
        ],
        [
          "PATTERNS=tuple(details for sig in gen.SIGNATURES for _,details in sig['steps'])",
          "Записываем вызов `tuple` с аргументами выражение, которое вычисляет `details` (описание события): пройти поле `SIGNATURES` у `gen` и взять `sig`, затем пройти элемент `sig` по индексу `'steps'` и взять кортеж (`_`, `details` (описание события)) в `PATTERNS`."
        ],
        [
          "",
          ""
        ],
        [
          "def read_log(path):",
          "Преобразуем CSV-журнал в список кортежей. Временная метка становится числом секунд, чтобы считать интервалы."
        ],
        [
          "    with path.open() as f:",
          "Открываем контекст: открытие файла у `path` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        return [(datetime.fromisoformat(r['timestamp']).timestamp(),r['process'],r['event_type'],r['details']) for r in csv.DictReader(f,delimiter=';')]",
          "Завершаем функцию и отдаём выражение, которое вычисляет кортеж (вызов `datetime.fromisoformat(r['timestamp']).timestamp`, элемент `r` по индексу `'process'`, элемент `r` по индексу `'event_type'`, элемент `r` по индексу `'details'`): пройти вызов `csv.DictReader` с аргументами `f` и взять `r`."
        ],
        [
          "",
          ""
        ],
        [
          "def frequencies(rows):",
          "Считаем записи по сочетанию процесса и типа. Используется собственная таблица из ЛР 8."
        ],
        [
          "    t=ht.HashTable()",
          "Записываем вызов `ht.HashTable` в `t`."
        ],
        [
          "    for _,p,e,_ in rows:",
          "Перебираем `rows` (строки журнала или таблицы). Текущий элемент получает имя кортеж (`_`, `p`, `e`, `_`)."
        ],
        [
          "        key=p+'\\x1f'+e;t.put(key,t.get(key,0)+1)",
          "Записываем ((`p` + `'\\x1f'`) + `e`) в `key` (ключ). Выполняем запись пары у `t` с аргументами `key` (ключ), (чтение ключа у `t` с аргументами `key` (ключ), `0` + `1`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return t",
          "Завершаем функцию и отдаём `t`."
        ],
        [
          "",
          ""
        ],
        [
          "def windows(rows,etype,threshold=THRESHOLD):",
          "Для выбранного типа скользящим полуинтервалом длиной 10 секунд ищем начала, где количество событий строго больше порога."
        ],
        [
          "    selected=[(t,i) for i,(t,p,e,d) in enumerate(rows) if e==etype]",
          "Оставляем только нужный тип, но сохраняем исходный номер строки i. Это позволяет объединять всплески и текстовые находки по одному набору индексов."
        ],
        [
          "    j=left=0;out=[]",
          "Записываем `0` в `j`, `left` (левая граница или левая часть). Записываем пустой список в `out` (строящийся ответ)."
        ],
        [
          "    for i,(t,_) in enumerate(selected):",
          "Перебираем пары «индекс, значение» из `selected` (отобранные события с исходными индексами). Текущий элемент получает имя кортеж (`i`, кортеж (`t`, `_`))."
        ],
        [
          "        while left<i and selected[left][0]<t: left+=1",
          "Подтягиваем левый край до первого времени t. Строгое сравнение сохраняет все события с одинаковой меткой t."
        ],
        [
          "        j=max(j,i)",
          "Записываем максимум из `j`, `i` в `j`."
        ],
        [
          "        while j<len(selected) and selected[j][0]<t+10: j+=1",
          "Сдвигаем правую границу до первого события не раньше t+10. Время t+10 в окно не входит."
        ],
        [
          "        if j-left>threshold: out.append((t,t+10,j-left,left,j))",
          "Размер окна равен j−left. Фиксируем окно только если оно строго превысило порог."
        ],
        [
          "    return out,selected",
          "Завершаем функцию и отдаём кортеж (`out` (строящийся ответ), `selected` (отобранные события с исходными индексами))."
        ],
        [
          "",
          ""
        ],
        [
          "def signatures(rows):",
          "Во всех описаниях ищем заданные подстроки через КМП из ЛР 7; возвращаем номера строк, шаблоны и индексы совпадений."
        ],
        [
          "    return [(i,p,j) for i,(_,_,_,d) in enumerate(rows) for p in PATTERNS for j in search.kmp_search(d,p)[0]]",
          "Завершаем функцию и отдаём выражение, которое вычисляет кортеж (`i`, `p`, `j`): пройти пары «индекс, значение» из `rows` (строки журнала или таблицы) и взять кортеж (`i`, кортеж (`_`, `_`, `_`, `d`)), затем пройти `PATTERNS` и взять `p`, затем пройти элемент вызов `search.kmp_search` с аргументами `d`, `p` по индексу `0` и взять `j`."
        ],
        [
          "",
          ""
        ],
        [
          "def burst_lines(rows):",
          "Объединяем строки из сработавших окон. Для перекрывающихся интервалов не перебираем повторно уже добавленный префикс."
        ],
        [
          "    result=set(); info=[]",
          "Записываем множество из в `result` (накапливаемый ответ). Записываем пустой список в `info`."
        ],
        [
          "    for typ in TYPES:",
          "Перебираем `TYPES`. Текущий элемент получает имя `typ`."
        ],
        [
          "        wins,sel=windows(rows,typ)",
          "Записываем вызов `windows` с аргументами `rows` (строки журнала или таблицы), `typ` в кортеж (`wins`, `sel`)."
        ],
        [
          "        # объединяем перекрывающиеся интервалы индексов, избегая повторного обхода",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "        end=0",
          "Записываем `0` в `end`."
        ],
        [
          "        for t,stop,n,a,b in wins:",
          "Перебираем `wins`. Текущий элемент получает имя кортеж (`t`, `stop`, `n`, `a` (входной массив или вектор), `b`)."
        ],
        [
          "            info.append((typ,t,stop,n))",
          "Выполняем добавление в конец у `info` с аргументами кортеж (`typ`, `t`, `stop`, `n`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "            result.update(i for _,i in sel[max(a,end):b]);end=max(end,b)",
          "Добавляем исходные номера строк из ещё не просмотренной части окна, затем передвигаем end к дальней границе."
        ],
        [
          "    return result,info",
          "Завершаем функцию и отдаём кортеж (`result` (накапливаемый ответ), `info`)."
        ],
        [
          "",
          ""
        ],
        [
          "def bench(fn, rows):",
          "Начало функции `bench`. Вход: `fn` (функция под проверкой или число пропусков в расчёте метрик), `rows` (строки журнала или таблицы)."
        ],
        [
          "    fn(rows);times=[]",
          "Выполняем вызов `fn` с аргументами `rows` (строки журнала или таблицы); эта строка не сохраняет отдельный возвращённый результат. Записываем пустой список в `times` (серия результатов замеров)."
        ],
        [
          "    for _ in range(5):",
          "Перебираем последовательность целых с исключённой правой границей `5`. Текущий элемент получает имя `_`."
        ],
        [
          "        t=time.perf_counter();fn(rows);times.append(time.perf_counter()-t)",
          "Записываем показание точного таймера в `t`. Выполняем вызов `fn` с аргументами `rows` (строки журнала или таблицы); эта строка не сохраняет отдельный возвращённый результат. Выполняем добавление в конец у `times` (серия результатов замеров) с аргументами (показание точного таймера − `t`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return statistics.median(times)",
          "Завершаем функцию и отдаём медиану `times` (серия результатов замеров)."
        ],
        [
          "def main():",
          "Начало функции `main`. Вход: без позиционных аргументов."
        ],
        [
          "    data=HERE/'data';data.mkdir(exist_ok=True)",
          "Записываем (`HERE` ÷ `'data'`) в `data` (вход либо папка данных в зависимости от функции). Выполняем вызов `data.mkdir`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    gen.generate_logs(data,69)",
          "Выполняем вызов `gen.generate_logs` с аргументами `data` (вход либо папка данных в зависимости от функции), `69`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    rows=read_log(data/'logs_events.csv')",
          "Записываем вызов `read_log` с аргументами (`data` (вход либо папка данных в зависимости от функции) ÷ `'logs_events.csv'`) в `rows` (строки журнала или таблицы)."
        ],
        [
          "    assert all(a[0]<=b[0] for a,b in zip(rows,rows[1:]))",
          "Проверяем, что вызов `all` с аргументами выражение, которое вычисляет элемент `a` (входной массив или вектор) по индексу `0` не больше элемент `b` по индексу `0`: пройти пары из соответствующих позиций `rows` (строки журнала или таблицы), элемент `rows` (строки журнала или таблицы) по индексу срез от `1` до конца (правая граница исключена) и взять кортеж (`a` (входной массив или вектор), `b`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    f=frequencies(rows);ht.check_invariants(f)",
          "Записываем вызов `frequencies` с аргументами `rows` (строки журнала или таблицы) в `f`. Выполняем вызов `ht.check_invariants` с аргументами `f`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    assert {k:v for bucket in f._buckets for k,v in bucket}==Counter(p+'\\x1f'+e for _,p,e,_ in rows)",
          "Проверяем, что выражение, которое вычисляет ключ `k` и значение `v`: пройти поле `_buckets` у `f` и взять `bucket` (цепочка бакета), затем пройти `bucket` (цепочка бакета) и взять кортеж (`k`, `v`) равно карту кратностей для выражение, которое вычисляет ((`p` + `'\\x1f'`) + `e`): пройти `rows` (строки журнала или таблицы) и взять кортеж (`_`, `p`, `e`, `_`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    small=rows[:500]",
          "Записываем элемент `rows` (строки журнала или таблицы) по индексу срез от начала до `500` (правая граница исключена) в `small`."
        ],
        [
          "    for typ in TYPES:",
          "Перебираем `TYPES`. Текущий элемент получает имя `typ`."
        ],
        [
          "        actual,_=windows(small,typ,2)",
          "Записываем вызов `windows` с аргументами `small`, `typ`, `2` в кортеж (`actual`, `_`)."
        ],
        [
          "        ts=[t for t,_,e,_ in small if e==typ]",
          "Записываем выражение, которое вычисляет `t`: пройти `small` и взять кортеж (`t`, `_`, `e`, `_`), только если `e` равно `typ` в `ts`."
        ],
        [
          "        expected=[(t,t+10,sum(t<=s<t+10 for s in ts)) for t in ts]",
          "Записываем выражение, которое вычисляет кортеж (`t`, (`t` + `10`), сумму выражение, которое вычисляет `t` не больше `s` меньше (`t` + `10`): пройти `ts` и взять `s`): пройти `ts` и взять `t` в `expected` (эталонный результат)."
        ],
        [
          "        assert [x[:3] for x in actual]==[x for x in expected if x[2]>2]",
          "Проверяем, что выражение, которое вычисляет элемент `x` по индексу срез от начала до `3` (правая граница исключена): пройти `actual` и взять `x` равно выражение, которое вычисляет `x`: пройти `expected` (эталонный результат) и взять `x`, только если элемент `x` по индексу `2` больше `2`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    assert search.kmp_search('aaaa','aa')[0]==[0,1,2]",
          "Проверяем, что элемент вызов `search.kmp_search` с аргументами `'aaaa'`, `'aa'` по индексу `0` равно список (`0`, `1`, `2`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    sigs=signatures(rows)",
          "Записываем вызов `signatures` с аргументами `rows` (строки журнала или таблицы) в `sigs`."
        ],
        [
          "    assert sigs==[(i,p,j) for i,(_,_,_,d) in enumerate(rows) for p in PATTERNS for j in search.reference_occurrences(d,p)]",
          "Проверяем, что `sigs` равно выражение, которое вычисляет кортеж (`i`, `p`, `j`): пройти пары «индекс, значение» из `rows` (строки журнала или таблицы) и взять кортеж (`i`, кортеж (`_`, `_`, `_`, `d`)), затем пройти `PATTERNS` и взять `p`, затем пройти вызов `search.reference_occurrences` с аргументами `d`, `p` и взять `j`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    burst,info=burst_lines(rows);found=burst|{i for i,_,_ in sigs}",
          "Записываем вызов `burst_lines` с аргументами `rows` (строки журнала или таблицы) в кортеж (`burst`, `info`). Записываем (`burst` объединить с выражение, которое вычисляет `i`: пройти `sigs` и взять кортеж (`i`, `_`, `_`)) в `found` (отмеченные строки)."
        ],
        [
          "    # Ответ открываем только после завершения работы детектора и сверки с эталонами.",
          "Комментарий для читателя. Python пропускает его при выполнении."
        ],
        [
          "    answer=json.loads((data/'logs_answers.json').read_text())",
          "Записываем вызов `json.loads` с аргументами вызов `(data / 'logs_answers.json').read_text` в `answer`."
        ],
        [
          "    truth={i for b in answer['bursts'] for i in range(b['start_index'],b['end_index']+1)}|{i for s in answer['signatures'] for i in s['indices']}",
          "Записываем (выражение, которое вычисляет `i`: пройти элемент `answer` по индексу `'bursts'` и взять `b`, затем пройти последовательность целых с исключённой правой границей элемент `b` по индексу `'start_index'`, (элемент `b` по индексу `'end_index'` + `1`) и взять `i` объединить с выражение, которое вычисляет `i`: пройти элемент `answer` по индексу `'signatures'` и взять `s`, затем пройти элемент `s` по индексу `'indices'` и взять `i`) в `truth` (строки из эталонной разметки)."
        ],
        [
          "    tp=len(truth&found);fp=len(found-truth);fn=len(truth-found)",
          "TP — пересечение разметки и находок. FP — нашлось без разметки, FN — есть в разметке, но программа пропустила."
        ],
        [
          "    result={'rows':len(rows),'tp':tp,'fp':fp,'fn':fn,'precision':tp/max(1,len(found)),'recall':tp/max(1,len(truth)),'windows':len(info),'signature_hits':len(sigs),'false_positive_indices':sorted(found-truth),'false_negative_indices':sorted(truth-found)}",
          "Записываем карта из 10 пар в `result` (накапливаемый ответ)."
        ],
        [
          "    (HERE/'metrics.json').write_text(json.dumps(result,indent=2))",
          "Выполняем вызов `(HERE / 'metrics.json').write_text` с аргументами вызов `json.dumps` с аргументами `result` (накапливаемый ответ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    with (HERE/'detections.csv').open('w',newline='') as f:",
          "Открываем контекст: открытие файла у (`HERE` ÷ `'detections.csv'`) с аргументами `'w'` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        w=csv.writer(f);w.writerow(['row','burst','signature']);w.writerows((i,i in burst,i in {x[0] for x in sigs}) for i in sorted(found))",
          "Записываем вызов `csv.writer` с аргументами `f` в `w`. Выполняем запись строки CSV у `w` с аргументами список (`'row'`, `'burst'`, `'signature'`); эта строка не сохраняет отдельный возвращённый результат. Выполняем вызов `w.writerows` с аргументами выражение, которое вычисляет кортеж (`i`, `i` входит в `burst`, `i` входит в выражение, которое вычисляет элемент `x` по индексу `0`: пройти `sigs` и взять `x`): пройти отсортированную копию `found` (отмеченные строки) и взять `i`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    with (HERE/'windows.csv').open('w',newline='') as f:",
          "Открываем контекст: открытие файла у (`HERE` ÷ `'windows.csv'`) с аргументами `'w'` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        w=csv.writer(f);w.writerow(['type','start','end','count']);w.writerows(info)",
          "Записываем вызов `csv.writer` с аргументами `f` в `w`. Выполняем запись строки CSV у `w` с аргументами список (`'type'`, `'start'`, `'end'`, `'count'`); эта строка не сохраняет отдельный возвращённый результат. Выполняем вызов `w.writerows` с аргументами `info`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    with (HERE/'benchmark.csv').open('w',newline='') as f:",
          "Открываем контекст: открытие файла у (`HERE` ÷ `'benchmark.csv'`) с аргументами `'w'` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        w=csv.writer(f);w.writerow(['n','frequencies_s','windows_s','signatures_s'])",
          "Записываем вызов `csv.writer` с аргументами `f` в `w`. Выполняем запись строки CSV у `w` с аргументами список (`'n'`, `'frequencies_s'`, `'windows_s'`, `'signatures_s'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        for n in (1000,10000,len(rows)):",
          "Перебираем кортеж (`1000`, `10000`, число элементов в `rows` (строки журнала или таблицы)). Текущий элемент получает имя `n`."
        ],
        [
          "            subset=rows[:n];w.writerow([len(subset),bench(frequencies,subset),bench(burst_lines,subset),bench(signatures,subset)])",
          "Записываем элемент `rows` (строки журнала или таблицы) по индексу срез от начала до `n` (правая граница исключена) в `subset`. Выполняем запись строки CSV у `w` с аргументами список (число элементов в `subset`, вызов `bench` с аргументами `frequencies`, `subset`, вызов `bench` с аргументами `burst_lines`, `subset`, вызов `bench` с аргументами `signatures`, `subset`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    print('Counter, инварианты, наивные окна, str.find: OK');print(result)",
          "Выполняем вывод на экран `'Counter, инварианты, наивные окна, str.find: OK'`; эта строка не сохраняет отдельный возвращённый результат. Выполняем вывод на экран `result` (накапливаемый ответ); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "if __name__=='__main__': main()",
          "Выполняем следующий блок, если `__name__` равно `'__main__'`. Выполняем вызов `main`; эта строка не сохраняет отдельный возвращённый результат."
        ]
      ]
    }
  ],
  "siaod/12": [
    {
      "name": "solution.py",
      "path": "tasks/04/solution.py",
      "url": "https://github.com/Flameek/second_year/blob/main/tasks/04/solution.py",
      "description": "Нормализация, точный top-k, индекс LSH, сравнение скорости и полноты.",
      "rows": [
        [
          "\"\"\"ДЗ 4: точный косинусный поиск и LSH с цепочечной таблицей.\"\"\"",
          "Часть описания: ДЗ 4: точный косинусный поиск и LSH с цепочечной таблицей. Эта строка документирует код, внутри алгоритма действия здесь нет."
        ],
        [
          "from pathlib import Path",
          "Подключаем удобную работу с путями к файлам."
        ],
        [
          "import importlib.util, numpy as np, csv, json, statistics, time, sys",
          "Подключаем загрузку Python-модуля по пути, вычисления над массивами NumPy под именем `np`, чтение и запись CSV, обмен данными через JSON, статистические сводки замеров, измерение времени, `sys`."
        ],
        [
          "HERE=Path(__file__).resolve().parent",
          "Записываем поле `parent` у вызов `Path(__file__).resolve` в `HERE`."
        ],
        [
          "def module(name,path):",
          "Начало функции `module`. Вход: `name`, `path`."
        ],
        [
          "    spec=importlib.util.spec_from_file_location(name,path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m",
          "Записываем вызов `importlib.util.spec_from_file_location` с аргументами `name`, `path` в `spec`. Записываем вызов `importlib.util.module_from_spec` с аргументами `spec` в `m` (длина шаблона либо число гиперплоскостей). Выполняем вызов `spec.loader.exec_module` с аргументами `m` (длина шаблона либо число гиперплоскостей); эта строка не сохраняет отдельный возвращённый результат. Завершаем функцию и отдаём `m` (длина шаблона либо число гиперплоскостей)."
        ],
        [
          "gen=module('gen',HERE.parent/'teacher/generate_data.py')",
          "Записываем вызов `module` с аргументами `'gen'`, (поле `parent` у `HERE` ÷ `'teacher/generate_data.py'`) в `gen`."
        ],
        [
          "ht=module('ht',HERE.parents[1]/'lab_08/lab08-hash-table-completed.py')",
          "Записываем вызов `module` с аргументами `'ht'`, (элемент поле `parents` у `HERE` по индексу `1` ÷ `'lab_08/lab08-hash-table-completed.py'`) в `ht`."
        ],
        [
          "",
          ""
        ],
        [
          "def normalize(a):",
          "Переводим векторы к длине 1. После этого скалярное произведение равно косинусной близости."
        ],
        [
          "    norms=np.linalg.norm(a,axis=-1,keepdims=True)",
          "Считаем длину каждого вектора по его последней оси. keepdims сохраняет размерность, чтобы ниже поделить все координаты строки на один её скаляр."
        ],
        [
          "    if np.any(norms==0): raise ValueError('zero vector')",
          "Выполняем следующий блок, если вызов `np.any` с аргументами `norms` (длины векторов) равно `0`. Прерываем обычное выполнение: сигнал об ошибке через вызов `ValueError` с аргументами `'zero vector'`."
        ],
        [
          "    return a/norms",
          "Поэлементно делим координаты на длину их вектора. Каждый ненулевой вектор теперь имеет норму 1."
        ],
        [
          "",
          ""
        ],
        [
          "def top(q,base,k,candidates=None):",
          "Считаем сходство для всей базы или только для кандидатов, сортируем по убыванию оценки, при ничьей по возрастанию индекса."
        ],
        [
          "    ids=np.arange(len(base)) if candidates is None else np.asarray(candidates,dtype=int)",
          "Записываем вызов `np.arange` с аргументами число элементов в `base` (база векторов либо основание хеша), если `candidates` (допущенные индексы) это `None` — значения нет; иначе вызов `np.asarray` с аргументами `candidates` (допущенные индексы) в `ids`."
        ],
        [
          "    if not len(ids) or k<=0:return []",
          "Выполняем следующий блок, если (проверка отсутствия или ложности число элементов в `ids`) или (`k` не больше `0`). Завершаем функцию и отдаём пустой список."
        ],
        [
          "    scores=base[ids]@q",
          "Берём только строки с индексами ids и считаем их скалярные произведения с q. Оба набора нормализованы, поэтому результат — косинусы."
        ],
        [
          "    order=np.lexsort((ids,-scores))[:k]",
          "Последний ключ главный: отрицательные оценки сортируются по возрастанию, значит исходная близость идёт по убыванию. При ничьей сравниваем ID и берём первые k."
        ],
        [
          "    return ids[order].tolist()",
          "order — позиции в списке кандидатов. Через ids переводим их в индексы исходной базы и возвращаем обычный список."
        ],
        [
          "",
          ""
        ],
        [
          "def sign(v,planes):",
          "Получаем бит на каждую нормаль гиперплоскости и упаковываем биты в целое число."
        ],
        [
          "    bits=(planes@v>=0)",
          "Каждое скалярное произведение показывает сторону гиперплоскости. Неотрицательный результат даёт True, отрицательный — False."
        ],
        [
          "    return sum(int(bit)<<i for i,bit in enumerate(bits))",
          "Переводим True в 1, False в 0 и сдвигаем бит на его позицию i. Биты [1,0,1] дают 1+0+4=5."
        ],
        [
          "",
          ""
        ],
        [
          "def index(base,planes):",
          "Строим индекс LSH: каждый ключ-подпись хранит список индексов вакансий, получивших эту подпись."
        ],
        [
          "    table=ht.HashTable(capacity=1024)",
          "Записываем вызов `ht.HashTable` в `table`."
        ],
        [
          "    for i,v in enumerate(base):",
          "Перебираем пары «индекс, значение» из `base` (база векторов либо основание хеша). Текущий элемент получает имя кортеж (`i`, `v`)."
        ],
        [
          "        key=str(sign(v,planes));bucket=table.get(key)",
          "Записываем строку из вызов `sign` с аргументами `v`, `planes` (нормали гиперплоскостей) в `key` (ключ). Записываем чтение ключа у `table` с аргументами `key` (ключ) в `bucket` (цепочка бакета)."
        ],
        [
          "        if bucket is None: table.put(key,[i])",
          "Подпись встречается впервые. Создаём цепочечную запись с новым списком индексов."
        ],
        [
          "        else: bucket.append(i)",
          "Подпись уже известна. Добавляем индекс прямо в сохранённый список: bucket и значение в таблице ссылаются на один объект."
        ],
        [
          "    ht.check_invariants(table)",
          "Выполняем вызов `ht.check_invariants` с аргументами `table`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return table",
          "Завершаем функцию и отдаём `table`."
        ],
        [
          "",
          ""
        ],
        [
          "def recall(a,b):return len(set(a)&set(b))/len(a) if a else 0.",
          "Считаем долю ID точной выдачи a, которые есть в b. Для пустого a реализация возвращает 0, чтобы не делить на ноль."
        ],
        [
          "",
          ""
        ],
        [
          "def load(path):",
          "Начало функции `load`. Вход: `path`."
        ],
        [
          "    with path.open() as f:",
          "Открываем контекст: открытие файла у `path` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        rd=csv.reader(f);next(rd);rows=list(rd)",
          "Записываем вызов `csv.reader` с аргументами `f` в `rd`. Выполняем вызов `next` с аргументами `rd`; эта строка не сохраняет отдельный возвращённый результат. Записываем новый список из `rd` в `rows` (строки журнала или таблицы)."
        ],
        [
          "    return [r[0] for r in rows],normalize(np.asarray([r[1:] for r in rows],dtype=float))",
          "Завершаем функцию и отдаём кортеж (выражение, которое вычисляет элемент `r` по индексу `0`: пройти `rows` (строки журнала или таблицы) и взять `r`, вызов `normalize` с аргументами вызов `np.asarray` с аргументами выражение, которое вычисляет элемент `r` по индексу срез от `1` до конца (правая граница исключена): пройти `rows` (строки журнала или таблицы) и взять `r`)."
        ],
        [
          "",
          ""
        ],
        [
          "def bench(fn,queries):",
          "Начало функции `bench`. Вход: `fn` (функция под проверкой или число пропусков в расчёте метрик), `queries` (векторы запросов)."
        ],
        [
          "    fn(queries[0]);ts=[]",
          "Выполняем вызов `fn` с аргументами элемент `queries` (векторы запросов) по индексу `0`; эта строка не сохраняет отдельный возвращённый результат. Записываем пустой список в `ts`."
        ],
        [
          "    for _ in range(5):",
          "Перебираем последовательность целых с исключённой правой границей `5`. Текущий элемент получает имя `_`."
        ],
        [
          "        t=time.perf_counter()",
          "Записываем показание точного таймера в `t`."
        ],
        [
          "        for q in queries:fn(q)",
          "Перебираем `queries` (векторы запросов). Текущий элемент получает имя `q`. Выполняем вызов `fn` с аргументами `q`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        ts.append((time.perf_counter()-t)/len(queries)*1e3)",
          "Выполняем добавление в конец у `ts` с аргументами (((показание точного таймера − `t`) ÷ число элементов в `queries` (векторы запросов)) × `1000.0`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    return statistics.median(ts)",
          "Завершаем функцию и отдаём медиану `ts`."
        ],
        [
          "def main():",
          "Начало функции `main`. Вход: без позиционных аргументов."
        ],
        [
          "    rng=np.random.default_rng(69)",
          "Записываем вызов `np.random.default_rng` с аргументами `69` в `rng` (генератор воспроизводимых случайных данных)."
        ],
        [
          "    assert top(np.array([1.,0.]),np.array([[1.,0.]]),10)==[0]",
          "Проверяем, что вызов `top` с аргументами вызов `np.array` с аргументами список (`1.0`, `0.0`), вызов `np.array` с аргументами список (список (`1.0`, `0.0`)), `10` равно список (`0`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    assert top(np.array([1.,0.]),np.empty((0,2)),10)==[]",
          "Проверяем, что вызов `top` с аргументами вызов `np.array` с аргументами список (`1.0`, `0.0`), вызов `np.empty` с аргументами кортеж (`0`, `2`), `10` равно пустой список. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    for _ in range(200):",
          "Перебираем последовательность целых с исключённой правой границей `200`. Текущий элемент получает имя `_`."
        ],
        [
          "        b=normalize(rng.normal(size=(25,5)));q=normalize(rng.normal(size=5))",
          "Записываем вызов `normalize` с аргументами вызов `rng.normal` в `b`. Записываем вызов `normalize` с аргументами вызов `rng.normal` в `q`."
        ],
        [
          "        assert top(q,b,10)==sorted(range(len(b)),key=lambda i:(-float(np.dot(q,b[i])),i))[:10]",
          "Проверяем, что вызов `top` с аргументами `q`, `b`, `10` равно элемент отсортированную копию последовательность целых с исключённой правой границей число элементов в `b` по индексу срез от начала до `10` (правая граница исключена). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "    data=HERE/'data';data.mkdir(exist_ok=True);gen.generate_embeddings(data,69)",
          "Записываем (`HERE` ÷ `'data'`) в `data` (вход либо папка данных в зависимости от функции). Выполняем вызов `data.mkdir`; эта строка не сохраняет отдельный возвращённый результат. Выполняем вызов `gen.generate_embeddings` с аргументами `data` (вход либо папка данных в зависимости от функции), `69`; эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    rid,queries=load(data/'embeddings_resumes.csv');vid,base=load(data/'embeddings_vacancies.csv')",
          "Записываем вызов `load` с аргументами (`data` (вход либо папка данных в зависимости от функции) ÷ `'embeddings_resumes.csv'`) в кортеж (`rid`, `queries` (векторы запросов)). Записываем вызов `load` с аргументами (`data` (вход либо папка данных в зависимости от функции) ÷ `'embeddings_vacancies.csv'`) в кортеж (`vid`, `base` (база векторов либо основание хеша))."
        ],
        [
          "    exact=[top(q,base,10) for q in queries]",
          "Записываем выражение, которое вычисляет вызов `top` с аргументами `q`, `base` (база векторов либо основание хеша), `10`: пройти `queries` (векторы запросов) и взять `q` в `exact`."
        ],
        [
          "    gt=json.loads((data/'embeddings_ground_truth.json').read_text())['matches']",
          "Записываем элемент вызов `json.loads` с аргументами вызов `(data / 'embeddings_ground_truth.json').read_text` по индексу `'matches'` в `gt` (эталонная разметка вакансий)."
        ],
        [
          "    relevance=statistics.mean(sum(vid[j] in set(gt[r]) for j in ans)/len(ans) for r,ans in zip(rid,exact))",
          "Записываем вызов `statistics.mean` с аргументами выражение, которое вычисляет (сумму выражение, которое вычисляет элемент `vid` по индексу `j` входит в множество из элемент `gt` (эталонная разметка вакансий) по индексу `r`: пройти `ans` и взять `j` ÷ число элементов в `ans`): пройти пары из соответствующих позиций `rid`, `exact` и взять кортеж (`r`, `ans`) в `relevance`."
        ],
        [
          "    planes=rng.normal(size=(16,base.shape[1]))",
          "Записываем вызов `rng.normal` в `planes` (нормали гиперплоскостей)."
        ],
        [
          "    with (HERE/'benchmark.csv').open('w',newline='') as f:",
          "Открываем контекст: открытие файла у (`HERE` ÷ `'benchmark.csv'`) с аргументами `'w'` под именем `f`. При выходе ресурс закрывается."
        ],
        [
          "        w=csv.writer(f);w.writerow(['method','m','build_ms','query_ms','recall_at_10','mean_candidates','cluster_precision'])",
          "Записываем вызов `csv.writer` с аргументами `f` в `w`. Выполняем запись строки CSV у `w` с аргументами список (`'method'`, `'m'`, `'build_ms'`, `'query_ms'`, `'recall_at_10'`, `'mean_candidates'`, `'cluster_precision'`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        w.writerow(['exact',0,0,bench(lambda q:top(q,base,10),queries),1,len(base),relevance])",
          "Выполняем запись строки CSV у `w` с аргументами список (`'exact'`, `0`, `0`, вызов `bench` с аргументами `lambda q: top(q, base, 10)`, `queries` (векторы запросов), `1`, число элементов в `base` (база векторов либо основание хеша), `relevance`); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "        for m in (4,8,12,16):",
          "Перебираем кортеж (`4`, `8`, `12`, `16`). Текущий элемент получает имя `m` (длина шаблона либо число гиперплоскостей)."
        ],
        [
          "            p=planes[:m];t=time.perf_counter();table=index(base,p);build=(time.perf_counter()-t)*1e3",
          "Записываем элемент `planes` (нормали гиперплоскостей) по индексу срез от начала до `m` (длина шаблона либо число гиперплоскостей) (правая граница исключена) в `p`. Записываем показание точного таймера в `t`. Записываем вызов `index` с аргументами `base` (база векторов либо основание хеша), `p` в `table`. Записываем ((показание точного таймера − `t`) × `1000.0`) в `build`."
        ],
        [
          "            def candidates(q):return table.get(str(sign(q,p)),[])",
          "Начало функции `candidates`. Вход: `q`. Завершаем функцию и отдаём чтение ключа у `table` с аргументами строку из вызов `sign` с аргументами `q`, `p`, пустой список."
        ],
        [
          "            def run(q):return top(q,base,10,candidates(q))",
          "Начало функции `run`. Вход: `q`. Завершаем функцию и отдаём вызов `top` с аргументами `q`, `base` (база векторов либо основание хеша), `10`, вызов `candidates` с аргументами `q`."
        ],
        [
          "            ans=[run(q) for q in queries]",
          "Записываем выражение, которое вычисляет вызов `run` с аргументами `q`: пройти `queries` (векторы запросов) и взять `q` в `ans`."
        ],
        [
          "            assert all(set(a)<=set(candidates(q)) for a,q in zip(ans,queries))",
          "Проверяем, что вызов `all` с аргументами выражение, которое вычисляет множество из `a` (входной массив или вектор) не больше множество из вызов `candidates` с аргументами `q`: пройти пары из соответствующих позиций `ans`, `queries` (векторы запросов) и взять кортеж (`a` (входной массив или вектор), `q`). Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "            assert all(sign(2*q,p)==sign(q,p) for q in queries[:50])",
          "Проверяем, что вызов `all` с аргументами выражение, которое вычисляет вызов `sign` с аргументами (`2` × `q`), `p` равно вызов `sign` с аргументами `q`, `p`: пройти элемент `queries` (векторы запросов) по индексу срез от начала до `50` (правая граница исключена) и взять `q`. Если условие ложно, обычный запуск завершает проверку исключением AssertionError."
        ],
        [
          "            w.writerow(['LSH',m,build,bench(run,queries),statistics.mean(recall(a,b) for a,b in zip(exact,ans)),statistics.mean(len(candidates(q)) for q in queries),statistics.mean(sum(vid[j] in set(gt[r]) for j in a)/len(a) if a else 0 for r,a in zip(rid,ans))])",
          "Выполняем запись строки CSV у `w` с аргументами список (`'LSH'`, `m` (длина шаблона либо число гиперплоскостей), `build`, вызов `bench` с аргументами `run`, `queries` (векторы запросов), вызов `statistics.mean` с аргументами выражение, которое вычисляет вызов `recall` с аргументами `a` (входной массив или вектор), `b`: пройти пары из соответствующих позиций `exact`, `ans` и взять кортеж (`a` (входной массив или вектор), `b`), вызов `statistics.mean` с аргументами выражение, которое вычисляет число элементов в вызов `candidates` с аргументами `q`: пройти `queries` (векторы запросов) и взять `q`, вызов `statistics.mean` с аргументами выражение, которое вычисляет (сумму выражение, которое вычисляет элемент `vid` по индексу `j` входит в множество из элемент `gt` (эталонная разметка вакансий) по индексу `r`: пройти `a` (входной массив или вектор) и взять `j` ÷ число элементов в `a` (входной массив или вектор)), если `a` (входной массив или вектор); иначе `0`: пройти пары из соответствующих позиций `rid`, `ans` и взять кортеж (`r`, `a` (входной массив или вектор))); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "    print('200 случайных сверок, границы, инварианты, масштаб: OK; запросов:',len(queries))",
          "Выполняем вывод на экран `'200 случайных сверок, границы, инварианты, масштаб: OK; запросов:'`, число элементов в `queries` (векторы запросов); эта строка не сохраняет отдельный возвращённый результат."
        ],
        [
          "if __name__=='__main__': main()",
          "Выполняем следующий блок, если `__name__` равно `'__main__'`. Выполняем вызов `main`; эта строка не сохраняет отдельный возвращённый результат."
        ]
      ]
    }
  ]
};
