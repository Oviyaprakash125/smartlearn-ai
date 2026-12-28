/* deep-core.js - Detailed, beginner-friendly lesson explanations for Java, DBMS, Python and OS.
   Each entry matches LESSONS_BY[course][index] in js/data.js exactly.
   Format: {expl, concepts:[[heading, paragraph],...], example:[code/calculation, walkthrough], mistakes:[...], sources:[[label, url],...]} */
const DEEP = {};

DEEP.java = [
  {
    expl: 'Java is a general-purpose, object-oriented language whose programs do not run directly on your CPU. The javac compiler turns your .java source file into platform-independent bytecode (.class), and the Java Virtual Machine (JVM) interprets or just-in-time compiles that bytecode on Windows, Linux or macOS. That is why Java is called "write once, run anywhere", and why almost every large placement-driven backend and Android codebase still has Java in it.',
    concepts: [
      ['JDK, JRE and JVM', 'The JDK (Java Development Kit) contains the compiler and tools you need to write Java. The JRE (Java Runtime Environment) contains the libraries and the JVM needed to run a compiled program. The JVM is the virtual machine that loads classes, manages memory (garbage collection) and executes bytecode.'],
      ['Compilation and execution', 'You write public class Hello in Hello.java, run javac Hello.java to produce Hello.class, then run java Hello. The java launcher starts a JVM process, loads the class, finds public static void main(String[] args) and begins execution there. There is no separate link step like in C/C++.'],
      ['Strong typing and OOP', 'Every variable in Java has a fixed compile-time type, so the compiler catches type mistakes before the program runs. Everything except primitive values is represented as objects that belong to classes, which lets you model real-world entities such as Student, Account or Order cleanly.'],
      ['Why placements test Java', 'Interviewers use Java to check OOP fundamentals, memory/model understanding, collections, exception handling and multithreading. The same concepts transfer directly to Kotlin, C# and Scala.']
    ],
    example: ['public class Hello {\n  public static void main(String[] args) {\n    System.out.println("Hello Java");\n  }\n}', 'Save as Hello.java. "public class Hello" must match the filename. "public static void main" is the JVM entry point: public so the JVM can call it, static so no object is needed first, void because it returns nothing, and String[] args carries command-line arguments. System.out.println prints a line and flushes output.'],
    mistakes: ['Naming the file Main.java while declaring "public class Hello" — javac rejects a mismatch between public class name and filename.', 'Forgetting static on main() — the compiler accepts the method but the JVM reports "Main method not found in class".'],
    sources: [['Oracle Java Tutorials: Getting Started', 'https://docs.oracle.com/javase/tutorial/getStarted/'], ['freeCodeCamp: Learn Java', 'https://www.freecodecamp.org/learn/'], ['GeeksforGeeks: Java Fundamentals', 'https://www.geeksforgeeks.org/java/']]
  },
  {
    expl: 'Object-Oriented Programming (OOP) organises code around objects that bundle state (fields) and behaviour (methods). Instead of writing one long procedural script, you model the problem as collaborating objects. Java has four pillars — encapsulation, inheritance, polymorphism and abstraction — and interviewers expect you to explain each with a concrete example, not just a definition.',
    concepts: [
      ['Class and Object', 'A class is a blueprint describing what fields and methods its objects will have; an object is one concrete instance allocated on the heap with new. For example, Car is a class, while "myRedCar" and "yourBlueCar" are distinct objects with their own field values.'],
      ['Encapsulation', 'Keep fields private and expose controlled access through public getters and setters. This protects invariants: a BankAccount setter can reject a negative balance, so invalid state cannot be created from outside the class.'],
      ['Inheritance', 'A subclass uses extends to reuse and specialise a superclass (Dog extends Animal). Java supports single class inheritance to avoid the diamond problem, but a class can implement multiple interfaces to inherit multiple types.'],
      ['Polymorphism', 'One interface, many implementations. Overloading (same name, different parameter list) is resolved at compile time; overriding (subclass replaces a parent method) is resolved at runtime via dynamic dispatch, so Animal a = new Dog(); a.speak(); calls Dog.speak().'],
      ['Abstraction', 'Show only what an object does, hide how it does it. An abstract class can mix abstract methods with implemented ones; an interface declares a contract (and since Java 8 may include default methods). Prefer interfaces when unrelated classes must share a capability.']
    ],
    example: ['abstract class Shape { abstract double area(); }\nclass Circle extends Shape {\n  double r;\n  Circle(double r){ this.r = r; }\n  public double area(){ return Math.PI * r * r; }\n}\nShape s = new Circle(2);  // runtime dispatch to Circle.area()', 'Shape promises an area() method without deciding the formula. Circle supplies the formula. Assigning a Circle to a Shape variable is called upcasting, and calling s.area() at runtime picks Circle.area() — that is overriding in action.'],
    mistakes: ['Confusing overloading (compile-time, same class, different signature) with overriding (runtime, subclass, same signature).', 'Making fields public "for convenience" — this breaks encapsulation and makes it impossible to validate changes later.'],
    sources: [['Oracle Java Tutorials: Object-Oriented Programming', 'https://docs.oracle.com/javase/tutorial/java/concepts/'], ['GeeksforGeeks: OOPs Concepts in Java', 'https://www.geeksforgeeks.org/object-oriented-programming-in-java/'], ['freeCodeCamp: OOP Explained', 'https://www.freecodecamp.org/news/object-oriented-programming-concepts/']]
  },
  {
    expl: 'An exception is an event that disrupts normal instruction flow — dividing by zero, opening a missing file, or indexing past an array. Java uses try/catch/finally to handle failures explicitly instead of silently crashing, which forces you to think about error paths. Understanding the exception hierarchy is a frequent interview topic.',
    concepts: [
      ['Throwable hierarchy', 'Throwable has two main branches: Error (serious JVM problems like OutOfMemoryError, usually not caught) and Exception. Exceptions split into checked exceptions (compiler forces you to handle or declare them, e.g. IOException) and unchecked RuntimeException (e.g. NullPointerException, ArithmeticException).'],
      ['try, catch, finally', 'Put risky code in try, handle a matching type in catch, and put cleanup in finally. finally runs whether or not an exception occurred, making it suitable for releasing locks or connections; try-with-resources is the modern replacement for closing streams.'],
      ['throw vs throws', 'throw actually raises an exception object inside a method (throw new IllegalArgumentException("...")). throws is a declaration on a method signature telling callers which checked exceptions it may propagate.'],
      ['Custom exceptions', 'Extend Exception for a checked domain error (InsufficientFundsException) or RuntimeException for a programming/validation error. Give it a clear message and, when wrapping another failure, pass the original as cause.']
    ],
    example: ['try {\n  int x = 10 / 0;\n} catch (ArithmeticException e) {\n  System.out.println("Cannot divide by zero: " + e.getMessage());\n} finally {\n  System.out.println("Cleanup always runs");\n}', '10 / 0 throws ArithmeticException, so control jumps straight to catch, skipping the rest of try. The finally block then executes regardless. Catching the specific subclass instead of generic Exception keeps unexpected bugs visible.'],
    mistakes: ['Writing an empty catch block that swallows the error — you hide failures and make debugging nearly impossible.', 'Using finally with a return statement, which overrides the return value from try and masks exceptions.'],
    sources: [['Oracle Java Tutorials: Exceptions', 'https://docs.oracle.com/javase/tutorial/essential/exceptions/'], ['GeeksforGeeks: Exception Handling in Java', 'https://www.geeksforgeeks.org/exception-handling-in-java/'], ['Baeldung: Java Exceptions Guide', 'https://www.baeldung.com/java-exceptions']]
  },
  {
    expl: 'The Collections Framework is a ready-made set of data structures and algorithms in java.util. Instead of writing your own dynamic array or hash map, you pick a collection that matches your access pattern. Knowing List vs Set vs Map and their time complexities is one of the highest-return topics for both coding rounds and interviews.',
    concepts: [
      ['List', 'An ordered sequence that allows duplicates. ArrayList uses a resizable array: O(1) random access by index, O(n) insertion in the middle. LinkedList stores nodes: O(1) insert at ends, O(n) access by index. Use ArrayList by default.'],
      ['Set', 'A collection with no duplicates. HashSet uses a hash table and gives average O(1) add/contains but no order; LinkedHashSet preserves insertion order; TreeSet keeps elements sorted in O(log n) using a balanced tree.'],
      ['Map', 'Stores key-value pairs. HashMap gives average O(1) lookup, LinkedHashMap keeps insertion order, and TreeMap keeps keys sorted. Keys should be immutable so their hashCode does not change while stored.'],
      ['Iterator and generics', 'An Iterator traverses any collection safely and can remove elements during iteration; fail-fast iterators throw ConcurrentModificationException if the collection is structurally changed elsewhere. Generics like List<String> give compile-time type safety.'],
      ['Legacy vs modern', 'Avoid Vector and Hashtable (synchronized by default, slower). Prefer ArrayList, HashMap, and immutable List.of(...) / Map.of(...) for fixed data.']
    ],
    example: ['List<String> names = new ArrayList<>(List.of("Asha", "Ravi"));\nMap<String, Integer> marks = new HashMap<>();\nmarks.put("Asha", 92);\nSystem.out.println(marks.getOrDefault("Ravi", 0));\nfor (String n : names) System.out.println(n.toUpperCase());', 'ArrayList keeps insertion order and lets you iterate with an enhanced for-loop. HashMap maps a key to a value; getOrDefault avoids a NullPointerException when a key is missing. Choosing HashSet for "contains?" checks turns an O(n) linear scan into O(1).'],
    mistakes: ['Using a HashSet for objects whose hashCode() was not overridden — duplicate logical objects will both be stored.', 'Calling list.remove(i) inside an enhanced for-loop; use an Iterator or remove in a reverse-indexed loop instead.'],
    sources: [['Oracle Java Tutorials: Collections', 'https://docs.oracle.com/javase/tutorial/collections/'], ['GeeksforGeeks: Java Collections Framework', 'https://www.geeksforgeeks.org/java-collections-framework/'], ['Baeldung: Java Collections Guide', 'https://www.baeldung.com/java-collections']]
  },
  {
    expl: 'Variables are named storage locations, and a data type tells the compiler how much memory to reserve and which operations are legal. Java has 8 primitive types (4 integer, 2 floating-point, 1 character, 1 boolean) plus reference types such as String, arrays and classes. Getting types, literals and conversion right prevents a large class of silent bugs.',
    concepts: [
      ['The 8 primitives', 'byte (1 byte), short (2), int (4), long (8), float (4), double (8), char (2, Unicode), boolean (true/false). int is the default for integer literals; double is the default for decimal literals. Use long for timestamps and big counts, double for most decimals, BigDecimal for money.'],
      ['Reference types and the heap', 'String and class variables hold references (addresses), not the object itself. Two references can point to the same object, so mutating through one is visible through the other. Primitives are compared with ==, while strings must be compared with .equals().'],
      ['Type conversion', 'Widening (int → long → float → double) happens automatically because no precision is lost. Narrowing (double → int) requires an explicit cast and truncates the fractional part. 10 / 3 performs integer division and yields 3; 10.0 / 3 yields 3.333…'],
      ['Constants and var', 'final makes a variable assignable only once (a constant by convention written in UPPER_SNAKE_CASE). Java 10+ var infers the type from the right-hand side but is still statically typed — it cannot change type later.']
    ],
    example: ['int age = 21;\ndouble cgpa = 8.6;\nchar grade = \'A\';\nboolean placed = true;\nlong phone = 9876543210L;\nfinal int MAX = 100;\nString name = "Asha";\nSystem.out.println(name.equals("Asha")); // true', 'Notice the L suffix on the long literal and the single quotes for char versus double quotes for String. final MAX cannot be reassigned. Using .equals() on String compares character content; == would compare object references and can fail for equal strings created separately.'],
    mistakes: ['Comparing Strings with == instead of .equals() — it may work for string literals due to pooling but fail for strings built at runtime.', 'Using float or double for currency; binary floating point cannot represent 0.1 exactly, so use BigDecimal or integer paise.'],
    sources: [['Oracle Java Tutorials: Primitive Data Types', 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html'], ['W3Schools: Java Data Types', 'https://www.w3schools.com/java/java_data_types.asp'], ['GeeksforGeeks: Data Types in Java', 'https://www.geeksforgeeks.org/data-types-in-java/']]
  },
  {
    expl: 'Control statements decide which lines run and how many times. Java provides selection statements (if-else, switch) and iteration statements (for, enhanced for, while, do-while), plus break, continue and return. Choosing the right loop and writing a correct loop condition is the foundation of every algorithm you will implement.',
    concepts: [
      ['if / else if / else', 'Conditions evaluate to boolean only (unlike C, where 0 is false). Use else-if chains for mutually exclusive ranges, ordered from most specific to most general. For complex boolean logic, && and || short-circuit, which you can use to guard against null or division by zero.'],
      ['switch', 'switch selects a branch by matching a value (int, String, enum in modern Java). Each case needs break or return to avoid fall-through; modern arrow syntax (case 1 -> ...) removes fall-through entirely.'],
      ['for and enhanced for', 'A classic for loop has init, condition and update: ideal when the iteration count is known or you need the index. The enhanced for-each loop (for (int x : arr)) is cleaner when you only need each element and do not need to modify the array structure.'],
      ['while, do-while, break, continue', 'while checks the condition before the first iteration; do-while always executes at least once (useful for input validation menus). break exits the loop immediately; continue skips the rest of the current iteration and moves to the update step.']
    ],
    example: ['for (int i = 1; i <= 5; i++) {\n  if (i == 3) continue;\n  System.out.println(i);   // 1 2 4 5\n}\nint n = 10;\nSystem.out.println(n % 2 == 0 ? "Even" : "Odd");', 'The loop runs i from 1 to 5. When i == 3, continue jumps to i++ so 3 is never printed. The ternary operator ? : is a compact if-else for assigning or printing one of two values.'],
    mistakes: ['Writing "if (n = 5)" instead of "if (n == 5)" — assignment is not a boolean in Java, so this is a compile error.', 'Infinite loops caused by forgetting the update step in a while loop, or altering the loop variable inside the body by accident.'],
    sources: [['Oracle Java Tutorials: Control Flow Statements', 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html'], ['W3Schools: Java If Else and Loops', 'https://www.w3schools.com/java/java_conditions.asp'], ['GeeksforGeeks: Control Statements in Java', 'https://www.geeksforgeeks.org/control-statements/']]
  },
  {
    expl: 'Arrays store a fixed number of elements of the same type in contiguous memory, giving O(1) access by index. Strings represent text and are immutable in Java, meaning every concatenation creates a new object. Knowing when to use String vs StringBuilder vs StringBuffer is a classic performance question.',
    concepts: [
      ['Arrays', 'int[] arr = new int[5]; allocates five ints initialised to 0. Indices run 0 to length-1, and arr.length is a field, not a method. Accessing arr[5] throws ArrayIndexOutOfBoundsException. Java also supports 2D arrays as arrays of arrays.'],
      ['String immutability and the pool', 'String is backed by an internal character array and cannot be changed. Literals like "Java" live in the String Pool and are reused; new String("Java") creates a separate object. Immutability makes Strings thread-safe and safe as HashMap keys.'],
      ['StringBuilder and StringBuffer', 'Both are mutable character sequences with append(), insert(), delete() and reverse(). StringBuilder is faster and unsynchronised (use it in single-threaded code); StringBuffer methods are synchronised for thread safety. Never concatenate inside a large loop with +.'],
      ['Useful APIs', 'length(), charAt(i), substring(start, end) (end exclusive), equalsIgnoreCase(), contains(), split(regex), trim()/strip(), and String.join() cover most day-to-day text tasks.']
    ],
    example: ['int[] arr = {4, 2, 7, 1};\nArrays.sort(arr);\nStringBuilder sb = new StringBuilder("Hello");\nfor (int i = 0; i < 1000; i++) sb.append(" x");\nSystem.out.println(sb.length());', 'Arrays.sort uses a dual-pivot quicksort for primitives, reordering the array in place to {1, 2, 4, 7}. Appending 1000 times to StringBuilder is O(n) amortised; doing the same with String + would repeatedly copy the whole growing string and be far slower.'],
    mistakes: ['Assuming substring includes the end index — in Java "Java".substring(0, 2) returns "Ja", not "Jav".', 'Comparing array contents with arr1.equals(arr2) — that compares references; use Arrays.equals(arr1, arr2).'],
    sources: [['Oracle Java Tutorials: Arrays', 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html'], ['GeeksforGeeks: Strings in Java', 'https://www.geeksforgeeks.org/strings-in-java/'], ['Baeldung: StringBuilder vs String', 'https://www.baeldung.com/java-string-builder-string-buffer']]
  },
  {
    expl: 'Methods are named, reusable blocks of code that take inputs (parameters) and optionally return a value. Constructors are special methods that initialise a newly created object. Together they define a class\'s public behaviour and enforce that every object starts in a valid state.',
    concepts: [
      ['Method signature and overloading', 'A signature is the method name plus its parameter types (return type is not part of it). You can define several methods with the same name as long as their parameter lists differ — this is compile-time polymorphism, e.g. add(int,int) and add(double,double).'],
      ['Pass-by-value', 'Java always passes arguments by value. For primitives, the method receives a copy of the number, so changes do not escape. For objects, the method receives a copy of the reference: reassigning the parameter has no effect on the caller, but mutating the referenced object does.'],
      ['Constructors', 'A constructor has the exact class name and no return type. If you write none, Java supplies a default no-arg constructor; the moment you add a parameterized constructor, the default disappears. Constructor chaining uses this(...) to call another constructor in the same class, or super(...) for the parent.'],
      ['this and static', 'this refers to the current object and is commonly used to disambiguate fields from parameters (this.name = name). static members belong to the class rather than any instance, so utility methods like Math.max are called on the class name.']
    ],
    example: ['class Student {\n  private String name;\n  Student(String name) { this.name = name; }\n  int add(int a, int b) { return a + b; }\n  double add(double a, double b) { return a + b; }\n}', 'this.name refers to the field while the bare name refers to the constructor parameter. The two add() methods demonstrate overloading: the compiler picks the int version for add(2,3) and the double version for add(2.0,3).'],
    mistakes: ['Adding a return type to a constructor (void Student()) — it then becomes an ordinary method, not a constructor.', 'Expecting a method to modify a primitive parameter permanently; return the new value instead.'],
    sources: [['Oracle Java Tutorials: Defining Methods', 'https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html'], ['Oracle Java Tutorials: Constructors', 'https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html'], ['GeeksforGeeks: Constructors in Java', 'https://www.geeksforgeeks.org/constructors-in-java/']]
  },
  {
    expl: 'Multithreading lets a program perform multiple tasks concurrently — for example, downloading images while keeping the UI responsive. Java supports threads through Thread and Runnable (and higher-level ExecutorService). Concurrency brings power but also race conditions, so synchronisation is essential.',
    concepts: [
      ['Process vs Thread', 'A process is a heavyweight program with its own memory space; threads are lightweight execution units inside a process that share heap memory and file handles but each have their own program counter and stack. Context switching between threads is cheaper than between processes.'],
      ['Creating and starting a thread', 'Implement Runnable (or extend Thread) and call start(), never run(). start() asks the JVM to create a new call stack and invoke run() on that new thread; calling run() directly just executes on the current thread.'],
      ['Race conditions and visibility', 'When two threads update the same non-atomic variable (like count++), the interleaving of read-modify-write can lose updates. volatile guarantees visibility of writes across threads but does not make compound operations atomic.'],
      ['Synchronisation tools', 'synchronized on a method or block enforces a mutual-exclusion lock on one object. java.util.concurrent offers ReentrantLock, AtomicInteger (lock-free atomic increments), CountDownLatch and thread pools via Executors, which you should prefer over creating unbounded threads.'],
      ['Lifecycle and join', 'A thread moves through New → Runnable → Blocked/Waiting → Terminated. t.join() makes the calling thread wait until t finishes, which is useful when collecting results.']
    ],
    example: ['Runnable task = () -> System.out.println(Thread.currentThread().getName());\nThread t1 = new Thread(task, "Worker-1");\nt1.start();\nt1.join();\nSystem.out.println("Worker finished");', 'start() schedules Worker-1 concurrently and returns immediately. join() blocks the main thread until Worker-1 terminates, guaranteeing "Worker finished" is printed last. Without join(), the ordering is unpredictable.'],
    mistakes: ['Calling thread.run() instead of thread.start() and wondering why there is no concurrency.', 'Making shared mutable data "volatile" and assuming count++ is now thread-safe — it is still a three-step non-atomic operation; use AtomicInteger or synchronized.'],
    sources: [['Oracle Java Tutorials: Concurrency', 'https://docs.oracle.com/javase/tutorial/essential/concurrency/'], ['GeeksforGeeks: Multithreading in Java', 'https://www.geeksforgeeks.org/multithreading-in-java/'], ['Baeldung: Java Concurrency Essentials', 'https://www.baeldung.com/java-concurrency']]
  },
  {
    expl: 'Real programs read configuration, write logs and exchange files. Java models input and output as streams (a sequence of bytes or characters) and, since Java 8, also provides the Stream API for processing collections declaratively. try-with-resources ensures files and sockets are closed reliably.',
    concepts: [
      ['Byte vs character streams', 'InputStream/OutputStream handle raw bytes (images, PDFs); Reader/Writer handle characters with an encoding (UTF-8). Always specify StandardCharsets.UTF_8 explicitly instead of relying on the platform default, which differs between Windows and Linux.'],
      ['try-with-resources', 'Any class implementing AutoCloseable can be declared in try (...) and is automatically closed at block exit, even if an exception is thrown. This replaces verbose nested try-finally blocks and prevents file-descriptor leaks.'],
      ['Buffered I/O', 'FileReader reads one character at a time from disk, which is slow. Wrapping it in BufferedReader buffers thousands of characters in memory and adds readLine(); BufferedWriter provides newLine() and batched writes.'],
      ['Collection Stream API', 'list.stream().filter(...).map(...).toList() describes a pipeline of transformations. Intermediate operations (filter, map, sorted) are lazy and only run when a terminal operation (toList, count, forEach, reduce) is invoked; parallelStream() exists but is only worth it for large CPU-bound datasets.']
    ],
    example: ['try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {\n  String line;\n  while ((line = br.readLine()) != null) System.out.println(line);\n}\nList<Integer> evens = List.of(1,2,3,4,5,6).stream()\n  .filter(x -> x % 2 == 0).map(x -> x * x).toList();', 'The try-with-resources header closes br automatically after the loop or on any error. The stream pipeline keeps even numbers, squares them and collects [4, 16] — it does not create intermediate lists for filter and map.'],
    mistakes: ['Forgetting to close streams before a program exits, which can leave files locked on Windows or corrupt buffered output.', 'Assuming a Stream can be reused after a terminal operation — calling a second terminal operation on the same stream throws IllegalStateException.'],
    sources: [['Oracle Java Tutorials: Basic I/O', 'https://docs.oracle.com/javase/tutorial/essential/io/'], ['Oracle Java Tutorials: Aggregate Operations', 'https://docs.oracle.com/javase/tutorial/collections/streams/'], ['GeeksforGeeks: Java Stream API', 'https://www.geeksforgeeks.org/java-8-stream/']]
  }
];

DEEP.dbms = [
  {
    expl: 'A Database Management System (DBMS) is software that lets many users and applications store, query and maintain large amounts of data safely. A relational DBMS organises data into tables (formally relations) with rows (tuples) and columns (attributes), linked by keys. Compared with flat files, a DBMS reduces duplication, enforces integrity rules and supports concurrent access with recovery.',
    concepts: [
      ['Data vs Database vs DBMS', 'Data is raw facts ("Asha, 92"). A database is an organised, persistent collection of related data. A DBMS is the software layer (PostgreSQL, MySQL, Oracle, SQLite) that manages storage, indexing, security, transactions and query execution.'],
      ['Relational model', 'A table represents an entity type (Student), each row one entity, and each column one attribute. Values are atomic (single values, not comma-separated lists). Relationships between tables are represented by keys rather than pointers.'],
      ['Schema vs Instance', 'The schema is the structural definition — CREATE TABLE statements, column types, constraints — which rarely changes. The instance is the actual data stored at a particular moment, which changes with every INSERT, UPDATE or DELETE.'],
      ['Advantages over file systems', 'Data independence (change storage without rewriting apps), reduced redundancy, integrity constraints, ACID transactions, concurrent access control, backup/recovery and declarative SQL querying.'],
      ['DBA and users', 'A Database Administrator defines schemas, grants permissions, tunes indexes and plans backups; application users interact mainly through SQL queries and views.']
    ],
    example: ['CREATE TABLE student (\n  id INT PRIMARY KEY,\n  name VARCHAR(50) NOT NULL,\n  dept_id INT REFERENCES dept(id)\n);', 'This defines a student table with id as the unique row identifier, a mandatory name, and dept_id as a foreign key pointing to the dept table. The DBMS now rejects duplicate ids, missing names and department ids that do not exist.'],
    mistakes: ['Thinking a DBMS is just a place to store files — the real value is integrity, concurrency and recovery, not storage alone.', 'Storing multi-valued attributes like "Java, Python" in one column, which violates 1NF and makes querying unreliable.'],
    sources: [['PostgreSQL Tutorial', 'https://www.postgresql.org/docs/current/tutorial.html'], ['GeeksforGeeks: DBMS Basics', 'https://www.geeksforgeeks.org/dbms/'], ['MIT OpenCourseWare: Database Systems', 'https://ocw.mit.edu/courses/6-830-database-systems-fall-2010/']]
  },
  {
    expl: 'SQL (Structured Query Language) is the standard language for talking to relational databases. It lets you describe what data you want rather than how to fetch it step by step. The core read operations are SELECT with WHERE filtering, JOIN for combining tables, and GROUP BY with aggregate functions for summaries.',
    concepts: [
      ['SELECT, WHERE, ORDER BY, LIMIT', 'SELECT chooses columns (or * for all), FROM names the table, WHERE filters individual rows before grouping, ORDER BY sorts the result, and LIMIT caps the number of rows. Use DISTINCT to remove duplicate output rows.'],
      ['JOIN types', 'INNER JOIN returns only rows with a match in both tables. LEFT JOIN keeps every row from the left table and fills unmatched right columns with NULL; RIGHT and FULL JOIN work symmetrically. Always qualify columns (s.name) when joining tables with overlapping names.'],
      ['Aggregates and GROUP BY', 'COUNT, SUM, AVG, MIN and MAX collapse many rows into one value. GROUP BY forms groups first, then aggregates each group. HAVING filters groups after aggregation, whereas WHERE filters rows before it.'],
      ['Logical evaluation order', 'SQL is written SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY, but conceptually executes FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. This explains why you cannot use a SELECT alias inside WHERE.'],
      ['NULL handling', 'NULL means "unknown", not zero or empty string. Comparisons with NULL yield UNKNOWN, so use IS NULL / IS NOT NULL and COALESCE(col, default) when you need a concrete fallback.']
    ],
    example: ['SELECT s.name, COUNT(c.id) AS courses\nFROM student s\nLEFT JOIN enrolled c ON s.id = c.student_id\nWHERE s.dept_id = 2\nGROUP BY s.id, s.name\nHAVING COUNT(c.id) >= 2\nORDER BY courses DESC;', 'First the LEFT JOIN keeps all students even those with no enrolments; WHERE restricts to department 2; GROUP BY collapses each student\'s rows; HAVING keeps only students with at least two courses; ORDER BY sorts by the alias.'],
    mistakes: ['Using WHERE instead of HAVING with an aggregate like COUNT(*) — aggregates cannot appear in WHERE.', 'Forgetting that LEFT JOIN produces NULLs on the right side and then accidentally dropping those rows with a WHERE condition on a right-table column.'],
    sources: [['W3Schools: SQL Tutorial', 'https://www.w3schools.com/sql/'], ['SQLZoo: Interactive SQL Practice', 'https://sqlzoo.net/'], ['PostgreSQL Docs: Queries', 'https://www.postgresql.org/docs/current/tutorial-sql.html']]
  },
  {
    expl: 'Normalization is the process of structuring tables so that each fact is stored once and anomalies cannot occur. Transactions group several SQL statements into one logical unit of work that either succeeds completely or leaves the database unchanged. Together they make databases reliable and maintainable.',
    concepts: [
      ['Insert, Update, Delete anomalies', 'If student name and department name are repeated on every course row, inserting a new department with no students is impossible (insert anomaly), renaming a department requires updating many rows (update anomaly), and deleting the last student erases the department (delete anomaly).'],
      ['1NF, 2NF, 3NF, BCNF', '1NF: every column holds atomic values and rows are unique. 2NF: in 1NF with no partial dependency of non-key attributes on part of a composite key. 3NF: no transitive dependency (non-key attribute depends on another non-key attribute). BCNF: every determinant is a candidate key.'],
      ['Functional dependency', 'X → Y means knowing X uniquely determines Y (roll_no → name). Dependencies are the basis for deciding normal forms and for identifying candidate keys.'],
      ['ACID transactions', 'Atomicity: all-or-nothing. Consistency: valid state before and after. Isolation: concurrent transactions do not see each other\'s uncommitted partial work. Durability: committed changes survive a crash (via write-ahead logs).'],
      ['COMMIT and ROLLBACK', 'BEGIN starts a transaction; COMMIT permanently applies all changes; ROLLBACK discards them. Savepoints allow rolling back to an intermediate point within a transaction.']
    ],
    example: ['BEGIN;\nUPDATE accounts SET balance = balance - 1000 WHERE id = 1;\nUPDATE accounts SET balance = balance + 1000 WHERE id = 2;\nCOMMIT;', 'A money transfer must change both rows. If the second UPDATE fails (for example, account 2 does not exist), ROLLBACK undoes the first debit so money is never lost. Without a transaction, a crash between the two statements would corrupt the data.'],
    mistakes: ['Normalising blindly to the highest form in every table — sometimes deliberate denormalisation is used for read performance after measuring.', 'Assuming ACID is automatic without a transaction: a single UPDATE is atomic, but multiple statements need explicit BEGIN/COMMIT.'],
    sources: [['GeeksforGeeks: Normal Forms', 'https://www.geeksforgeeks.org/normal-forms-in-dbms/'], ['PostgreSQL Docs: Transactions', 'https://www.postgresql.org/docs/current/tutorial-transactions.html'], ['MIT OCW: Relational Database Design', 'https://ocw.mit.edu/courses/6-830-database-systems-fall-2010/']]
  },
  {
    expl: 'The Entity-Relationship (ER) model is a visual way to design a database before writing any SQL. You identify real-world entities, their attributes and the relationships between them, then translate the diagram into tables. Getting this design right early avoids expensive schema changes later.',
    concepts: [
      ['Entity and Entity Set', 'An entity is a distinguishable object (one student, one course); an entity set is a collection of similar entities (all students) and becomes a table. Attributes describe properties: simple, composite (address → city, pin), multi-valued (phone numbers), or derived (age from date_of_birth).'],
      ['Keys in ER', 'A key attribute uniquely identifies an entity (roll_no). A weak entity has no key of its own and is identified by combining its partial key with the key of an owner entity (e.g. dependent of an employee).'],
      ['Relationship and cardinality', 'A relationship is an association between entity sets (Student enrolls in Course). Cardinality specifies how many entities on one side can relate to the other: 1:1, 1:N, N:1 or M:N. Participation can be total (every entity must participate) or partial.'],
      ['Mapping ER to tables', 'Regular entities become tables. A 1:N relationship is represented by a foreign key on the N side. A 1:1 relationship puts a foreign key (often UNIQUE) on the total-participation side. An M:N relationship becomes a new junction table with both foreign keys forming a composite primary key and any relationship attributes (grade, enrolled_on).']
    ],
    example: ['Student(roll_no PK, name, email)\nCourse(cid PK, title)\nEnrolled(roll_no FK, cid FK, grade, PRIMARY KEY(roll_no, cid))', 'Student and Course are entity tables. Because a student can take many courses and a course has many students (M:N), we create the Enrolled junction table. Storing grade there is correct because grade belongs to the combination of a specific student and course, not to either alone.'],
    mistakes: ['Trying to store an M:N relationship as a single foreign key column — this forces duplicate rows and breaks integrity.', 'Putting multi-valued attributes like a list of skills in one column instead of a separate table or junction table.'],
    sources: [['GeeksforGeeks: ER Model', 'https://www.geeksforgeeks.org/entity-relationship-model/'], ['PostgreSQL Docs: Schema Design', 'https://www.postgresql.org/docs/current/ddl.html'], ['W3Schools: Database Design', 'https://www.w3schools.com/sql/sql_design.asp']]
  },
  {
    expl: 'Keys identify rows and link tables, while constraints are rules the database enforces automatically. Together they guarantee that data stays consistent even when many applications or users write to the database at the same time. Interviewers frequently ask you to distinguish candidate, primary, foreign and super keys.',
    concepts: [
      ['Super key and Candidate key', 'A super key is any set of attributes that uniquely identifies a row. A candidate key is a minimal super key — removing any attribute breaks uniqueness. A table can have several candidate keys; one is chosen as the Primary Key, the others are Alternate Keys.'],
      ['Primary key', 'Uniquely identifies each row, is implicitly NOT NULL, and is enforced with a unique index. Prefer a stable, compact key (integer identity or UUID) over mutable natural data like email or phone number.'],
      ['Foreign key', 'A column (or set of columns) whose values must match a primary or unique key in another table (or be NULL). It enforces referential integrity and is the physical implementation of a relationship. ON DELETE CASCADE / RESTRICT define what happens when the parent row is removed.'],
      ['Other constraints', 'NOT NULL forbids missing values, UNIQUE prevents duplicates (allowing one NULL in standard SQL), CHECK enforces a predicate (amount > 0), and DEFAULT supplies a value when a column is omitted.'],
      ['Composite key', 'A primary key made of two or more columns, common in junction tables for M:N relationships (roll_no + cid).']
    ],
    example: ['CREATE TABLE orders (\n  id INT PRIMARY KEY,\n  user_id INT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,\n  amount NUMERIC(10,2) CHECK (amount > 0),\n  code VARCHAR(20) UNIQUE DEFAULT \'DRAFT\'\n);', 'id identifies each order. user_id must exist in users and RESTRICT prevents deleting a user who still has orders. amount can never be zero or negative, and code cannot be duplicated across orders.'],
    mistakes: ['Using a mutable business field such as email as a primary key — changing a user\'s email would require updating every referencing table.', 'Confusing UNIQUE with PRIMARY KEY: a table can have many UNIQUE constraints but only one PRIMARY KEY, and UNIQUE generally permits NULLs.'],
    sources: [['PostgreSQL Docs: Constraints', 'https://www.postgresql.org/docs/current/ddl-constraints.html'], ['GeeksforGeeks: Keys in DBMS', 'https://www.geeksforgeeks.org/keys-in-dbms/'], ['W3Schools: SQL Constraints', 'https://www.w3schools.com/sql/sql_constraints.asp']]
  },
  {
    expl: 'SQL statements are divided into DDL (Data Definition Language) for schema structure, DML (Data Manipulation Language) for row data, and DCL/TCL for permissions and transactions. Knowing the difference between DROP, TRUNCATE and DELETE — and between UPDATE and ALTER — is a very common placement viva question.',
    concepts: [
      ['DDL: CREATE, ALTER, DROP, TRUNCATE', 'CREATE builds tables, views and indexes. ALTER adds, modifies or removes columns and constraints on an existing table. DROP removes the table object entirely. TRUNCATE removes all rows quickly by deallocating data pages and is usually transactional in PostgreSQL but cannot use a WHERE clause.'],
      ['DML: INSERT, UPDATE, DELETE, SELECT', 'INSERT adds rows, UPDATE changes existing rows (always check your WHERE or you modify the whole table), DELETE removes rows matching a condition and logs each row so it can be rolled back. SELECT reads data without changing it.'],
      ['DROP vs TRUNCATE vs DELETE', 'DELETE is DML, row-by-row, supports WHERE and triggers, and is slower on huge tables. TRUNCATE is DDL, resets the whole table, is much faster and resets identity counters in many engines. DROP deletes the table definition itself so queries against it fail.'],
      ['UPSERT and RETURNING', 'INSERT ... ON CONFLICT (key) DO UPDATE lets you insert or update atomically (called UPSERT). PostgreSQL\'s RETURNING clause gives back the inserted/updated rows in the same statement, avoiding an extra round trip.']
    ],
    example: ['ALTER TABLE emp ADD COLUMN bonus INT DEFAULT 0;\nUPDATE emp SET bonus = 5000 WHERE dept = \'Eng\';\nDELETE FROM emp WHERE active = false;\nINSERT INTO emp(id, name) VALUES (10, \'Asha\')\n  ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;', 'ALTER changes the schema; UPDATE and DELETE change rows using a WHERE filter; the UPSERT inserts employee 10 or, if the id already exists, refreshes the name without a duplicate-key error.'],
    mistakes: ['Running UPDATE or DELETE without a WHERE clause when you only meant to change one row.', 'Using TRUNCATE when you need to delete a subset of rows or fire row-level DELETE triggers — TRUNCATE cannot do either.'],
    sources: [['PostgreSQL Docs: Data Definition', 'https://www.postgresql.org/docs/current/ddl.html'], ['PostgreSQL Docs: Data Manipulation', 'https://www.postgresql.org/docs/current/dml.html'], ['SQLZoo: SQL Quizzes', 'https://sqlzoo.net/wiki/SQL_Tutorial']]
  },
  {
    expl: 'A subquery is a SELECT nested inside another SQL statement, useful when a question needs an intermediate result such as "employees earning more than the average". A view is a saved, named query that behaves like a virtual table. Both help you write readable, modular queries, though they can affect performance if used carelessly.',
    concepts: [
      ['Scalar and IN subqueries', 'A scalar subquery returns one value (SELECT AVG(salary) FROM emp) and can be used in WHERE with > or =. An IN subquery returns a list of values (WHERE dept_id IN (SELECT id FROM dept WHERE location = \'Pune\')).'],
      ['Correlated subquery', 'References a column from the outer query and is conceptually evaluated once per outer row (WHERE e.salary > (SELECT AVG(salary) FROM emp x WHERE x.dept = e.dept)). Often faster and clearer as a JOIN with GROUP BY.'],
      ['EXISTS and NOT EXISTS', 'EXISTS checks whether the subquery returns at least one row and stops at the first match, making it efficient for semi-joins. NOT EXISTS is a reliable way to find rows with no match (avoid NOT IN when the subquery can return NULL, because NOT IN with NULL yields no rows).'],
      ['Views', 'CREATE VIEW name AS SELECT ... stores the query definition, not the data (unless materialised). Views simplify complex joins, provide a restricted security layer over sensitive columns, and present a stable interface even if underlying tables change.'],
      ['CTEs', 'WITH cte AS (SELECT ...) SELECT ... names a temporary result scoped to one statement. CTEs are often easier to read than nested subqueries and can be recursive for hierarchical data.']
    ],
    example: ['SELECT name FROM emp\nWHERE salary > (SELECT AVG(salary) FROM emp);\n\nCREATE VIEW high_earners AS\nSELECT name, salary FROM emp WHERE salary >= 80000;', 'The scalar subquery computes the company-wide average once, and the outer query returns names above it. The view stores only the SELECT definition, so it always reflects the current rows in emp unless it is created as a MATERIALIZED VIEW.'],
    mistakes: ['Using NOT IN with a subquery that may contain NULL — the result becomes empty because x NOT IN (NULL) is UNKNOWN.', 'Assuming a regular view is faster or physically stores data; it re-runs the query unless explicitly materialised.'],
    sources: [['PostgreSQL Docs: Subqueries', 'https://www.postgresql.org/docs/current/sql-select.html'], ['PostgreSQL Docs: Views', 'https://www.postgresql.org/docs/current/sql-createview.html'], ['GeeksforGeeks: Subqueries in SQL', 'https://www.geeksforgeeks.org/subquery-in-sql/']]
  },
  {
    expl: 'An index is a supporting data structure — usually a B-tree — that lets the database find matching rows without scanning the entire table. It is the database equivalent of a book\'s index: much faster lookups, but extra disk space and extra work on every insert, update or delete.',
    concepts: [
      ['Why B+ trees are used', 'A B+ tree keeps keys sorted in balanced multi-level nodes with linked leaves, so equality search, range search (BETWEEN, >, <) and ORDER BY are all O(log n). The tree stays shallow even for millions of rows, minimising disk reads.'],
      ['Cost trade-off', 'Indexes accelerate SELECT, JOIN and ORDER BY but slow down writes because each index must be updated too. Index only columns that appear often in WHERE, JOIN or ORDER BY, and avoid indexing low-selectivity columns like boolean gender.'],
      ['Composite indexes and leftmost prefix', 'An index on (dept, salary) speeds up WHERE dept = 2 and WHERE dept = 2 AND salary > 50000, but not WHERE salary > 50000 alone. Put the most frequently filtered (and most selective) column first.'],
      ['Clustered vs non-clustered', 'In a clustered index (often the primary key in InnoDB/SQL Server), the table rows are physically stored in key order, so there can be only one. A non-clustered index holds key values plus row pointers, so there can be many.'],
      ['EXPLAIN and covering indexes', 'EXPLAIN (ANALYZE) shows the query plan, whether an index is used and the actual row counts. A covering index includes all columns the query needs, allowing an index-only scan without touching the table heap.']
    ],
    example: ['CREATE INDEX idx_emp_dept ON emp(dept);\nEXPLAIN ANALYZE SELECT * FROM emp WHERE dept = \'Eng\';\n-- Composite covering index\nCREATE INDEX idx_emp_dept_sal ON emp(dept, salary);', 'Without the index the planner chooses Seq Scan over all rows. With idx_emp_dept it performs an Index Scan, reading only matching entries. EXPLAIN ANALYZE is the right way to verify an index actually helps rather than guessing.'],
    mistakes: ['Indexing every column "just in case" — this bloats storage and slows inserts and updates.', 'Wrapping an indexed column in a function (WHERE LOWER(email) = \'a@b.com\') prevents normal index use; create an expression index instead.'],
    sources: [['PostgreSQL Docs: Indexes', 'https://www.postgresql.org/docs/current/indexes.html'], ['GeeksforGeeks: Indexing in DBMS', 'https://www.geeksforgeeks.org/indexing-in-databases/'], ['Use The Index, Luke (free guide)', 'https://use-the-index-luke.com/']]
  },
  {
    expl: 'Concurrency control lets many transactions run at once without corrupting data. The DBMS uses locks and isolation levels to make concurrent execution appear as if transactions ran one after another (serializability). Deadlocks are the natural hazard of locking and must be detected or prevented.',
    concepts: [
      ['Lost update and isolation anomalies', 'Two transactions reading the same balance and writing back can lose one update. Other anomalies include dirty read (seeing uncommitted data), non-repeatable read (a row changes between two reads) and phantom read (new rows appear in a range).'],
      ['Shared vs Exclusive locks', 'A shared (S) lock allows multiple readers but blocks writers; an exclusive (X) lock is for writers and blocks all other locks. Lock compatibility determines whether transactions can proceed concurrently.'],
      ['Two-Phase Locking (2PL)', 'A transaction first acquires all needed locks (growing phase) and then releases them (shrinking phase). Strict 2PL holds exclusive locks until COMMIT/ROLLBACK, preventing cascading aborts and guaranteeing serializability.'],
      ['Deadlock and Coffman conditions', 'Deadlock occurs when transactions wait in a cycle. Four necessary conditions: mutual exclusion, hold-and-wait, no preemption and circular wait. Break any one to prevent deadlock; most DBMSs instead detect cycles in a wait-for graph and abort one victim transaction.'],
      ['Isolation levels', 'SQL defines Read Uncommitted, Read Committed (PostgreSQL default), Repeatable Read and Serializable. Higher isolation prevents more anomalies but reduces concurrency; use SELECT ... FOR UPDATE to lock specific rows explicitly.']
    ],
    example: ['BEGIN;\nSELECT balance FROM accounts WHERE id = 1 FOR UPDATE;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nCOMMIT;', 'FOR UPDATE takes an exclusive row lock so a second transfer to the same account waits until this transaction commits. That eliminates the lost-update problem where both transactions read 500 and both write 400.'],
    mistakes: ['Assuming Read Committed prevents all race conditions — read-modify-write on a balance still needs row locks or an atomic UPDATE.', 'Acquiring locks in different orders in different transactions, which creates circular wait and deadlocks.'],
    sources: [['PostgreSQL Docs: Concurrency Control', 'https://www.postgresql.org/docs/current/mvcc.html'], ['GeeksforGeeks: Concurrency Control in DBMS', 'https://www.geeksforgeeks.org/concurrency-control-in-dbms/'], ['GeeksforGeeks: Deadlock in DBMS', 'https://www.geeksforgeeks.org/deadlock-in-dbms/']]
  },
  {
    expl: 'NoSQL ("not only SQL") databases trade rigid relational schemas and joins for flexible structures and horizontal scaling across many servers. They are not a replacement for SQL; they solve different problems. placements often ask you to choose the right database for a given scenario.',
    concepts: [
      ['Four main types', 'Key-value (Redis, DynamoDB): fastest simple lookups and caching. Document (MongoDB, CouchDB): JSON-like documents with nested fields, good for evolving schemas. Column-family (Cassandra, HBase): huge write volumes across clusters. Graph (Neo4j): traverses heavily connected data like friendships.'],
      ['Schema flexibility', 'Documents in one collection need not share the exact same fields. This speeds up rapid product iteration but moves validation responsibility to the application layer.'],
      ['BASE vs ACID', 'Many distributed NoSQL systems favour BASE (Basically Available, Soft state, Eventually consistent) for availability and partition tolerance, following the CAP theorem; modern systems such as MongoDB also support multi-document ACID transactions when needed.'],
      ['Horizontal scaling and sharding', 'Instead of buying a bigger server (vertical scaling), data is partitioned across many commodity machines by a shard key. A poor shard key creates hotspots and defeats scaling.'],
      ['When to choose SQL vs NoSQL', 'Choose SQL for structured data with complex joins, strong consistency and transactions (banking, orders). Choose NoSQL for flexible content, session/cache storage, high-throughput logs or graph traversals.']
    ],
    example: ['// MongoDB document in a "users" collection\n{\n  "_id": "u101",\n  "name": "Ravi",\n  "skills": ["Java", "SQL", "React"],\n  "address": { "city": "Pune", "pin": 411001 }\n}', 'All of the user\'s data lives in one document, so fetching a profile needs a single lookup rather than joining four tables. If skills or address change shape later, existing documents do not need an ALTER TABLE migration.'],
    mistakes: ['Choosing NoSQL because it is trendy, then trying to emulate complex multi-table joins and transactions it was not designed for.', 'Assuming "eventually consistent" means "never inconsistent" — understand your database\'s read/write consistency guarantees before using it for money.'],
    sources: [['MongoDB University (free courses)', 'https://learn.mongodb.com/'], ['MongoDB Docs: Data Model Introduction', 'https://www.mongodb.com/docs/manual/data-modeling/'], ['GeeksforGeeks: NoSQL Overview', 'https://www.geeksforgeeks.org/nosql/']]
  }
];

DEEP.py = [
  {
    expl: 'Python is a high-level, dynamically typed language prized for readable syntax and a huge standard library. Indentation, not braces, defines code blocks, so formatting is part of the grammar. It is the default language for scripting, data analysis, automation, AI and many placement coding rounds.',
    concepts: [
      ['Dynamic typing', 'You do not declare variable types: x = 5 binds the name x to an int object, and later x = "hi" rebinds it to a str. Objects still have types at runtime (type(x)), and operations that are invalid for a type raise TypeError.'],
      ['Core built-in types', 'int, float, str, bool are scalars; list, tuple, dict, set are containers. Truthiness rules matter: 0, 0.0, "", [], {}, None and False are falsy; most other values are truthy, which lets you write if items: cleanly.'],
      ['Indentation and blocks', 'A colon starts a block and four spaces (consistently) indent its body. Mixing tabs and spaces causes TabError, so use spaces or an editor that normalises them.'],
      ['input, print and f-strings', 'input() always returns a str, so cast with int() or float() for arithmetic. f"Hello {name}, age {age}" (Python 3.6+) evaluates expressions inside braces and is the preferred formatting style.'],
      ['Operators', '/ always returns float (7 / 2 = 3.5), // returns floor division (7 // 2 = 3), ** is exponentiation, and % is modulo. Comparison chaining like 0 < x < 10 works naturally.']
    ],
    example: ['name = input("Name: ")\nage = int(input("Age: "))\nprint(f"{name} is {age} years old")\nprint(7 / 2, 7 // 2, 7 % 2)', 'input returns text, so int(...) is required before comparing age numerically. The f-string interpolates both variables directly, and the last line prints 3.5, 3 and 1 — showing the difference between true division, floor division and remainder.'],
    mistakes: ['Forgetting that input() returns a string: age + 1 raises TypeError until you convert it.', 'Using mutable default arguments in functions (def f(items=[])) — the same list is shared across every call.'],
    sources: [['Python Official Tutorial', 'https://docs.python.org/3/tutorial/'], ['freeCodeCamp: Python for Beginners', 'https://www.freecodecamp.org/learn/scientific-computing-with-python/'], ['Automate the Boring Stuff (free online)', 'https://automatetheboringstuff.com/']]
  },
  {
    expl: 'Python ships with powerful built-in containers, so you rarely need to implement basic data structures yourself. Choosing between list, tuple, dict and set is mostly about mutability, ordering and lookup speed — a decision that appears in almost every Python interview.',
    concepts: [
      ['List', 'Ordered, mutable, allows duplicates: [1, 2, 2]. Append is O(1) amortised; indexing and len are O(1); searching with in or inserting at the front is O(n). Slicing lst[1:4] returns a new list (end index exclusive), and negative indices count from the end.'],
      ['Tuple', 'Ordered but immutable: (1, 2). Because it cannot change, it can be used as a dictionary key and is slightly lighter in memory. Tuple unpacking (a, b = b, a) is idiomatic Python.'],
      ['Dict', 'A hash map from keys to values: {"a": 1}. Keys must be hashable (immutable). Average lookup, insert and delete are O(1). Use d.get(k, default) instead of d[k] to avoid KeyError, and dict comprehensions to build maps concisely.'],
      ['Set', 'Unordered collection of unique hashable values. Set operations — union |, intersection &, difference -, symmetric difference ^ — make membership and duplicate-removal tasks trivial and O(1) on average.'],
      ['Mutability and aliasing', 'b = a does not copy a list; both names point to the same object, so b.append(3) changes a too. Use a.copy() or a[:] for a shallow copy, and copy.deepcopy() for nested structures.']
    ],
    example: ['nums = [1, 2, 3]\nd = {"a": 1, "b": 2}\ns = set(nums)\nsq = [x*x for x in range(6) if x % 2 == 0]\nprint(sq)  # [0, 4, 16]', 'set(nums) removes duplicates; d.get("z", 0) safely returns 0 for a missing key. The comprehension builds squares of only the even numbers 0, 2 and 4 in a single readable line.'],
    mistakes: ['Using a list as a dictionary key or putting a list inside a set — lists are unhashable and raise TypeError; use a tuple instead.', 'Modifying a list while iterating over it with a for-loop; iterate over a copy (for x in lst[:]) or build a new list.'],
    sources: [['Python Docs: Data Structures', 'https://docs.python.org/3/tutorial/datastructures.html'], ['Real Python: Lists and Tuples', 'https://realpython.com/python-lists-tuples/'], ['GeeksforGeeks: Python Data Structures', 'https://www.geeksforgeeks.org/python-data-structures/']]
  },
  {
    expl: 'Functions break a program into named, testable pieces; classes bundle data and behaviour into reusable blueprints. Python supports both procedural and object-oriented styles, and understanding def, arguments, __init__, self and inheritance is essential for larger scripts and frameworks.',
    concepts: [
      ['def, return and scope', 'def add(a, b=0): defines a function with a default value. Without an explicit return, Python returns None. Variables assigned inside a function are local unless declared global or nonlocal.'],
      ['*args and **kwargs', '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict. They make wrappers and flexible APIs possible.'],
      ['Classes and __init__', 'class Car defines a blueprint; __init__(self, model) runs automatically on Car("EV") to initialise attributes. self is the instance reference and must be the first parameter of instance methods (the name is convention, not syntax).'],
      ['Inheritance and special methods', 'class EV(Car) inherits from Car and can override methods. Dunder methods like __str__, __len__, __eq__ and __repr__ integrate your class with print(), len() and ==. Python supports multiple inheritance with method resolution order (MRO).'],
      ['Composition over inheritance', 'Prefer "has-a" relationships (an Engine object inside Car) when behaviours do not form a strict "is-a" hierarchy; it avoids fragile deep inheritance chains.']
    ],
    example: ['def add(a, b=0):\n    return a + b\n\nclass Car:\n    def __init__(self, model):\n        self.model = model\n    def __str__(self):\n        return f"Car({self.model})"\n\nprint(add(2), Car("EV"))', 'add(2) uses the default b=0 and returns 2. Car("EV") calls __init__ with self bound to the new object; print then invokes __str__ to produce Car(EV) instead of a memory address.'],
    mistakes: ['Defining a method without self as its first parameter — calling obj.method() then raises TypeError about too many or too few arguments.', 'Using a mutable object as a default parameter; use None and create the list inside the function instead.'],
    sources: [['Python Docs: Functions', 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions'], ['Python Docs: Classes', 'https://docs.python.org/3/tutorial/classes.html'], ['Real Python: Object-Oriented Python', 'https://realpython.com/python3-object-oriented-programming/']]
  },
  {
    expl: 'Strings in Python are immutable sequences of Unicode characters. You can index, slice and search them, but you cannot change a character in place — any "edit" creates a new string. Mastering slicing, formatting and common string methods makes parsing input and text processing much easier.',
    concepts: [
      ['Indexing and slicing', 's[0] is the first character, s[-1] the last. s[start:stop:step] takes characters from start up to (not including) stop; s[::-1] reverses a string. Out-of-range indices raise IndexError, but slices silently clamp.'],
      ['Immutability', 's[0] = "H" raises TypeError. To build a modified string, create a new one with concatenation, join(), or f-strings. For many repeated edits, collect parts in a list and "".join(parts) at the end.'],
      ['Essential methods', 'lower(), upper(), strip(), split(sep), join(iterable), replace(old, new), find(sub) (returns -1 if absent), count(sub), startswith(), endswith(), and isdigit() cover most tasks.'],
      ['f-strings and format specs', 'f"{price:.2f}" fixes decimals, f"{name:>10}" right-aligns, f"{n:,}" adds thousands separators. f-strings evaluate expressions and even call functions inside { ... }.'],
      ['Unicode', 'Python 3 strings are Unicode by default, so " café" and emojis work directly; len() counts code points, and encode()/decode() convert to and from bytes.']
    ],
    example: ['s = "  Python,Java,SQL  "\nlangs = [x.strip() for x in s.strip().split(",")]\nprint(langs)            # [\'Python\', \'Java\', \'SQL\']\nprint("-".join(langs))  # Python-Java-SQL', 'strip() removes surrounding whitespace, split(",") breaks the CSV text into pieces, each piece is stripped in a comprehension, and join() reassembles them with a different separator — a pattern used constantly in real scripts.'],
    mistakes: ['Assuming s.replace("a", "b") changes s in place — strings are immutable, so you must assign the returned value: s = s.replace(...).', 'Using s.find(sub) in a truthiness check: find returns -1 when missing, and -1 is truthy; test >= 0 or use sub in s instead.'],
    sources: [['Python Docs: Strings', 'https://docs.python.org/3/tutorial/introduction.html#strings'], ['Python Docs: String Methods', 'https://docs.python.org/3/library/stdtypes.html#string-methods'], ['Real Python: Strings and Character Data', 'https://realpython.com/python-strings/']]
  },
  {
    expl: 'Loops repeat work and conditions choose between paths. Python\'s if/elif/else plus for and while loops, combined with range(), enumerate() and zip(), let you express iteration clearly. Writing correct termination conditions and avoiding unnecessary nested loops is key to clean, fast code.',
    concepts: [
      ['if / elif / else', 'Branches are checked top to bottom and only the first true branch runs. Indentation defines the body; an empty block uses pass. Boolean operators and, or, not combine conditions and short-circuit.'],
      ['for loops and iterables', 'Python\'s for loops over any iterable — list, string, dict, file, range. for i in range(5) gives 0..4; range(1, 10, 2) gives odd numbers. Iterate over dict items with for k, v in d.items().'],
      ['while and termination', 'while repeats as long as its condition is true, so something inside must eventually make it false (or use break). An else clause on a loop runs only if the loop finished without break — handy for search loops.'],
      ['enumerate and zip', 'enumerate(items, start=1) gives (index, value) pairs without manual counters. zip(a, b) pairs elements from two iterables, stopping at the shorter one.'],
      ['break, continue, pass', 'break exits the nearest loop, continue jumps to the next iteration, and pass is a syntactic placeholder when a block is required but empty.']
    ],
    example: ['for i, name in enumerate(["Asha", "Ravi"], 1):\n    if name.startswith("R"):\n        continue\n    print(i, name)\n\n# while with a guaranteed exit\nn = 5\nwhile n > 0:\n    print(n)\n    n -= 1', 'enumerate supplies 1-based positions; continue skips Ravi but the loop still advances. In the while loop, n -= 1 guarantees termination — forgetting that line is the classic infinite-loop bug.'],
    mistakes: ['Using a for-loop index to mutate the list you are iterating over; build a new list or iterate over a copy.', 'Writing while x != 10 when x can overshoot 10 (e.g. starting at 11 or stepping by 2), causing an infinite loop; prefer while x < 10.'],
    sources: [['Python Docs: More Control Flow Tools', 'https://docs.python.org/3/tutorial/controlflow.html'], ['W3Schools: Python Loops', 'https://www.w3schools.com/python/python_for_loops.asp'], ['Real Python: Python Loops', 'https://realpython.com/python-for-loop/']]
  },
  {
    expl: 'Comprehensions are a compact Python syntax for building a list, dictionary or set from an iterable, optionally filtering and transforming each element in one readable expression. They are usually faster than an explicit loop with append() because the loop runs in C inside the interpreter.',
    concepts: [
      ['List comprehension anatomy', '[expression for item in iterable if condition] maps each item through expression, keeping only those satisfying condition. Example: [x*x for x in range(10) if x % 2 == 0].'],
      ['Nested loops and multiple conditions', '[a+b for a in xs for b in ys if a != b] flattens two loops in order; the first for is the outer loop. Keep comprehensions short — if it needs three nested loops, a normal for-loop is usually clearer.'],
      ['Dict and set comprehensions', '{k: len(k) for k in words} builds a dictionary; {x % 5 for x in nums} builds a set of unique remainders. Both support the same if filter.'],
      ['Generator expressions', 'Using parentheses instead of brackets, (x*x for x in range(1000000)), creates a lazy generator that yields one value at a time instead of storing the whole list in memory — essential for large streams.'],
      ['Readability first', 'A comprehension should fit comfortably on one or two lines. Never put side effects such as print() or file writes inside a comprehension.']
    ],
    example: ['words = ["Java", "Go", "Python", "SQL"]\nlengths = {w: len(w) for w in words if len(w) > 2}\nprint(lengths)  # {\'Java\': 4, \'Python\': 6}\ntotal = sum(len(w) for w in words)  # generator, no intermediate list', 'The dict comprehension keeps words longer than two characters and maps each to its length. sum() consumes a generator expression directly, so no extra list of lengths is allocated.'],
    mistakes: ['Trying to reference a comprehension variable after the comprehension ends — in Python 3 its scope is local to the expression.', 'Overusing nested comprehensions to the point where teammates cannot read them; clarity beats brevity.'],
    sources: [['Python Docs: List Comprehensions', 'https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions'], ['Real Python: Comprehensions', 'https://realpython.com/list-comprehension-python/'], ['GeeksforGeeks: Python Comprehensions', 'https://www.geeksforgeeks.org/comprehensions-in-python/']]
  },
  {
    expl: 'File handling lets programs read and write persistent data — config files, CSV exports, logs and reports. Python\'s with statement guarantees the file is closed even when an error occurs, and specifying an encoding explicitly avoids garbled text on different operating systems.',
    concepts: [
      ['open() modes', 'open(path, mode, encoding="utf-8"): "r" reads (default), "w" writes and truncates an existing file or creates a new one, "a" appends, "x" creates exclusively and fails if the file exists, "b" adds binary mode (rb, wb) for images.'],
      ['The with context manager', 'with open("log.txt", "a", encoding="utf-8") as f: ... automatically calls f.close() when the block exits, even if an exception is raised mid-block. Never rely on garbage collection to close files.'],
      ['Reading strategies', 'f.read() loads the entire file (fine for small files), f.readline() reads one line, and iterating for line in f streams line by line with constant memory — the right approach for large logs.'],
      ['Writing and newline handling', 'f.write(text) returns the number of characters written; f.writelines(list) writes many strings (you must add "\\n" yourself). Use newline="" when reading/writing CSV with the csv module.'],
      ['Paths and safety', 'Use pathlib.Path for cross-platform paths (Path("data") / "out.txt") instead of string concatenation with "/" or "\\", and handle FileNotFoundError and PermissionError.']
    ],
    example: ['from pathlib import Path\np = Path("notes.txt")\nwith p.open("w", encoding="utf-8") as f:\n    f.write("Line 1\\nLine 2\\n")\nwith p.open("r", encoding="utf-8") as f:\n    for line in f:\n        print(line.rstrip("\\n"))', 'The first with creates/overwrites notes.txt in UTF-8; the second streams it line by line. rstrip("\\n") removes the trailing newline that print() would otherwise add a second time. Both files close automatically.'],
    mistakes: ['Opening in "w" mode when you meant to add data — "w" silently erases the existing contents; use "a" for appending.', 'Omitting encoding="utf-8": Windows defaults can corrupt non-ASCII characters such as accented names or rupee symbols.'],
    sources: [['Python Docs: Reading and Writing Files', 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files'], ['Real Python: Working With Files', 'https://realpython.com/read-write-files-python/'], ['Automate the Boring Stuff: Files', 'https://automatetheboringstuff.com/2e/chapter9/']]
  },
  {
    expl: 'Exceptions are errors detected while a program runs. Python stops execution and prints a traceback unless you intercept the error with try/except. Handling the right exception at the right level makes programs resilient to bad input, missing files and network failures without hiding bugs.',
    concepts: [
      ['try / except / else / finally', 'Code that may fail goes in try; matching exceptions are handled in except; else runs only when no exception occurred; finally always runs and is ideal for cleanup (closing sockets, releasing resources).'],
      ['Common built-in exceptions', 'ValueError (right type, bad value: int("abc")), TypeError (wrong type), IndexError / KeyError (missing index or key), FileNotFoundError, ZeroDivisionError, AttributeError, ImportError. Catch specific types rather than bare except.'],
      ['Exception hierarchy', 'BaseException → Exception → specific errors. Catching Exception catches most application errors but not KeyboardInterrupt or SystemExit, which inherit directly from BaseException.'],
      ['raise and custom exceptions', 'raise ValueError("age must be positive") signals invalid input. Define class InsufficientFunds(Exception): pass for domain-specific errors; include a clear message and chain a cause with raise ... from err when wrapping.'],
      ['EAFP vs LBYL', 'Python favours "Easier to Ask Forgiveness than Permission": try the operation and catch the exception, rather than pre-checking every condition (which can suffer race conditions with files or networks).']
    ],
    example: ['try:\n    age = int(input("Age: "))\n    if age < 0: raise ValueError("Age cannot be negative")\nexcept ValueError as e:\n    print("Invalid input:", e)\nelse:\n    print("Registered age", age)\nfinally:\n    print("Done")', 'int() raises ValueError on non-numeric text, and our explicit raise does the same for negatives. except catches both with a helpful message, else runs only on success, and finally always prints Done.'],
    mistakes: ['Writing except: pass, which swallows every error including typos and keyboard interrupts and makes failures invisible.', 'Catching Exception around too large a block, so unrelated bugs get misreported as the expected error.'],
    sources: [['Python Docs: Errors and Exceptions', 'https://docs.python.org/3/tutorial/errors.html'], ['Real Python: Python Exceptions', 'https://realpython.com/python-exceptions/'], ['GeeksforGeeks: Exception Handling in Python', 'https://www.geeksforgeeks.org/exception-handling-python/']]
  },
  {
    expl: 'Modules are Python files containing reusable definitions; packages are directories of modules. The standard library ships with batteries for math, dates, JSON, CSV, HTTP, regular expressions and more, while pip installs third-party packages into an isolated virtual environment.',
    concepts: [
      ['import forms', 'import math accesses math.sqrt; from math import sqrt binds the name directly; import numpy as np assigns a short alias. Avoid from module import * because it pollutes the namespace and hides where names came from.'],
      ['__name__ == "__main__"', 'A module\'s top-level code runs when imported; guarding the entry-point call with if __name__ == "__main__": keeps import side-effects (like starting a server) from firing when another file imports it.'],
      ['Standard library highlights', 'os / pathlib for paths, datetime / time for dates, json for JSON serialisation, csv for spreadsheets, re for regex, collections (Counter, defaultdict, deque) for specialised containers, itertools and functools for functional helpers.'],
      ['pip and virtual environments', 'python -m venv .venv creates an isolated interpreter and package folder; activate it and use pip install requests. Pin dependencies in requirements.txt so the project reproduces on another machine.'],
      ['Search path and packages', 'Python searches sys.path for modules; a directory with __init__.py (or a namespace package in Python 3.3+) is a package. Never name your file the same as a stdlib module such as json.py or math.py.']
    ],
    example: ['import json\nfrom collections import Counter\n\ndata = json.loads(\'{"lang": "Python"}\')\nwords = ["java", "python", "java"]\nprint(Counter(words).most_common(1))  # [(\'java\', 2)]', 'json.loads parses a JSON string into a dict (json.load reads from a file). Counter tallies frequencies and most_common(1) returns the top pair — much cleaner than a manual counting dictionary.'],
    mistakes: ['Naming a script json.py or email.py, shadowing the standard library and causing bizarre AttributeErrors in unrelated imports.', 'Installing packages globally instead of in a virtual environment, leading to version conflicts between projects.'],
    sources: [['Python Docs: Modules', 'https://docs.python.org/3/tutorial/modules.html'], ['Python Standard Library Reference', 'https://docs.python.org/3/library/'], ['Real Python: Virtual Environments', 'https://realpython.com/python-virtual-environments-a-primer/']]
  },
  {
    expl: 'NumPy adds fast, vectorised array operations backed by C, while Pandas adds labelled tables (DataFrames) for data cleaning, filtering and aggregation. Together they are the foundation of data analysis and machine learning in Python, and they replace slow Python-level loops over large datasets.',
    concepts: [
      ['NumPy ndarray', 'A homogeneous, fixed-size multidimensional array stored contiguously in memory. Arithmetic is element-wise and vectorised: arr * 2 runs in compiled C rather than a Python for-loop (often 10–100× faster). Shape, dtype, slicing and broadcasting are core ideas.'],
      ['Broadcasting', 'NumPy can combine arrays of different shapes when dimensions are compatible, e.g. subtracting a 1D row-average vector from every row of a 2D matrix without explicitly replicating it.'],
      ['Pandas Series and DataFrame', 'A Series is a 1D labelled array; a DataFrame is a 2D table with named columns and an index. Read CSV with pd.read_csv(), inspect with head(), describe() and info().'],
      ['Filtering, grouping and missing data', 'df[df["salary"] > 50000] filters rows; df.groupby("dept")["salary"].mean() aggregates; df.isna().sum() counts missing values; fillna(), dropna() and astype() clean and convert types.'],
      ['Applying functions', 'df["col"].apply(fn) runs row-by-row (flexible but slower); vectorised column arithmetic (df["a"] + df["b"]) is far faster and should be preferred whenever possible.']
    ],
    example: ['import numpy as np, pandas as pd\na = np.array([1, 2, 3, 4])\nprint(a * 2)                    # [2 4 6 8]\ndf = pd.DataFrame({"dept": ["Eng", "Eng", "HR"],\n                   "sal": [90000, 80000, 50000]})\nprint(df.groupby("dept")["sal"].mean())', 'NumPy multiplies every element by 2 in one vectorised operation. Pandas groups rows by department and computes the mean salary per group — the same pattern used in real analytics and ML feature engineering.'],
    mistakes: ['Looping over DataFrame rows with iterrows() for arithmetic instead of vectorised column operations — very slow on large files.', 'Confusing df[df["x"] > 5] (a filtered DataFrame) with chained assignment df[df["x"] > 5]["y"] = 0, which may modify a copy and trigger SettingWithCopyWarning; use .loc instead.'],
    sources: [['NumPy Official Quickstart', 'https://numpy.org/doc/stable/user/quickstart.html'], ['Pandas Official Getting Started', 'https://pandas.pydata.org/docs/getting_started/index.html'], ['freeCodeCamp: NumPy and Pandas', 'https://www.freecodecamp.org/news/learn-python-3-pandas-numpy/']]
  }
];

DEEP.os = [
  {
    expl: 'An Operating System (OS) is the software that sits between hardware and user programs. It manages the CPU, memory, storage and I/O devices, and provides abstractions such as processes, files and sockets so applications do not have to talk to raw hardware. Without an OS, every program would need its own device drivers and memory manager.',
    concepts: [
      ['Kernel and shell', 'The kernel is the privileged core that runs in kernel mode, directly controlling hardware, scheduling and memory. The shell (bash, PowerShell, zsh) is a user-space command interpreter that takes commands and launches programs via system calls.'],
      ['System calls', 'The controlled entry points from user mode into the kernel (fork, exec, read, write, open, wait). A software interrupt or syscall instruction switches the CPU to kernel mode, validates arguments and dispatches to the requested service.'],
      ['User mode vs kernel mode', 'User programs run with restricted privileges so a buggy app cannot overwrite another app\'s memory or disable the disk. Hardware mode bits enforce the boundary; privileged instructions trap if executed in user mode.'],
      ['Main OS functions', 'Process management (creation, scheduling, synchronisation), memory management (allocation, virtual memory, protection), file systems, device management via drivers, and security/accounting.'],
      ['Types of OS', 'Batch systems, time-sharing (multitasking), real-time (hard/soft deadlines), distributed, embedded and mobile OS. Modern desktops combine time-sharing with preemptive multitasking.']
    ],
    example: ['New → Ready → Running → Waiting → Terminated\n\n# A simple shell command triggers several syscalls\n$ cat notes.txt\n# fork/exec to start cat, open(), read() in a loop, write() to stdout', 'A process is created (New), placed in Ready, chosen by the scheduler (Running), blocks on disk I/O (Waiting), returns to Ready when data arrives, and finally Terminates. Each arrow is driven by OS scheduler or I/O events.'],
    mistakes: ['Confusing the shell with the kernel — bash is just a regular user program that invokes system calls.', 'Assuming a program has direct access to hardware; it always requests services through the kernel.'],
    sources: [['MIT OCW: Operating System Engineering', 'https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/'], ['GeeksforGeeks: Operating System Basics', 'https://www.geeksforgeeks.org/operating-systems/'], ['LinuxCommand.org: Learning the Shell', 'https://linuxcommand.org/']]
  },
  {
    expl: 'A process is a program in execution with its own address space and Process Control Block; a thread is a lighter-weight execution unit inside a process that shares memory with its sibling threads. Understanding this distinction explains both why multi-process servers are stable and why multi-threaded programs need synchronisation.',
    concepts: [
      ['Process Control Block (PCB)', 'The kernel\'s data structure for one process: PID, process state, program counter, CPU registers, scheduling priority, memory-management info, open file descriptors and accounting data. A context switch saves the old PCB and loads the next one.'],
      ['Process states', 'New → Ready → Running → Waiting (blocked) → Terminated. Preemption moves Running → Ready when the time slice expires; a blocking I/O call moves Running → Waiting; completion of I/O moves Waiting → Ready.'],
      ['Process creation: fork and exec', 'On Unix, fork() creates a child with a copy-on-write copy of the parent\'s address space; exec() replaces the child\'s image with a new program. Both return a PID to the parent (0 in the child), letting the parent wait() for completion.'],
      ['Threads', 'Threads share the process\'s code, heap, data and open files, but each has its own stack, registers and thread-local storage. Creating and switching threads is cheaper than processes, and communication is faster via shared memory — at the cost of race conditions.'],
      ['User vs kernel threads', 'User threads are managed by a thread library in user space; kernel threads are scheduled directly by the OS. Modern operating systems use kernel-level threads (1:1 model), so a blocking syscall in one thread does not freeze the whole process.']
    ],
    example: ['# fork/exec in Python (Unix)\nimport os\npid = os.fork()\nif pid == 0:\n    os.execvp("echo", ["echo", "from child"])\nelse:\n    os.waitpid(pid, 0)', 'fork() duplicates the process; the child sees pid == 0 and replaces itself with echo via execvp, while the parent waits for the child to terminate before continuing. This is essentially what a shell does for every command.'],
    mistakes: ['Saying threads have separate memory spaces — they share the heap; only stacks and registers are per-thread.', 'Forgetting that copy-on-write makes fork() cheap initially, but pages are duplicated when either process writes to them.'],
    sources: [['GeeksforGeeks: Process vs Thread', 'https://www.geeksforgeeks.org/difference-between-process-and-thread/'], ['Linux man page: fork(2)', 'https://man7.org/linux/man-pages/man2/fork.2.html'], ['MIT OCW: Operating System Engineering', 'https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/']]
  },
  {
    expl: 'CPU scheduling decides which Ready process gets the processor next. The goal is to keep the CPU busy while balancing throughput, turnaround time, waiting time, response time and fairness. Different algorithms optimise different goals, and placement questions often ask you to compute waiting/turnaround times from a Gantt chart.',
    concepts: [
      ['Metrics', 'Burst time is CPU time needed; turnaround time = completion − arrival; waiting time = turnaround − burst; response time = first CPU start − arrival. CPU utilisation is the percentage of time the CPU is busy.'],
      ['FCFS and SJF', 'First-Come First-Served is simple and non-preemptive but suffers from convoy effect (one long job delays many short ones). Shortest Job First minimises average waiting time when burst times are known, but can starve long jobs; its preemptive version is SRTF.'],
      ['Priority scheduling', 'Highest-priority process runs first; can be preemptive or non-preemptive. Low-priority jobs may starve forever — aging gradually raises the priority of waiting processes to fix this.'],
      ['Round Robin (RR)', 'Each process gets a fixed time quantum (e.g. 4 ms) and is then moved to the back of the Ready queue. Fair and responsive for time-sharing; too small a quantum causes excessive context-switch overhead, too large a quantum degenerates into FCFS.'],
      ['Multilevel and Multilevel Feedback Queues', 'Separate queues for different priority classes (e.g. system, interactive, batch), each possibly with its own algorithm. Feedback queues let processes move between queues based on behaviour, approximating SJF without knowing burst times in advance.']
    ],
    example: ['P1 burst 5, P2 burst 3, P3 burst 2 (all arrive at 0)\nFCFS:  P1 | P2 | P3  → avg waiting = (0 + 5 + 8)/3 = 4.33\nSJF:   P3 | P2 | P1  → avg waiting = (0 + 2 + 5)/3 = 2.33', 'All jobs arrive together, so SJF simply runs shortest first and cuts average waiting time nearly in half. If P3 arrived later, SRTF could preempt whichever job has the shortest remaining time.'],
    mistakes: ['Forgetting to subtract burst time when computing waiting time from completion time.', 'Assuming SJF is always practical — future burst times are usually unknown, so it is mainly a theoretical benchmark.'],
    sources: [['GeeksforGeeks: CPU Scheduling Algorithms', 'https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/'], ['MIT OCW: Operating System Engineering', 'https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/'], ['Tutorialspoint: OS CPU Scheduling', 'https://www.tutorialspoint.com/operating_system/os_cpu_scheduling.htm']]
  },
  {
    expl: 'Memory management allocates RAM to processes, protects one process from another and creates the illusion of a large private address space through virtual memory. Paging and segmentation are the two classic techniques, and deadlock is the stall that occurs when processes permanently block each other waiting for resources.',
    concepts: [
      ['Logical vs physical addresses', 'A process generates logical (virtual) addresses; the Memory Management Unit (MMU) translates them to physical RAM addresses. This enables relocation, protection and virtual memory larger than installed RAM.'],
      ['Paging', 'Logical memory is divided into fixed-size pages, physical memory into equally sized frames. A page table maps page numbers to frame numbers; address = frame × frame_size + offset. Fixed sizes eliminate external fragmentation but can leave small internal fragmentation.'],
      ['Virtual memory and demand paging', 'Only the pages currently needed are loaded into RAM. A page fault traps to the OS when a referenced page is absent; the OS loads it from disk (swap/backing store) and restarts the instruction. Page replacement algorithms (FIFO, LRU, Optimal, Clock) choose which frame to evict.'],
      ['Thrashing', 'If too many processes compete for too few frames, the system spends more time swapping pages than executing instructions. Working-set models and admission control prevent this collapse.'],
      ['Deadlock essentials', 'Four necessary conditions (Coffman): mutual exclusion, hold and wait, no preemption, circular wait. Strategies: prevention (break a condition), avoidance (Banker\'s algorithm checks safe state), detection + recovery, or ignore (used by many general OSes).']
    ],
    example: ['Logical address = (page 3, offset 128)\nPage table[3] = frame 7\nFrame size = 1024 bytes\nPhysical address = 7 × 1024 + 128 = 7296', 'The MMU splits the logical address into page number and offset, looks up frame 7 in the process\'s page table, and adds the offset. A single Translation Lookaside Buffer (TLB) caches recent translations so this does not require a memory access for the page table every time.'],
    mistakes: ['Confusing internal fragmentation (wasted space inside an allocated fixed block, paging) with external fragmentation (scattered free holes too small to satisfy a request, segmentation/contiguous allocation).', 'Thinking a page fault always means an error — a minor page fault simply means the page must be fetched from disk or mapped on demand.'],
    sources: [['GeeksforGeeks: Paging in OS', 'https://www.geeksforgeeks.org/paging-in-operating-systems/'], ['GeeksforGeeks: Deadlock in OS', 'https://www.geeksforgeeks.org/deadlock-in-operating-systems/'], ['OSDev Wiki: Memory Management', 'https://wiki.osdev.org/Memory_Management']]
  },
  {
    expl: 'Process synchronisation coordinates concurrent processes or threads that share data or resources. Without it, interleaved reads and writes create race conditions and inconsistent results. The classic framing is the Critical Section Problem, solved with mutual exclusion primitives such as mutexes, semaphores and monitors.',
    concepts: [
      ['Critical section and race condition', 'A critical section is the part of code that accesses shared mutable state. If two threads enter it simultaneously, the final value depends on timing — a race condition. A valid solution must provide mutual exclusion, progress (no unnecessary blocking) and bounded waiting (no starvation).'],
      ['Atomic operations and busy waiting', 'TestAndSet() and Swap() are hardware-supported atomic instructions used to build locks. Simple spinlocks waste CPU while waiting (busy waiting); blocking locks put the waiting thread to sleep instead.'],
      ['Mutex vs Semaphore', 'A mutex is a binary lock owned by the thread that acquired it (only that thread may release it). A semaphore is an integer counter with atomic wait()/signal() (P/V) used for signalling and limiting access to N resources; it need not be released by the same thread.'],
      ['Monitors and condition variables', 'A monitor bundles shared data, a lock and condition variables inside a language-level construct (synchronized in Java, lock + Condition in Python). wait() releases the lock and sleeps; notify() wakes a waiter so it can re-check the condition.'],
      ['Classic problems', 'Producer–Consumer uses two semaphores (empty/full) plus a mutex; Readers–Writers allows multiple concurrent readers but exclusive writers; Dining Philosophers illustrates deadlock and resource-ordering solutions.']
    ],
    example: ['# Python: semaphore limiting access to 3 DB connections\nimport threading\nslots = threading.Semaphore(3)\n\ndef worker():\n    with slots:\n        query_database()  # at most 3 threads inside', 'The semaphore starts at 3. Each with slots decrements the counter (P); when it reaches 0 further threads block until one exits and calls signal (V). This caps concurrent resource use without a fixed owner.'],
    mistakes: ['Holding a lock while doing slow I/O or calling another function that may also acquire locks — invites deadlock and hurts throughput.', 'Checking a condition without holding the same lock used to change it (lost wake-up in producer–consumer).'],
    sources: [['GeeksforGeeks: Process Synchronization', 'https://www.geeksforgeeks.org/process-synchronization-in-operating-systems/'], ['MIT OCW: Operating System Engineering', 'https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/'], ['Python Docs: threading.Semaphore', 'https://docs.python.org/3/library/threading.html#threading.Semaphore']]
  },
  {
    expl: 'Paging and segmentation are two approaches to dividing a process\'s address space for memory management. Paging splits memory into fixed-size physical blocks for efficient allocation without external fragmentation; segmentation splits it into variable-size logical units that match how programmers think about code, data and stack.',
    concepts: [
      ['Paging mechanics', 'Divide logical address space into fixed-size pages and physical memory into same-size frames. A page table stores the frame base address for each page. Address translation: physical = frame_number × page_size + offset; the offset bits are unchanged.'],
      ['Page table overhead and TLB', 'Large address spaces produce huge page tables, so systems use multi-level or inverted page tables. A Translation Lookaside Buffer (TLB) is a small fast cache of recent page-table entries; a TLB miss adds memory accesses, so locality matters.'],
      ['Segmentation', 'A process is divided into variable-length segments (code, data, stack, heap), each with a base and a limit (length). The segment table checks offset < limit before adding base — this gives natural protection and sharing of code segments.'],
      ['Combined segmented paging', 'Modern x86-style systems combine both: first divide into segments for protection, then page each segment into fixed frames to avoid external fragmentation.'],
      ['Fragmentation comparison', 'Paging suffers only internal fragmentation (average half a page per process, small with 4 KB pages) but no external fragmentation. Pure segmentation suffers external fragmentation and needs compaction or best-fit placement.']
    ],
    example: ['Page size = 4 KB (offset = 12 bits)\nLogical address 0x00003A2C → page 3, offset 0xA2C\nPage table[3] = frame 12\nPhysical = 12 × 4096 + 0xA2C = 0x0000CA2C', 'Splitting by the low 12 bits gives offset 0xA2C and page number 3. Replacing page 3 with frame 12 and keeping the same offset yields the physical address — all done by the MMU on every memory reference.'],
    mistakes: ['Assuming segmentation eliminates fragmentation entirely — variable-sized segments still create external holes.', 'Forgetting that page tables are per-process, so a context switch must change the active page table (or address-space ID).'],
    sources: [['GeeksforGeeks: Paging vs Segmentation', 'https://www.geeksforgeeks.org/difference-between-paging-and-segmentation/'], ['OSDev Wiki: Paging', 'https://wiki.osdev.org/Paging'], ['GeeksforGeeks: Virtual Memory in OS', 'https://www.geeksforgeeks.org/virtual-memory-in-operating-systems/']]
  },
  {
    expl: 'Virtual memory gives every process its own large, contiguous private address space backed by physical RAM and disk storage. It is implemented with demand paging: pages are loaded only when touched, and the OS swaps less-used pages out when RAM fills. This enables running programs larger than RAM and isolating processes from each other.',
    concepts: [
      ['Demand paging and page faults', 'A page table entry has a valid/invalid bit. Referencing an invalid-but-legal page triggers a page fault: the OS checks the address, finds a free frame (or evicts one), reads the page from disk, updates the table and restarts the instruction.'],
      ['Page replacement algorithms', 'FIFO evicts the oldest page (simple, suffers Belady\'s anomaly). Optimal (MIN) evicts the page used furthest in the future — theoretical lower bound. LRU approximates it using recent history; Clock / Second-Chance uses a reference bit cheaply in hardware.'],
      ['Belady\'s anomaly', 'Surprising result: with FIFO, giving a process MORE frames can sometimes INCREASE page faults. This is why FIFO is not a stack algorithm, whereas LRU and Optimal never suffer it.'],
      ['Working set and thrashing', 'The working set is the set of pages a process actively uses in a recent window. If the sum of working sets exceeds available frames, constant page faults cause thrashing; the OS suspends some processes or reduces the degree of multiprogramming.'],
      ['Copy-on-write and memory protection', 'fork() shares pages read-only until either process writes, then copies just that page. Each page table entry also carries read/write/execute and user/supervisor bits to enforce isolation.']
    ],
    example: ['Reference string: 1, 2, 3, 1, 2,  |  frames = 3\nFIFO: evict 1 next, then 2  → more faults\nLRU:  evict 3 next, then 1  → fewer faults\n# LRU uses the most recently used past as a proxy for the future', 'With 3 frames, FIFO evicts based on load time even though pages 1 and 2 are used again immediately. LRU keeps the recently used pages and evicts the least recently touched one, matching typical program locality.'],
    mistakes: ['Believing a page fault is always a crash — minor faults are normal on the first touch of a page; only an illegal address causes a segmentation fault.', 'Assuming more frames always reduce faults under FIFO; Belady\'s anomaly is a classic exam trap.'],
    sources: [['GeeksforGeeks: Demand Paging', 'https://www.geeksforgeeks.org/demand-paging-in-operating-systems/'], ['GeeksforGeeks: Page Replacement Algorithms', 'https://www.geeksforgeeks.org/page-replacement-algorithms-in-operating-systems/'], ['OSDev Wiki: Virtual Memory', 'https://wiki.osdev.org/Virtual_Memory']]
  },
  {
    expl: 'A file system organises data into named files and directories on secondary storage, mapping logical file names to physical disk blocks. It tracks free space, enforces permissions, and keeps metadata such as size, owner and timestamps — all while staying consistent across crashes.',
    concepts: [
      ['File and directory structure', 'A file is a named sequence of bytes with a type/extension; its metadata lives in an inode (Unix) or file record (NTFS). Directories are special files mapping names to inodes, organised flat, tree-shaped or as an acyclic graph via links/hard links.'],
      ['Allocation methods', 'Contiguous allocation stores all blocks together (fast sequential and direct access, but external fragmentation and hard growth). Linked allocation chains blocks with pointers (no external fragmentation, slow random access). Indexed allocation uses an index block of pointers (fast direct access, used by Unix UFS/ext family).'],
      ['Free-space management', 'A bitmap (bit vector) marks each block free/used and makes contiguous allocation easy; a free-block list or linked free list saves space on large disks. Journaling file systems record intended changes in a log before applying them so crashes can be recovered quickly.'],
      ['Permissions and links', 'Unix permission bits (owner/group/others × read/write/execute) plus ACLs control access. A hard link is another directory entry to the same inode; a symbolic link is a separate file storing a path to the target.'],
      ['Mounting and buffering', 'A file system must be mounted at a directory in the root tree before use. The OS caches recently used blocks in a page cache / buffer cache to reduce slow disk reads and flushes dirty blocks periodically.']
    ],
    example: ['$ ls -l notes.txt\n-rw-r--r-- 1 ash students 128 Dec 27 10:15 notes.txt\n$ ln notes.txt hard.txt    # same inode\n$ ln -s notes.txt sym.txt  # separate file with a path', 'The first character "-" means regular file; rw-r--r-- gives the owner read/write and everyone else read-only. Deleting notes.txt leaves hard.txt valid (inode still referenced), but breaks sym.txt.'],
    mistakes: ['Confusing a hard link with a shortcut/symlink: deleting the original name does not break a hard link, but it does break a relative symlink.', 'Assuming file deletion always zeroes the data immediately — most file systems simply mark blocks free and remove the directory entry.'],
    sources: [['GeeksforGeeks: File Systems in OS', 'https://www.geeksforgeeks.org/file-system-in-operating-system/'], ['LinuxCommand.org: File Permissions', 'https://linuxcommand.org/lc3_lts0090.php'], ['OSDev Wiki: Filesystems', 'https://wiki.osdev.org/Filesystems']]
  },
  {
    expl: 'Disk scheduling decides the order in which pending read/write requests are served by the disk arm. Because physical seeks dominate I/O latency, minimising total head movement improves throughput. Algorithms range from simple FIFO to elevator-style SCAN and C-SCAN.',
    concepts: [
      ['Disk access time', 'Total time = seek time (move arm to the track, dominant) + rotational latency (wait for the sector to rotate under the head) + transfer time. Head movement is measured in cylinders/tracks from the current head position.'],
      ['FCFS and SSTF', 'First-Come First-Served serves requests in arrival order — fair but can cause wild arm swings. Shortest Seek Time First always picks the nearest track, cutting total movement but risking starvation of far-away requests.'],
      ['SCAN (Elevator)', 'The arm moves in one direction serving all requests until the end of the disk, then reverses. This gives better throughput and bounded waiting than SSTF, though requests near the ends are favoured.'],
      ['C-SCAN and C-LOOK', 'C-SCAN moves only one way serving requests, jumps back to the beginning without serving on the return trip, giving more uniform wait times. LOOK / C-LOOK stop at the furthest pending request instead of going all the way to disk ends.'],
      ['Modern context', 'SSDs have no moving arm, so classic seek algorithms matter less for them; however NVMe still uses queue depth and scheduling to optimise parallelism, and these algorithms remain exam staples.']
    ],
    example: ['Requests: 98, 183, 37, 122, 14, 124, 65, 67  (head at 53)\nFCFS total head movement = |53-98|+... ≈ 640 tracks\nSSTF order: 65, 67, 37, 14, 98, 122, 124, 183 → ~236 tracks\nSCAN (toward 0 first) → ~331 tracks', 'SSTF cuts movement sharply by always taking the closest request, but a steady stream of nearby requests could starve track 183. SCAN guarantees every request is eventually reached in one sweep.'],
    mistakes: ['Forgetting to add the initial movement from the starting head position to the first request.', 'Assuming C-SCAN serves requests during the return sweep — it deliberately does not.'],
    sources: [['GeeksforGeeks: Disk Scheduling Algorithms', 'https://www.geeksforgeeks.org/disk-scheduling-algorithms/'], ['Tutorialspoint: OS Disk Scheduling', 'https://www.tutorialspoint.com/operating_system/os_disk_scheduling_algorithms.htm'], ['OSDev Wiki: Hard Disk Drives', 'https://wiki.osdev.org/ATA_PIO_Mode']]
  },
  {
    expl: 'The Linux command line is the primary interface to servers, containers and cloud machines. A small set of commands — navigating, inspecting, searching, redirecting and managing permissions and processes — covers most day-to-day work and is directly tested in DevOps and backend interviews.',
    concepts: [
      ['Navigation and files', 'pwd prints the working directory, ls -la lists all files with details, cd changes directory, mkdir -p creates nested folders, cp/mv copy/move, rm removes (-r recursive, -f force), cat/less/tail view contents (tail -f follows a live log).'],
      ['Searching and text tools', 'grep -rn "pattern" . searches recursively with line numbers; find . -name "*.log" locates files; head/tail/sort/uniq/cut/awk/sed filter and transform text. Pipes (|) feed one command\'s output into the next.'],
      ['Redirection', 'cmd > out.txt writes stdout (overwriting), >> appends, 2> err.txt captures stderr, and 2>&1 merges stderr into stdout. These are essential for running scripts and capturing logs.'],
      ['Permissions and ownership', 'chmod 755 file sets rwxr-xr-x (owner 7, group 5, others 5); chmod +x makes a script executable. chown changes owner/group. Directories need execute (x) permission to traverse.'],
      ['Processes and system info', 'ps aux or top/htop lists processes, kill PID sends SIGTERM, kill -9 sends uncatchable SIGKILL, jobs/fg/bg manage background jobs, df -h shows disk space, free -h shows RAM, and man cmd opens the manual.']
    ],
    example: ['$ grep -rn "ERROR" /var/log/app/ | tail -n 20\n$ chmod +x deploy.sh && ./deploy.sh\n$ ps aux | grep python | head', 'The first pipeline finds all lines containing ERROR, then shows the last 20 (most recent) matches. chmod +x grants execute permission before running the script. The last pipeline filters the process table for python processes.'],
    mistakes: ['Running rm -rf with an unchecked variable or wildcard — a typo like rm -rf / or a trailing space can delete critical data.', 'Using kill -9 by default: SIGTERM (plain kill) lets a process clean up and flush data; SIGKILL cannot be caught or ignored.'],
    sources: [['LinuxCommand.org: Learning the Shell', 'https://linuxcommand.org/'], ['Missing Semester (MIT): Shell Tools', 'https://missing.csail.mit.edu/'], ['GeeksforGeeks: Basic Linux Commands', 'https://www.geeksforgeeks.org/basic-linux-commands/']]
  }
];
