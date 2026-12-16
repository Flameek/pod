# ITIP · LAB-08. Задачи, потоки и Future

[К оглавлению](../../README.md)

## Новые механизмы: прочитай сначала

### Поток выполнения и пул
Поток выполнения (Thread) — отдельная последовательность выполнения инструкций. Это не Stream из ЛР 7. ExecutorService управляет выполнением задач. Executors.newFixedThreadPool(2) создаёт пул максимум из двух рабочих потоков для выполнения задач; остальные задачи ждут в очереди.

### Callable, submit и Future
Callable<R> — функциональный интерфейс задачи, которая возвращает R и может выбросить Exception.
```java
Callable<Integer> task = () -> 10;
Future<Integer> future = executor.submit(task);
Integer value = future.get();
```
submit отправляет задачу и возвращает Future, не сам результат. get ждёт завершения при необходимости. ExecutionException оборачивает исключение задачи, InterruptedException означает прерывание ожидающего потока. isDone проверяет завершение, cancel(true) запрашивает отмену с прерыванием выполняющего потока; это не гарантия мгновенной остановки.

```mermaid
sequenceDiagram
participant M as Вызывающий поток
participant P as Пул
M->>P: submit A
M->>P: submit B
P-->>P: B завершается раньше A
M->>P: get A (ожидание)
P-->>M: результат A
M->>P: get B
P-->>M: результат B
```
Порядок завершения не равен порядку выдачи: в нашем коде Future хранятся и читаются в порядке отправки.

### Захват переменных лямбдой
int position = index++; создаёт отдельную локальную переменную для текущей задачи. Лямбда захватывает position, input и function. Захватываемая локальная переменная должна быть final или effectively final (не переназначаться). Поэтому нельзя просто захватить изменяемый index.

### Собственный функциональный интерфейс
@FunctionalInterface просит компилятор проверить, что интерфейс имеет один абстрактный метод. TaskFunction<T,R> принимает T, возвращает R и разрешает checked exceptions через throws Exception. function.apply(input) вызывает переданную операцию.

### Generic-методы и фабрики
public static <R> TaskResult<R> success(...) объявляет собственный параметр типа метода перед возвращаемым типом. Статический метод не может использовать параметр R экземпляра класса напрямую. success и failure — фабричные методы, создающие объект через закрытый конструктор. Objects.requireNonNull проверяет обязательное значение и бросает NullPointerException при null.

### Прерывание и жизненный цикл
Thread.currentThread().interrupt() восстанавливает флаг прерывания текущего потока после перехвата InterruptedException. finally выполняет очистку даже при исключении. shutdown прекращает приём новых задач, но позволяет ранее принятым завершиться; shutdownNow пытается прервать работающие задачи. BatchProcessor не закрывает переданный извне пул: это обязанность его владельца.

### Другие конструкции
- instanceof Error error: проверка типа и объявление переменной error в одном выражении.
- Double.isFinite: исключает NaN и бесконечности.
- CountDownLatch в тестах: счётчик для согласования потоков. await ждёт нуля, countDown уменьшает счётчик.
- FutureTask: задача, которую можно запустить через Thread и затем получить результат.
- TimeUnit.SECONDS: единица времени для ограниченного ожидания.

## Что нужно сделать
Реализовать последовательную и конкурентную обработку задач, сохранить порядок результатов и отдельные ошибки. Для частей набора данных вычислять сумму и среднее.

## Как связаны файлы
TaskFunction описывает операцию, TaskResult хранит итог задачи, BatchProcessor выполняет задачи, BatchDemo создаёт пул и демонстрирует обработку, BatchProcessorTest проверяет поведение.

Callable — задача с результатом. ExecutorService — исполнитель с пулом потоков. Future — объект будущего результата; get ждёт завершения. Конкурентность не гарантирует одновременное исполнение. Порядок завершения может отличаться от порядка отправки. Владелец пула отвечает за shutdown.

Примечание: исходники ЛР 8 взяты из прежнего POD; их соответствие отдельной ветке учебного репозитория не подтверждено.

## Общая схема

```mermaid
flowchart TD
A["Входные задачи"] --> B["ExecutorService"]
B --> C["Поток 1"]
B --> D["Поток 2"]
C --> E["Future 1"]
D --> F["Future 2"]
E --> G["Сбор в порядке входа"]
F --> G
```

## Файлы и построчный разбор

### BatchDemo.java

Владелец пула и пример с суммой и средним по частям набора данных.

```java
package edu.course.lab08;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

/** Подготовительное упражнение и обработка частей набора данных для ИСИИ. */
public final class BatchDemo {
    private BatchDemo() {}

    public record Summary(double sum, double mean) {}

    public static List<Integer> preparation() throws InterruptedException, ExecutionException {
        ExecutorService executor = Executors.newFixedThreadPool(2);
        try {
            List<Callable<Integer>> tasks = List.of(() -> 10, () -> 20, () -> 30);
            List<Future<Integer>> futures = new ArrayList<>(tasks.size());
            for (Callable<Integer> task : tasks) {
                futures.add(executor.submit(task));
            }

            List<Integer> values = new ArrayList<>(tasks.size());
            for (Future<Integer> future : futures) {
                values.add(future.get());
            }
            return values;
        } finally {
            executor.shutdown();
        }
    }

    public static Summary summarize(double[] values) {
        if (values.length == 0) {
            throw new IllegalArgumentException("Empty dataset part");
        }
        double sum = 0;
        for (double value : values) {
            if (!Double.isFinite(value)) {
                throw new IllegalArgumentException("Non-finite dataset value");
            }
            sum += value;
        }
        if (!Double.isFinite(sum)) {
            throw new IllegalArgumentException("Non-finite sum");
        }
        return new Summary(sum, sum / values.length);
    }

    public static List<TaskResult<Summary>> processParts(List<double[]> parts)
            throws InterruptedException {
        ExecutorService executor = Executors.newFixedThreadPool(2);
        try {
            return new BatchProcessor<double[], Summary>()
                    .processConcurrently(parts, BatchDemo::summarize, executor);
        } finally {
            executor.shutdown();
        }
    }

    public static void main(String[] args) throws InterruptedException, ExecutionException {
        System.out.println(preparation());
        var parts = List.of(new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9});
        for (TaskResult<Summary> result : processParts(parts)) {
            System.out.println(result.index() + " -> "
                    + (result.isSuccess() ? result.value() : result.error().getMessage()));
        }
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab08;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08. |
| 3 | `import java.util.ArrayList;` | Подключаем список на растущем массиве для использования короткого имени в файле. |
| 4 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 5 | `import java.util.concurrent.Callable;` | Подключаем описание задачи с возвращаемым значением для использования короткого имени в файле. |
| 6 | `import java.util.concurrent.ExecutionException;` | Подключаем обёртку ошибки внутри Future для использования короткого имени в файле. |
| 7 | `import java.util.concurrent.ExecutorService;` | Подключаем интерфейс исполнительного пула для использования короткого имени в файле. |
| 8 | `import java.util.concurrent.Executors;` | Подключаем фабрики пулов для использования короткого имени в файле. |
| 9 | `import java.util.concurrent.Future;` | Подключаем способ дождаться результата запущенной задачи для использования короткого имени в файле. |
| 11 | `/** Подготовительное упражнение и обработка частей набора данных для ИСИИ. */` | Комментарий для читателя. Java не выполняет этот текст. |
| 12 | `public final class BatchDemo {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 13 | `private BatchDemo() {}` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 15 | `public record Summary(double sum, double mean) {}` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 17 | `public static List<Integer> preparation() throws InterruptedException, ExecutionException {` | Отдельное упражнение: три Callable с числами 10, 20 и 30 отправляются пулу и собираются по порядку. |
| 18 | `ExecutorService executor = Executors.newFixedThreadPool(2);` | Сохраняем `Executors.newFixedThreadPool(2)` в `executor` (пул исполнения). |
| 19 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 20 | `List<Callable<Integer>> tasks = List.of(() -> 10, () -> 20, () -> 30);` | Сохраняем `List.of(() -> 10, () -> 20, () -> 30)` в `tasks`. |
| 21 | `List<Future<Integer>> futures = new ArrayList<>(tasks.size());` | Сохраняем `new ArrayList<>(tasks.size())` в `futures` (результаты, которых можно дождаться). |
| 22 | `for (Callable<Integer> task : tasks) {` | Начинаем проход: `(Callable<Integer> task : tasks)`. Тело повторяется для каждого значения или индекса. |
| 23 | `futures.add(executor.submit(task));` | Выполняем `futures.add(executor.submit(task))` в текущем блоке. |
| 24 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 26 | `List<Integer> values = new ArrayList<>(tasks.size());` | Сохраняем `new ArrayList<>(tasks.size())` в `values`. |
| 27 | `for (Future<Integer> future : futures) {` | Начинаем проход: `(Future<Integer> future : futures)`. Тело повторяется для каждого значения или индекса. |
| 28 | `values.add(future.get());` | Выполняем `values.add(future.get())` в текущем блоке. |
| 29 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 30 | `return values;` | Завершаем этот метод и возвращаем `values`. |
| 31 | `} finally {` | Выполняем этот блок при любом выходе из try, в том числе при исключении. |
| 32 | `executor.shutdown();` | Выполняем `executor.shutdown()` в текущем блоке. |
| 33 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 34 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 36 | `public static Summary summarize(double[] values) {` | Эта функция решает прикладную задачу для одного массива; способ её вызова определяется вне метода. |
| 37 | `if (values.length == 0) {` | При пустом массиве среднее невозможно вычислить, потому что знаменатель равен нулю. |
| 38 | `throw new IllegalArgumentException("Empty dataset part");` | Останавливаем обычное выполнение: `IllegalArgumentException("Empty dataset part")` описывает причину ошибки. |
| 39 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 40 | `double sum = 0;` | Накопитель суммы начинается с 0 — нейтрального элемента сложения. |
| 41 | `for (double value : values) {` | Проходим по значениям части. Следующее решение зависит только от текущего числа и накопленной суммы. |
| 42 | `if (!Double.isFinite(value)) {` | Double.isFinite отсекает NaN и бесконечности до добавления к сумме. |
| 43 | `throw new IllegalArgumentException("Non-finite dataset value");` | Останавливаем обычное выполнение: `IllegalArgumentException("Non-finite dataset value")` описывает причину ошибки. |
| 44 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 45 | `sum += value;` | Добавляем текущее значение к накопленной сумме; после прохода здесь сумма всех чисел массива. |
| 46 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 47 | `if (!Double.isFinite(sum)) {` | Даже при конечных входах сумма могла переполнить диапазон double. Проверяем её перед возвратом результата. |
| 48 | `throw new IllegalArgumentException("Non-finite sum");` | Останавливаем обычное выполнение: `IllegalArgumentException("Non-finite sum")` описывает причину ошибки. |
| 49 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 50 | `return new Summary(sum, sum / values.length);` | Упаковываем два числа в Summary. Среднее равно сумме, делённой на число элементов. |
| 51 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 53 | `public static List<TaskResult<Summary>> processParts(List<double[]> parts)` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 54 | `throws InterruptedException {` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 55 | `ExecutorService executor = Executors.newFixedThreadPool(2);` | Владелец операции создаёт пул на два рабочих потока, который будет передан процессору. |
| 56 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 57 | `return new BatchProcessor<double[], Summary>()` | Фиксируем входной тип double[] и выходной Summary для процессора. Он сможет проверить типы при компиляции. |
| 58 | `.processConcurrently(parts, BatchDemo::summarize, executor);` | Передаём массивы, функцию расчёта одной части и пул. Ссылка BatchDemo::summarize заменяет лямбду values -> summarize(values). |
| 59 | `} finally {` | Выполняем этот блок при любом выходе из try, в том числе при исключении. |
| 60 | `executor.shutdown();` | Пул создал BatchDemo, значит он же просит его завершиться. finally работает и при прерывании. |
| 61 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 62 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 64 | `public static void main(String[] args) throws InterruptedException, ExecutionException {` | Входим в метод `main`. Его параметры: String[] args. |
| 65 | `System.out.println(preparation());` | Выполняем `System.out.println(preparation())` в текущем блоке. |
| 66 | `var parts = List.of(new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9});` | Сохраняем `List.of(new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9})` в `parts`. |
| 67 | `for (TaskResult<Summary> result : processParts(parts)) {` | Начинаем проход: `(TaskResult<Summary> result : processParts(parts))`. Тело повторяется для каждого значения или индекса. |
| 68 | `System.out.println(result.index() + " -> "` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 69 | `+ (result.isSuccess() ? result.value() : result.error().getMessage()));` | Выполняем `+ (result.isSuccess() ? result.value() : result.error().getMessage()))` в текущем блоке. |
| 70 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 71 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 72 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### BatchProcessor.java

Основное решение. Последовательный вариант и пул используют одну обработку исхода отдельной задачи.

```java
package edu.course.lab08;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;

/** Выполняет независимые задачи и сохраняет порядок входа в результатах. */
public final class BatchProcessor<T, R> {

    public List<TaskResult<R>> processSequentially(
            List<T> inputs,
            TaskFunction<T, R> function) {
        List<TaskResult<R>> results = new ArrayList<>(inputs.size());
        int index = 0;
        for (T input : inputs) {
            results.add(runTask(index++, input, function));
        }
        return results;
    }

    public List<TaskResult<R>> processConcurrently(
            List<T> inputs,
            TaskFunction<T, R> function,
            ExecutorService executor) throws InterruptedException {
        List<Future<TaskResult<R>>> futures = new ArrayList<>(inputs.size());
        List<TaskResult<R>> results = new ArrayList<>(inputs.size());
        try {
            int index = 0;
            for (T input : inputs) {
                int position = index++;
                Callable<TaskResult<R>> task = () -> runTask(position, input, function);
                futures.add(executor.submit(task));
            }

            for (Future<TaskResult<R>> future : futures) {
                results.add(future.get());
            }
            return results;
        } catch (ExecutionException exception) {
            // Обычные исключения задачи уже упакованы в TaskResult.
            if (exception.getCause() instanceof Error error) {
                throw error;
            }
            throw new IllegalStateException("Unexpected task failure", exception.getCause());
        } finally {
            if (results.size() != inputs.size()) {
                for (Future<TaskResult<R>> future : futures) {
                    if (!future.isDone()) {
                        future.cancel(true);
                    }
                }
            }
        }
    }

    private TaskResult<R> runTask(int index, T input, TaskFunction<T, R> function) {
        try {
            return TaskResult.success(index, function.apply(input));
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            return TaskResult.failure(index, exception);
        } catch (Exception exception) {
            return TaskResult.failure(index, exception);
        }
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab08;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08. |
| 3 | `import java.util.ArrayList;` | Подключаем список на растущем массиве для использования короткого имени в файле. |
| 4 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 5 | `import java.util.concurrent.Callable;` | Подключаем описание задачи с возвращаемым значением для использования короткого имени в файле. |
| 6 | `import java.util.concurrent.ExecutionException;` | Подключаем обёртку ошибки внутри Future для использования короткого имени в файле. |
| 7 | `import java.util.concurrent.ExecutorService;` | Подключаем интерфейс исполнительного пула для использования короткого имени в файле. |
| 8 | `import java.util.concurrent.Future;` | Подключаем способ дождаться результата запущенной задачи для использования короткого имени в файле. |
| 10 | `/** Выполняет независимые задачи и сохраняет порядок входа в результатах. */` | Комментарий для читателя. Java не выполняет этот текст. |
| 11 | `public final class BatchProcessor<T, R> {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 13 | `public List<TaskResult<R>> processSequentially(` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 14 | `List<T> inputs,` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 15 | `TaskFunction<T, R> function) {` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 16 | `List<TaskResult<R>> results = new ArrayList<>(inputs.size());` | Выделяем список результатов с запасом под все входные элементы. У него пока размер 0; inputs.size() задаёт начальную ёмкость. |
| 17 | `int index = 0;` | Сохраняем `0` в `index`. |
| 18 | `for (T input : inputs) {` | Начинаем проход: `(T input : inputs)`. Тело повторяется для каждого значения или индекса. |
| 19 | `results.add(runTask(index++, input, function));` | Передаём текущий индекс, элемент и функцию в runTask. Постинкремент увеличивает индекс для следующей итерации. Полученный исход добавляем в список. |
| 20 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 21 | `return results;` | Завершаем этот метод и возвращаем `results`. |
| 22 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 24 | `public List<TaskResult<R>> processConcurrently(` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 25 | `List<T> inputs,` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 26 | `TaskFunction<T, R> function,` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 27 | `ExecutorService executor) throws InterruptedException {` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 28 | `List<Future<TaskResult<R>>> futures = new ArrayList<>(inputs.size());` | Сохраняем `new ArrayList<>(inputs.size())` в `futures` (результаты, которых можно дождаться). |
| 29 | `List<TaskResult<R>> results = new ArrayList<>(inputs.size());` | Выделяем список результатов с запасом под все входные элементы. У него пока размер 0; inputs.size() задаёт начальную ёмкость. |
| 30 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 31 | `int index = 0;` | Сохраняем `0` в `index`. |
| 32 | `for (T input : inputs) {` | Начинаем проход: `(T input : inputs)`. Тело повторяется для каждого значения или индекса. |
| 33 | `int position = index++;` | Фиксируем индекс текущего элемента в отдельной локальной переменной position. Лямбда на следующей строке запомнит именно это значение. |
| 34 | `Callable<TaskResult<R>> task = () -> runTask(position, input, function);` | Создаём описание работы без запуска. Когда пул вызовет Callable, тот вернёт TaskResult для захваченной позиции. |
| 35 | `futures.add(executor.submit(task));` | Отправляем задачу в пул и сохраняем Future в том же порядке, что у inputs. Рабочий поток может начать задачу сразу после отправки. |
| 36 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 38 | `for (Future<TaskResult<R>> future : futures) {` | Начинаем проход: `(Future<TaskResult<R>> future : futures)`. Тело повторяется для каждого значения или индекса. |
| 39 | `results.add(future.get());` | Читаем очередной Future и добавляем результат. Если вычисление не готово, get ждёт; готовые последующие задачи могут уже лежать в памяти. |
| 40 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 41 | `return results;` | Завершаем этот метод и возвращаем `results`. |
| 42 | `} catch (ExecutionException exception) {` | Обрабатываем только исключение указанного типа из связанного блока try. |
| 43 | `// Обычные исключения задачи уже упакованы в TaskResult.` | Комментарий для читателя. Java не выполняет этот текст. |
| 44 | `if (exception.getCause() instanceof Error error) {` | Выполняем следующий блок только при условии `(exception.getCause() instanceof Error error)`. |
| 45 | `throw error;` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 46 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 47 | `throw new IllegalStateException("Unexpected task failure", exception.getCause());` | Останавливаем обычное выполнение: `IllegalStateException("Unexpected task failure", exception.getCause())` описывает причину ошибки. |
| 48 | `} finally {` | Выполняем этот блок при любом выходе из try, в том числе при исключении. |
| 49 | `if (results.size() != inputs.size()) {` | Сбор неполный, например клиента прервали или пул отклонил задачу. Ниже пытаемся отменить незаконченные futures. |
| 50 | `for (Future<TaskResult<R>> future : futures) {` | Начинаем проход: `(Future<TaskResult<R>> future : futures)`. Тело повторяется для каждого значения или индекса. |
| 51 | `if (!future.isDone()) {` | Выполняем следующий блок только при условии `(!future.isDone())`. |
| 52 | `future.cancel(true);` | Просим отменить задачу. Если она уже работает, true разрешает послать рабочему потоку прерывание; остановка зависит от реакции кода. |
| 53 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 54 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 55 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 56 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 57 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 59 | `private TaskResult<R> runTask(int index, T input, TaskFunction<T, R> function) {` | Общий шаг для обоих вариантов. Возвращаем значение либо оборачиваем прикладное исключение в TaskResult с исходным индексом. |
| 60 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 61 | `return TaskResult.success(index, function.apply(input));` | Пробуем прикладную функцию. При успехе сохраняем индекс и результат; при исключении передаём управление в catch ниже. |
| 62 | `} catch (InterruptedException exception) {` | Обрабатываем только исключение указанного типа из связанного блока try. |
| 63 | `Thread.currentThread().interrupt();` | Восстанавливаем флаг прерывания текущего потока после того, как поймали InterruptedException самой прикладной задачи. |
| 64 | `return TaskResult.failure(index, exception);` | Завершаем этот метод и возвращаем `TaskResult.failure(index, exception)`. |
| 65 | `} catch (Exception exception) {` | Обрабатываем только исключение указанного типа из связанного блока try. |
| 66 | `return TaskResult.failure(index, exception);` | Завершаем этот метод и возвращаем `TaskResult.failure(index, exception)`. |
| 67 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 68 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 69 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### TaskFunction.java

Интерфейс задачи: получить элемент T, вернуть значение R или выбросить исключение.

```java
package edu.course.lab08;

@FunctionalInterface
public interface TaskFunction<T, R> {
    R apply(T input) throws Exception;
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab08;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08. |
| 3 | `@FunctionalInterface` | Компилятор проверяет наличие ровно одного абстрактного метода, чтобы интерфейс подходил для лямбды. |
| 4 | `public interface TaskFunction<T, R> {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 5 | `R apply(T input) throws Exception;` | Выполняем `R apply(T input) throws Exception` в текущем блоке. |
| 6 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### TaskResult.java

Объект одного исхода: индекс, значение либо исключение.

```java
package edu.course.lab08;

import java.util.Objects;

/** Результат одного элемента входного списка. */
public final class TaskResult<R> {
    private final int index;
    private final R value;
    private final Exception error;

    private TaskResult(int index, R value, Exception error) {
        if (index < 0) {
            throw new IllegalArgumentException("index must be non-negative");
        }
        this.index = index;
        this.value = value;
        this.error = error;
    }

    public static <R> TaskResult<R> success(int index, R value) {
        return new TaskResult<>(index, value, null);
    }

    public static <R> TaskResult<R> failure(int index, Exception error) {
        return new TaskResult<>(index, null, Objects.requireNonNull(error, "error"));
    }

    public int index() {
        return index;
    }

    public R value() {
        return value;
    }

    public Exception error() {
        return error;
    }

    public boolean isSuccess() {
        return error == null;
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab08;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08. |
| 3 | `import java.util.Objects;` | Подключаем проверки обычных ссылок для использования короткого имени в файле. |
| 5 | `/** Результат одного элемента входного списка. */` | Комментарий для читателя. Java не выполняет этот текст. |
| 6 | `public final class TaskResult<R> {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 7 | `private final int index;` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 8 | `private final R value;` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 9 | `private final Exception error;` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 11 | `private TaskResult(int index, R value, Exception error) {` | Входим в метод `TaskResult`. Его параметры: int index, R value, Exception error. |
| 12 | `if (index < 0) {` | Выполняем следующий блок только при условии `(index < 0)`. |
| 13 | `throw new IllegalArgumentException("index must be non-negative");` | Останавливаем обычное выполнение: `IllegalArgumentException("index must be non-negative")` описывает причину ошибки. |
| 14 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 15 | `this.index = index;` | Сохраняем `index` в `this.index`. |
| 16 | `this.value = value;` | Сохраняем `value` в `this.value`. |
| 17 | `this.error = error;` | Сохраняем `error` в `this.error`. |
| 18 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 20 | `public static <R> TaskResult<R> success(int index, R value) {` | Входим в метод `success`. Его параметры: int index, R value. |
| 21 | `return new TaskResult<>(index, value, null);` | Создаём успешную запись: значение может быть любым R, поле ошибки пустое. |
| 22 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 24 | `public static <R> TaskResult<R> failure(int index, Exception error) {` | Входим в метод `failure`. Его параметры: int index, Exception error. |
| 25 | `return new TaskResult<>(index, null, Objects.requireNonNull(error, "error"));` | Создаём запись об ошибке. Проверка requireNonNull не позволяет замаскировать ошибку пустой ссылкой. |
| 26 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 28 | `public int index() {` | Строим индекс LSH: каждый ключ-подпись хранит список индексов вакансий, получивших эту подпись. |
| 29 | `return index;` | Завершаем этот метод и возвращаем `index`. |
| 30 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 32 | `public R value() {` | Входим в метод `value`. Аргументы не требуются. |
| 33 | `return value;` | Завершаем этот метод и возвращаем `value`. |
| 34 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 36 | `public Exception error() {` | Входим в метод `error`. Аргументы не требуются. |
| 37 | `return error;` | Завершаем этот метод и возвращаем `error`. |
| 38 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 40 | `public boolean isSuccess() {` | Входим в метод `isSuccess`. Аргументы не требуются. |
| 41 | `return error == null;` | Успех определяется отсутствием исключения. Даже допустимое значение null не путается с ошибкой. |
| 42 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 43 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |



### BatchProcessorTest.java



```java
package edu.course.lab08;

import java.io.IOException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.FutureTask;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class BatchProcessorTest {
    private final BatchProcessor<Integer, Integer> processor = new BatchProcessor<>();

    @Test
    void preparationReturnsSubmissionOrder() throws Exception {
        assertEquals(List.of(10, 20, 30), BatchDemo.preparation());
    }

    @Test
    void emptyInputDoesNotCallFunction() throws Exception {
        var executor = Executors.newSingleThreadExecutor();
        try {
            TaskFunction<Integer, Integer> unexpected = value -> fail("No task expected");
            assertTrue(processor.processSequentially(List.of(), unexpected).isEmpty());
            assertTrue(processor.processConcurrently(List.of(), unexpected, executor).isEmpty());
        } finally {
            executor.shutdown();
        }
        assertTrue(executor.isShutdown());
    }

    @Test
    void bothModesKeepSuccessesAndInputsOnFailure() throws Exception {
        var input = new ArrayList<>(List.of(3, -1, 2));
        var error = new IOException("part failed");
        TaskFunction<Integer, Integer> task = value -> {
            if (value < 0) {
                throw error;
            }
            return value * 10;
        };
        var executor = Executors.newFixedThreadPool(2);
        try {
            var sequential = processor.processSequentially(input, task);
            var concurrent = processor.processConcurrently(input, task, executor);
            for (var results : List.of(sequential, concurrent)) {
                assertEquals(List.of(0, 1, 2), results.stream().map(TaskResult::index).toList());
                assertTrue(results.get(0).isSuccess());
                assertEquals(30, results.get(0).value());
                assertFalse(results.get(1).isSuccess());
                assertSame(error, results.get(1).error());
                assertEquals(20, results.get(2).value());
            }
            assertEquals(List.of(3, -1, 2), input);
            assertFalse(executor.isShutdown());
            assertEquals(42, executor.submit(() -> 42).get(5, TimeUnit.SECONDS));
        } finally {
            executor.shutdown();
        }
        assertTrue(executor.awaitTermination(5, TimeUnit.SECONDS));
    }

    @Test
    void preservesInputOrderWhenSecondFutureCompletesFirst() throws Exception {
        var secondFinished = new CountDownLatch(1);
        // Первая задача ждёт. Первый afterExecute поэтому принадлежит второй.
        var executor = new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS, new LinkedBlockingQueue<>()) {
            @Override
            protected void afterExecute(Runnable task, Throwable failure) {
                secondFinished.countDown();
            }
        };
        try {
            var results = processor.processConcurrently(List.of(10, 20), value -> {
                if (value == 10 && !secondFinished.await(5, TimeUnit.SECONDS)) {
                    throw new IllegalStateException("Second task did not finish");
                }
                return value;
            }, executor);
            assertTrue(results.stream().allMatch(TaskResult::isSuccess));
            assertEquals(List.of(10, 20), results.stream().map(TaskResult::value).toList());
        } finally {
            executor.shutdownNow();
        }
    }

    @Test
    void interruptionReachesCallerAndCancelsRunningTask() {
        assertTimeoutPreemptively(Duration.ofSeconds(10), () -> {
            var running = new CountDownLatch(1);
            var cancelled = new CountDownLatch(1);
            var release = new CountDownLatch(1);
            var executor = Executors.newSingleThreadExecutor();
            var waiter = new FutureTask<Void>(() -> {
                assertThrows(InterruptedException.class, () ->
                        processor.processConcurrently(List.of(1), value -> {
                            running.countDown();
                            try {
                                release.await();
                            } catch (InterruptedException exception) {
                                cancelled.countDown();
                                throw exception;
                            }
                            return value;
                        }, executor));
                return null;
            });
            var caller = new Thread(waiter);
            caller.start();
            try {
                assertTrue(running.await(3, TimeUnit.SECONDS));
                caller.interrupt();
                waiter.get(3, TimeUnit.SECONDS);
                assertTrue(cancelled.await(3, TimeUnit.SECONDS));
                assertFalse(executor.isShutdown());
            } finally {
                release.countDown();
                executor.shutdownNow();
            }
        });
    }

    @Test
    void dataPartsProduceSumsMeansAndLocalErrors() throws InterruptedException {
        var results = BatchDemo.processParts(List.of(
                new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9}));
        assertEquals(new BatchDemo.Summary(6, 3), results.get(0).value());
        assertInstanceOf(IllegalArgumentException.class, results.get(1).error());
        assertEquals(new BatchDemo.Summary(6, 2), results.get(2).value());
        assertThrows(IllegalArgumentException.class, () -> BatchDemo.summarize(new double[]{Double.NaN}));
    }
}
```

| № | Код | Что происходит |
| --- | --- | --- |
| 1 | `package edu.course.lab08;` | Указывает пакет Java. Полное имя классов этого файла начинается с edu.course.lab08. |
| 3 | `import java.io.IOException;` | Подключаем `java.io.IOException` для использования короткого имени в файле. |
| 4 | `import java.time.Duration;` | Подключаем `java.time.Duration` для использования короткого имени в файле. |
| 5 | `import java.util.ArrayList;` | Подключаем список на растущем массиве для использования короткого имени в файле. |
| 6 | `import java.util.List;` | Подключаем интерфейс упорядоченного списка Java для использования короткого имени в файле. |
| 7 | `import java.util.concurrent.CountDownLatch;` | Подключаем защёлку, позволяющую дождаться события в другом потоке для использования короткого имени в файле. |
| 8 | `import java.util.concurrent.Executors;` | Подключаем фабрики пулов для использования короткого имени в файле. |
| 9 | `import java.util.concurrent.FutureTask;` | Подключаем `java.util.concurrent.FutureTask` для использования короткого имени в файле. |
| 10 | `import java.util.concurrent.LinkedBlockingQueue;` | Подключаем `java.util.concurrent.LinkedBlockingQueue` для использования короткого имени в файле. |
| 11 | `import java.util.concurrent.ThreadPoolExecutor;` | Подключаем настраиваемый пул с возможностью наблюдать завершение задачи для использования короткого имени в файле. |
| 12 | `import java.util.concurrent.TimeUnit;` | Подключаем единицы времени у таймаутов для использования короткого имени в файле. |
| 13 | `import org.junit.jupiter.api.Test;` | Подключаем аннотацию тестов JUnit для использования короткого имени в файле. |
| 15 | `import static org.junit.jupiter.api.Assertions.*;` | Подключаем `static org.junit.jupiter.api.Assertions.*` для использования короткого имени в файле. |
| 17 | `class BatchProcessorTest {` | Объявляем новый тип. Модификаторы задают доступ, параметры типа и ограничения использования. |
| 18 | `private final BatchProcessor<Integer, Integer> processor = new BatchProcessor<>();` | Сохраняем `new BatchProcessor<>()` в `processor`. Ссылка или значение объявлены final и после присваивания не меняются. |
| 20 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 21 | `void preparationReturnsSubmissionOrder() throws Exception {` | Входим в метод `preparationReturnsSubmissionOrder`. Аргументы не требуются. |
| 22 | `assertEquals(List.of(10, 20, 30), BatchDemo.preparation());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 23 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 25 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 26 | `void emptyInputDoesNotCallFunction() throws Exception {` | Входим в метод `emptyInputDoesNotCallFunction`. Аргументы не требуются. |
| 27 | `var executor = Executors.newSingleThreadExecutor();` | Сохраняем `Executors.newSingleThreadExecutor()` в `executor` (пул исполнения). |
| 28 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 29 | `TaskFunction<Integer, Integer> unexpected = value -> fail("No task expected");` | Сохраняем `value -> fail("No task expected")` в `unexpected`. |
| 30 | `assertTrue(processor.processSequentially(List.of(), unexpected).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 31 | `assertTrue(processor.processConcurrently(List.of(), unexpected, executor).isEmpty());` | Тест проходит эту строку только если выражение истинно. |
| 32 | `} finally {` | Выполняем этот блок при любом выходе из try, в том числе при исключении. |
| 33 | `executor.shutdown();` | Выполняем `executor.shutdown()` в текущем блоке. |
| 34 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 35 | `assertTrue(executor.isShutdown());` | Тест проходит эту строку только если выражение истинно. |
| 36 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 38 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 39 | `void bothModesKeepSuccessesAndInputsOnFailure() throws Exception {` | Входим в метод `bothModesKeepSuccessesAndInputsOnFailure`. Аргументы не требуются. |
| 40 | `var input = new ArrayList<>(List.of(3, -1, 2));` | Сохраняем `new ArrayList<>(List.of(3, -1, 2))` в `input`. |
| 41 | `var error = new IOException("part failed");` | Сохраняем `new IOException("part failed")` в `error`. |
| 42 | `TaskFunction<Integer, Integer> task = value -> {` | Сохраняем `value -> {` в `task`. |
| 43 | `if (value < 0) {` | Выполняем следующий блок только при условии `(value < 0)`. |
| 44 | `throw error;` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 45 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 46 | `return value * 10;` | Завершаем этот метод и возвращаем `value * 10`. |
| 47 | `};` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 48 | `var executor = Executors.newFixedThreadPool(2);` | Сохраняем `Executors.newFixedThreadPool(2)` в `executor` (пул исполнения). |
| 49 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 50 | `var sequential = processor.processSequentially(input, task);` | Сохраняем `processor.processSequentially(input, task)` в `sequential`. |
| 51 | `var concurrent = processor.processConcurrently(input, task, executor);` | Сохраняем `processor.processConcurrently(input, task, executor)` в `concurrent`. |
| 52 | `for (var results : List.of(sequential, concurrent)) {` | Начинаем проход: `(var results : List.of(sequential, concurrent))`. Тело повторяется для каждого значения или индекса. |
| 53 | `assertEquals(List.of(0, 1, 2), results.stream().map(TaskResult::index).toList());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 54 | `assertTrue(results.get(0).isSuccess());` | Тест проходит эту строку только если выражение истинно. |
| 55 | `assertEquals(30, results.get(0).value());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 56 | `assertFalse(results.get(1).isSuccess());` | Тест проходит эту строку только если выражение ложно. |
| 57 | `assertSame(error, results.get(1).error());` | Проверяем, что обе ссылки указывают на один и тот же объект. |
| 58 | `assertEquals(20, results.get(2).value());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 59 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 60 | `assertEquals(List.of(3, -1, 2), input);` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 61 | `assertFalse(executor.isShutdown());` | Тест проходит эту строку только если выражение ложно. |
| 62 | `assertEquals(42, executor.submit(() -> 42).get(5, TimeUnit.SECONDS));` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 63 | `} finally {` | Выполняем этот блок при любом выходе из try, в том числе при исключении. |
| 64 | `executor.shutdown();` | Выполняем `executor.shutdown()` в текущем блоке. |
| 65 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 66 | `assertTrue(executor.awaitTermination(5, TimeUnit.SECONDS));` | Тест проходит эту строку только если выражение истинно. |
| 67 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 69 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 70 | `void preservesInputOrderWhenSecondFutureCompletesFirst() throws Exception {` | Входим в метод `preservesInputOrderWhenSecondFutureCompletesFirst`. Аргументы не требуются. |
| 71 | `var secondFinished = new CountDownLatch(1);` | Сохраняем `new CountDownLatch(1)` в `secondFinished`. |
| 72 | `// Первая задача ждёт. Первый afterExecute поэтому принадлежит второй.` | Комментарий для читателя. Java не выполняет этот текст. |
| 73 | `var executor = new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS, new LinkedBlockingQueue<>()) {` | Сохраняем `new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS, new LinkedBlockingQueue<>()) {` в `executor` (пул исполнения). |
| 74 | `@Override` | Компилятор проверяет, что метод действительно переопределяет объявленный контракт. |
| 75 | `protected void afterExecute(Runnable task, Throwable failure) {` | Входим в метод `afterExecute`. Его параметры: Runnable task, Throwable failure. |
| 76 | `secondFinished.countDown();` | Выполняем `secondFinished.countDown()` в текущем блоке. |
| 77 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 78 | `};` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 79 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 80 | `var results = processor.processConcurrently(List.of(10, 20), value -> {` | Сохраняем `processor.processConcurrently(List.of(10, 20), value -> {` в `results`. |
| 81 | `if (value == 10 && !secondFinished.await(5, TimeUnit.SECONDS)) {` | Выполняем следующий блок только при условии `(value == 10 && !secondFinished.await(5, TimeUnit.SECONDS))`. |
| 82 | `throw new IllegalStateException("Second task did not finish");` | Останавливаем обычное выполнение: `IllegalStateException("Second task did not finish")` описывает причину ошибки. |
| 83 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 84 | `return value;` | Завершаем этот метод и возвращаем `value`. |
| 85 | `}, executor);` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 86 | `assertTrue(results.stream().allMatch(TaskResult::isSuccess));` | Тест проходит эту строку только если выражение истинно. |
| 87 | `assertEquals(List.of(10, 20), results.stream().map(TaskResult::value).toList());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 88 | `} finally {` | Выполняем этот блок при любом выходе из try, в том числе при исключении. |
| 89 | `executor.shutdownNow();` | Выполняем `executor.shutdownNow()` в текущем блоке. |
| 90 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 91 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 93 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 94 | `void interruptionReachesCallerAndCancelsRunningTask() {` | Входим в метод `interruptionReachesCallerAndCancelsRunningTask`. Аргументы не требуются. |
| 95 | `assertTimeoutPreemptively(Duration.ofSeconds(10), () -> {` | JUnit ограничивает время проверки, чтобы зависание завершилось ошибкой. |
| 96 | `var running = new CountDownLatch(1);` | Сохраняем `new CountDownLatch(1)` в `running`. |
| 97 | `var cancelled = new CountDownLatch(1);` | Сохраняем `new CountDownLatch(1)` в `cancelled`. |
| 98 | `var release = new CountDownLatch(1);` | Сохраняем `new CountDownLatch(1)` в `release`. |
| 99 | `var executor = Executors.newSingleThreadExecutor();` | Сохраняем `Executors.newSingleThreadExecutor()` в `executor` (пул исполнения). |
| 100 | `var waiter = new FutureTask<Void>(() -> {` | Сохраняем `new FutureTask<Void>(() -> {` в `waiter`. |
| 101 | `assertThrows(InterruptedException.class, () ->` | JUnit выполняет переданную лямбду и ожидает исключение заданного типа. |
| 102 | `processor.processConcurrently(List.of(1), value -> {` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 103 | `running.countDown();` | Выполняем `running.countDown()` в текущем блоке. |
| 104 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 105 | `release.await();` | Выполняем `release.await()` в текущем блоке. |
| 106 | `} catch (InterruptedException exception) {` | Обрабатываем только исключение указанного типа из связанного блока try. |
| 107 | `cancelled.countDown();` | Выполняем `cancelled.countDown()` в текущем блоке. |
| 108 | `throw exception;` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 109 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 110 | `return value;` | Завершаем этот метод и возвращаем `value`. |
| 111 | `}, executor));` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 112 | `return null;` | Завершаем этот метод и возвращаем `null`. |
| 113 | `});` | Закрываем вызов или вложенную лямбду; её значения передаются во внешний вызов. |
| 114 | `var caller = new Thread(waiter);` | Сохраняем `new Thread(waiter)` в `caller`. |
| 115 | `caller.start();` | Выполняем `caller.start()` в текущем блоке. |
| 116 | `try {` | Выполняем защищённый блок; следующие catch/finally определяют обработку ошибки и очистку. |
| 117 | `assertTrue(running.await(3, TimeUnit.SECONDS));` | Тест проходит эту строку только если выражение истинно. |
| 118 | `caller.interrupt();` | Выполняем `caller.interrupt()` в текущем блоке. |
| 119 | `waiter.get(3, TimeUnit.SECONDS);` | Выполняем `waiter.get(3, TimeUnit.SECONDS)` в текущем блоке. |
| 120 | `assertTrue(cancelled.await(3, TimeUnit.SECONDS));` | Тест проходит эту строку только если выражение истинно. |
| 121 | `assertFalse(executor.isShutdown());` | Тест проходит эту строку только если выражение ложно. |
| 122 | `} finally {` | Выполняем этот блок при любом выходе из try, в том числе при исключении. |
| 123 | `release.countDown();` | Выполняем `release.countDown()` в текущем блоке. |
| 124 | `executor.shutdownNow();` | Выполняем `executor.shutdownNow()` в текущем блоке. |
| 125 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 126 | `});` | Закрываем вызов или вложенную лямбду; её значения передаются во внешний вызов. |
| 127 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 129 | `@Test` | JUnit запускает следующий метод как отдельный тест. |
| 130 | `void dataPartsProduceSumsMeansAndLocalErrors() throws InterruptedException {` | Входим в метод `dataPartsProduceSumsMeansAndLocalErrors`. Аргументы не требуются. |
| 131 | `var results = BatchDemo.processParts(List.of(` | Сохраняем `BatchDemo.processParts(List.of(` в `results`. |
| 132 | `new double[]{2, 4}, new double[]{}, new double[]{-3, 0, 9}));` | Продолжение объявления, списка параметров или выражения выше; Java читает его вместе с соседними строками. |
| 133 | `assertEquals(new BatchDemo.Summary(6, 3), results.get(0).value());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 134 | `assertInstanceOf(IllegalArgumentException.class, results.get(1).error());` | Проверяем тип полученного объекта. |
| 135 | `assertEquals(new BatchDemo.Summary(6, 2), results.get(2).value());` | JUnit сравнивает ожидаемое значение (первый аргумент) с фактическим (второй). |
| 136 | `assertThrows(IllegalArgumentException.class, () -> BatchDemo.summarize(new double[]{Double.NaN}));` | JUnit выполняет переданную лямбду и ожидает исключение заданного типа. |
| 137 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |
| 138 | `}` | Закрываем ближайший открытый блок. Локальные имена из него дальше недоступны. |


## Тесты коротко
BatchProcessorTest проверяет порядок результатов, пустой вход, локальные ошибки, завершение задач в другом порядке, прерывание и отмену, вычисление сумм и средних. Это проверки поведения, а не доказательство ускорения.

## Исходные материалы

- [lab08-concurrency.md](https://github.com/Flameek/java-labs-flameek/blob/main/assignments/lab08-concurrency.md)
