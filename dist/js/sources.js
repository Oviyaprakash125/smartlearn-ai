/* sources.js - Open-source learning paths, detailed course guides, long notes,
   >=1 minute narrated voice/video scripts, and enriched quiz explanations.
   Loaded after data.js, deep-core.js and deep-apps.js. */
const MIN_VIDEO_SECS = 60;
const WORDS_PER_SEC = 2.25; /* ~135 words/minute: natural teaching pace */

const COURSE_SOURCES = {
  java: {
    primary: { n: 'Oracle Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/' },
    level: 'Beginner → Intermediate', hours: '45–60 hours',
    prereqs: ['Basic computer usage and logical thinking', 'No prior programming required'],
    outcomes: ['Write, compile and debug Java programs on the JVM', 'Model real systems with classes, inheritance, interfaces and encapsulation', 'Use collections, exception handling, streams and threads correctly', 'Solve placement-level Java OOP and concurrency questions'],
    overview: [
      'Java is one of the most requested languages in campus placements because it forces you to learn object-oriented design, static typing and memory-aware programming explicitly. A Java program is compiled into bytecode and executed by the JVM, which gives it portability across operating systems and a mature ecosystem for enterprise backends, Android and large distributed services.',
      'This course takes you from your first Hello World program through OOP, exceptions, collections, generics, file I/O and multithreading. Every lesson pairs a narrated video lecture with long, exam-oriented notes and direct links to the official Oracle tutorial and free practice sites, so you can study the same topic in depth on the source website whenever you want a second explanation.',
      'Study tip: do not only read the slides. Type every code example yourself, change it to see what breaks, then attempt the adaptive quiz. When a concept such as polymorphism or synchronized does not click, follow the "Read on source website" link in that lesson and work through the official example.'
    ],
    path: [
      { t: 'Step 1 · Getting Started & First Program', u: 'https://docs.oracle.com/javase/tutorial/getStarted/', d: 'Install the JDK, understand JDK/JRE/JVM, compile and run Hello World.' },
      { t: 'Step 2 · Language Basics & OOP', u: 'https://docs.oracle.com/javase/tutorial/java/javaOO/', d: 'Classes, objects, constructors, encapsulation, inheritance, interfaces and nested classes.' },
      { t: 'Step 3 · Generics & Collections', u: 'https://docs.oracle.com/javase/tutorial/collections/', d: 'List, Set, Map, iterators, generics and choosing the right structure.' },
      { t: 'Step 4 · Exceptions & Basic I/O', u: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/', d: 'try/catch/finally, try-with-resources, streams and exception design.' },
      { t: 'Step 5 · Concurrency', u: 'https://docs.oracle.com/javase/tutorial/essential/concurrency/', d: 'Threads, Runnable, synchronization, executors and avoiding race conditions.' }
    ],
    platforms: [
      { n: 'freeCodeCamp · Java Certification', u: 'https://www.freecodecamp.org/learn/', t: 'Free course', d: 'Hands-on coding certification with thousands of lines of practice.' },
      { n: 'GeeksforGeeks · Java', u: 'https://www.geeksforgeeks.org/java/', t: 'Tutorials + MCQs', d: 'Placement-focused explanations, programs and topic-wise quizzes.' },
      { n: 'Baeldung · Java Guides', u: 'https://www.baeldung.com/java', t: 'Deep dives', d: 'Clear, practical articles on collections, concurrency and streams.' },
      { n: 'MIT OpenCourseWare · Intro to CS (Java)', u: 'https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/', t: 'University course', d: 'Free lecture notes, assignments and exams from MIT.' }
    ],
    quizLinks: [
      { n: 'GeeksforGeeks Java MCQs', u: 'https://www.geeksforgeeks.org/java-mcq-questions-with-answers/', d: 'Topic-wise multiple-choice questions with explanations.' },
      { n: 'W3Schools Java Quiz', u: 'https://www.w3schools.com/java/java_quiz.asp', d: 'Quick interactive checks on Java fundamentals.' }
    ]
  },
  dbms: {
    primary: { n: 'PostgreSQL Official Tutorial', u: 'https://www.postgresql.org/docs/current/tutorial.html' },
    level: 'Beginner → Intermediate', hours: '35–50 hours',
    prereqs: ['Basic familiarity with tables/spreadsheets', 'No database experience needed'],
    outcomes: ['Design clean relational schemas with ER diagrams and keys', 'Write SELECT, JOIN, GROUP BY, subqueries and transactions with confidence', 'Explain normalization, ACID, indexing and concurrency control in viva', 'Know when SQL or NoSQL is the right engineering choice'],
    overview: [
      'A DBMS is how modern applications store data reliably, share it safely and query it efficiently. Relational databases such as PostgreSQL, MySQL and Oracle represent data as tables connected by keys, and SQL lets you ask complex questions declaratively. Almost every placement process tests DBMS through both MCQs and viva questions on normalization, transactions and indexing.',
      'This course begins with the relational model and ER design, moves through SQL querying and schema modification, then covers normalization, ACID transactions, subqueries, views, B-tree indexes, concurrency control and NoSQL. Each lesson includes a narrated walkthrough, long notes and links to interactive SQL playgrounds where you can execute the queries yourself.',
      'Study tip: install PostgreSQL (or use a free online SQL sandbox) and run every query in the worked examples. Try breaking a constraint or forgetting a WHERE clause to see the database\'s actual behaviour — that is how the theory sticks.'
    ],
    path: [
      { t: 'Step 1 · Relational Model & SQL Basics', u: 'https://www.postgresql.org/docs/current/tutorial-sql.html', d: 'CREATE TABLE, SELECT, WHERE, JOIN, aggregates and GROUP BY.' },
      { t: 'Step 2 · Constraints, Keys & Transactions', u: 'https://www.postgresql.org/docs/current/ddl-constraints.html', d: 'Primary/foreign keys, CHECK, NOT NULL, COMMIT and ROLLBACK.' },
      { t: 'Step 3 · Advanced Queries & Views', u: 'https://www.postgresql.org/docs/current/queries-table-expressions.html', d: 'Subqueries, CTEs, JOIN variants and named views.' },
      { t: 'Step 4 · Indexes & Query Plans', u: 'https://www.postgresql.org/docs/current/indexes.html', d: 'B-tree indexes, EXPLAIN ANALYZE and composite index order.' },
      { t: 'Step 5 · Concurrency & MVCC', u: 'https://www.postgresql.org/docs/current/mvcc.html', d: 'Isolation levels, row locks and transaction anomalies.' }
    ],
    platforms: [
      { n: 'SQLZoo · Interactive SQL', u: 'https://sqlzoo.net/', t: 'Free practice', d: 'Run real SQL queries in the browser with instant feedback.' },
      { n: 'W3Schools · SQL Tutorial', u: 'https://www.w3schools.com/sql/', t: 'Tutorials + quiz', d: 'Short, clear lessons and a graded SQL quiz.' },
      { n: 'GeeksforGeeks · DBMS', u: 'https://www.geeksforgeeks.org/dbms/', t: 'Placement notes', d: 'Normal forms, ER model, transactions and MCQs.' },
      { n: 'Use The Index, Luke', u: 'https://use-the-index-luke.com/', t: 'Free book', d: 'Practical guide to indexes and SQL performance.' },
      { n: 'MIT OCW · Database Systems', u: 'https://ocw.mit.edu/courses/6-830-database-systems-fall-2010/', t: 'University course', d: 'Free lectures, notes and exams on relational theory.' }
    ],
    quizLinks: [
      { n: 'GeeksforGeeks DBMS MCQs', u: 'https://www.geeksforgeeks.org/dbms-mcq-questions-with-answers/', d: 'Normalization, keys, transactions and SQL questions.' },
      { n: 'SQLZoo Quizzes', u: 'https://sqlzoo.net/wiki/SQL_Quizzes', d: 'Test your SQL by writing real queries.' }
    ]
  },
  py: {
    primary: { n: 'Python Official Tutorial', u: 'https://docs.python.org/3/tutorial/' },
    level: 'Beginner → Intermediate', hours: '40–55 hours',
    prereqs: ['Basic computer literacy', 'No programming background needed'],
    outcomes: ['Write clean Python scripts using the right built-in data structures', 'Use functions, classes, comprehensions, files and exceptions idiomatically', 'Analyse tabular data with NumPy and Pandas', 'Solve beginner-to-medium coding rounds in Python quickly'],
    overview: [
      'Python is the most approachable first language and also one of the most useful in placements, data roles and automation. Its readable syntax lets you focus on problem solving instead of boilerplate, while its standard library and ecosystem (NumPy, Pandas, FastAPI, PyTorch) cover everything from scripts to production services.',
      'This course starts with variables, types and indentation, then builds through the four core containers, functions and OOP, strings, loops, comprehensions, file handling, exceptions, modules and finally NumPy/Pandas. Every lesson has a detailed narrated explanation, expandable notes with worked code, and links to the official docs plus free interactive courses.',
      'Study tip: Python is learned by typing, not watching. After each lecture, recreate the example in a .py file, break it once on purpose to read the traceback, and then solve the adaptive quiz without looking at the notes.'
    ],
    path: [
      { t: 'Step 1 · Appetite / Language Basics', u: 'https://docs.python.org/3/tutorial/introduction.html', d: 'Numbers, strings, lists, indentation and first programs.' },
      { t: 'Step 2 · Control Flow & Data Structures', u: 'https://docs.python.org/3/tutorial/datastructures.html', d: 'if/for/while, list/dict/set/tuple, comprehensions.' },
      { t: 'Step 3 · Modules, Files & Errors', u: 'https://docs.python.org/3/tutorial/errors.html', d: 'Imports, virtual environments, with statements and exceptions.' },
      { t: 'Step 4 · Classes & Iterators', u: 'https://docs.python.org/3/tutorial/classes.html', d: 'Objects, inheritance, dunder methods and generators.' },
      { t: 'Step 5 · Data Stack', u: 'https://numpy.org/doc/stable/user/quickstart.html', d: 'NumPy arrays, broadcasting and Pandas DataFrames.' }
    ],
    platforms: [
      { n: 'freeCodeCamp · Scientific Computing with Python', u: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/', t: 'Free certification', d: 'Project-based curriculum with automated tests.' },
      { n: 'Automate the Boring Stuff (free web edition)', u: 'https://automatetheboringstuff.com/', t: 'Free book', d: 'Practical scripting: files, CSV, regex, web scraping.' },
      { n: 'Real Python', u: 'https://realpython.com/', t: 'Tutorials', d: 'In-depth, beginner-friendly articles with examples.' },
      { n: 'MIT Missing Semester · Shell & Tools', u: 'https://missing.csail.mit.edu/', t: 'University course', d: 'Command line, Git and workflow skills every Python dev needs.' }
    ],
    quizLinks: [
      { n: 'W3Schools Python Quiz', u: 'https://www.w3schools.com/python/python_quiz.asp', d: 'Quick checks on syntax, loops and data types.' },
      { n: 'GeeksforGeeks Python MCQs', u: 'https://www.geeksforgeeks.org/python-mcq-questions-with-answers/', d: 'Placement-oriented Python questions.' }
    ]
  },
  os: {
    primary: { n: 'MIT OCW · Operating System Engineering', u: 'https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/' },
    level: 'Intermediate', hours: '40–60 hours',
    prereqs: ['Basic programming in C or Python', 'Familiarity with binary numbers and memory concepts helps'],
    outcomes: ['Explain process states, PCB, threads and context switching', 'Compute turnaround/waiting times for CPU scheduling algorithms', 'Understand paging, virtual memory, page replacement and thrashing', 'Apply synchronisation primitives and avoid deadlocks'],
    overview: [
      'Operating Systems is the layer that turns raw hardware into something programs can use safely. Interviewers test OS concepts because they reveal whether you understand concurrency, memory and performance rather than just APIs. Topics such as scheduling, deadlocks, paging and semaphores appear repeatedly in written tests and viva.',
      'This course covers the kernel and system calls, processes and threads, CPU scheduling, memory management, process synchronisation, paging/segmentation, virtual memory, file systems, disk scheduling and essential Linux commands. Each lesson includes a narrated explanation, worked numerical examples and links to free university lectures and man pages.',
      'Study tip: for scheduling, paging and disk problems, draw the Gantt chart or address-translation diagram on paper before calculating. For Linux commands, practice in a real terminal (or WSL) every day.'
    ],
    path: [
      { t: 'Step 1 · OS Overview & Processes', u: 'https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/', d: 'Kernel, system calls, fork/exec, PCB and process states.' },
      { t: 'Step 2 · Scheduling & Concurrency', u: 'https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/', d: 'FCFS, SJF, Round Robin, priority, mutexes and semaphores.' },
      { t: 'Step 3 · Memory Management', u: 'https://www.geeksforgeeks.org/paging-in-operating-systems/', d: 'Paging, segmentation, TLB, demand paging and replacement.' },
      { t: 'Step 4 · File Systems & I/O', u: 'https://www.geeksforgeeks.org/file-system-in-operating-system/', d: 'Inodes, allocation methods, free space and disk scheduling.' },
      { t: 'Step 5 · Hands-on Shell & C', u: 'https://linuxcommand.org/', d: 'Learn the shell, permissions, processes and system tools.' }
    ],
    platforms: [
      { n: 'GeeksforGeeks · Operating Systems', u: 'https://www.geeksforgeeks.org/operating-systems/', t: 'Tutorials + MCQs', d: 'Exam-oriented explanations with solved numerical problems.' },
      { n: 'MIT Missing Semester', u: 'https://missing.csail.mit.edu/', t: 'University lectures', d: 'Shell, Git, debugging and profiling for real system work.' },
      { n: 'OSDev Wiki', u: 'https://wiki.osdev.org/', t: 'Open encyclopedia', d: 'Low-level details on kernels, paging and filesystems.' },
      { n: 'Linux man7.org', u: 'https://man7.org/linux/man-pages/', t: 'Reference', d: 'Authoritative manual pages for Linux syscalls and commands.' }
    ],
    quizLinks: [
      { n: 'GeeksforGeeks OS MCQs', u: 'https://www.geeksforgeeks.org/operating-systems-mcq-questions-with-answers/', d: 'Scheduling, deadlock, memory and file system MCQs.' },
      { n: 'IndiaBIX Operating Systems', u: 'https://www.indiabix.com/operating-system/', d: 'Classic placement-style objective questions.' }
    ]
  },
  dsa: {
    primary: { n: 'CP Algorithms · Free Handbook', u: 'https://cp-algorithms.com/' },
    level: 'Beginner → Advanced', hours: '80–120 hours',
    prereqs: ['One programming language (Python, Java, C++ or JavaScript)', 'Basic complexity intuition'],
    outcomes: ['Pick the right data structure for time and space constraints', 'Analyse worst/average time complexity rigorously', 'Implement hashing, recursion, heaps, BFS/DFS, sorting and DP', 'Solve placement coding rounds with clear complexity justification'],
    overview: [
      'Data Structures and Algorithms is the technical core of almost every software placement. It is not about memorising code — it is about matching a problem\'s access pattern to a structure (array, hash map, heap, tree, graph) and proving your solution fits the time limit.Complexity analysis is the language in which you justify every choice.',
      'This course covers arrays and linked lists, stacks and queues, trees and sorting, Big-O analysis, hashing, recursion/backtracking, searching, heaps, graphs and dynamic programming. Every lesson includes a long narrated walkthrough, detailed notes with worked code, complexity tables and links to visualisers and free problem sets.',
      'Study tip: use VisuAlgo to watch a structure or algorithm step by step, then implement it from memory and solve 5–10 problems on that single topic before moving on. Explain the complexity out loud after each solution.'
    ],
    path: [
      { t: 'Step 1 · Complexity & Linear Structures', u: 'https://cp-algorithms.com/', d: 'Big-O, arrays, linked lists, stacks, queues and amortised analysis.' },
      { t: 'Step 2 · Sorting, Searching & Hashing', u: 'https://visualgo.net/en/sorting', d: 'Binary search, lower/upper bound, merge/quick sort, hash tables.' },
      { t: 'Step 3 · Trees, Heaps & Recursion', u: 'https://visualgo.net/en/bst', d: 'BST, traversals, heap priority queue, recursion and backtracking.' },
      { t: 'Step 4 · Graphs', u: 'https://cp-algorithms.com/graph/graph_theory.html', d: 'BFS, DFS, topological order, Dijkstra and shortest paths.' },
      { t: 'Step 5 · Dynamic Programming', u: 'https://cp-algorithms.com/dynamic_programming/intro_to_dynamic_programming.html', d: 'Memoization, tabulation, knapsack and sequence DP patterns.' }
    ],
    platforms: [
      { n: 'VisuAlgo · Algorithm Visualisations', u: 'https://visualgo.net/en', t: 'Interactive visuals', d: 'Step through sorting, trees, graphs, heaps and DP visually.' },
      { n: 'GeeksforGeeks · DSA', u: 'https://www.geeksforgeeks.org/data-structures/', t: 'Tutorials + practice', d: 'Huge library of explanations, code and MCQs.' },
      { n: 'Khan Academy · Algorithms', u: 'https://www.khanacademy.org/computing/computer-science/algorithms', t: 'Free course', d: 'Gentle introduction to asymptotic notation, searching and sorting.' },
      { n: 'LeetCode Explore', u: 'https://leetcode.com/explore/', t: 'Coding problems', d: 'Structured topic tracks with instant judging.' },
      { n: 'HackerRank · Data Structures', u: 'https://www.hackerrank.com/domains/data-structures', t: 'Coding problems', d: 'Beginner to advanced challenges in multiple languages.' }
    ],
    quizLinks: [
      { n: 'GeeksforGeeks DSA MCQs', u: 'https://www.geeksforgeeks.org/data-structures-mcq-questions-with-answers/', d: 'Objective questions with detailed explanations.' },
      { n: 'IndiaBIX Data Structures', u: 'https://www.indiabix.com/data-structures-and-algorithms/', d: 'Placement-style DSA quizzes.' }
    ]
  },
  web: {
    primary: { n: 'MDN Web Docs · Learn Web Development', u: 'https://developer.mozilla.org/en-US/docs/Learn' },
    level: 'Beginner → Full Stack', hours: '60–90 hours',
    prereqs: ['Basic computer usage', 'Curiosity about how websites work'],
    outcomes: ['Build semantic, accessible and responsive pages with HTML/CSS', 'Write modern JavaScript that manipulates the DOM and calls APIs', 'Build React interfaces with state, props and effects', 'Create Express REST APIs backed by MongoDB and deploy securely'],
    overview: [
      'Web development is the most directly demonstrable skill in a placement: you can build and deploy a real application that an interviewer can click through. The foundation is HTML (structure), CSS (presentation) and JavaScript (behaviour); on top of that sit React for interfaces and Node/Express/MongoDB for backends.',
      'This course walks from HTML/CSS and responsive layout through DOM events, async JavaScript, React components, REST APIs, MongoDB and authentication/deployment. Each lesson includes a narrated lecture, long notes with runnable code, and direct links to MDN, web.dev, freeCodeCamp and The Odin Project for deeper study.',
      'Study tip: build one small project alongside the course — for example a task manager with a React frontend and an Express + MongoDB API. Deploy it publicly (Cloudflare Pages, Vercel or Render) so you can show a live link in your resume.'
    ],
    path: [
      { t: 'Step 1 · HTML & CSS Foundations', u: 'https://developer.mozilla.org/en-US/docs/Learn/HTML', d: 'Semantic markup, forms, selectors, box model and layout.' },
      { t: 'Step 2 · CSS Layout & Responsive Design', u: 'https://web.dev/learn/css', d: 'Flexbox, Grid, media queries and fluid units.' },
      { t: 'Step 3 · JavaScript & DOM', u: 'https://javascript.info/', d: 'Variables, functions, arrays, DOM, events and async/await.' },
      { t: 'Step 4 · React', u: 'https://react.dev/learn', d: 'Components, props, state, effects and thinking in React.' },
      { t: 'Step 5 · Node, Express, MongoDB & Deploy', u: 'https://www.theodinproject.com/paths/full-stack-javascript', d: 'REST APIs, document databases, auth and production deployment.' }
    ],
    platforms: [
      { n: 'freeCodeCamp · Responsive Web & JS', u: 'https://www.freecodecamp.org/learn/', t: 'Free certifications', d: 'Project-based curriculum with browser-based tests.' },
      { n: 'The Odin Project', u: 'https://www.theodinproject.com/', t: 'Free full-stack path', d: 'Industry-style projects from HTML to Rails/Node and deployment.' },
      { n: 'web.dev · Learn', u: 'https://web.dev/learn', t: 'Modern best practices', d: 'Performance, accessibility, CSS and JavaScript guides from the Chrome team.' },
      { n: 'W3Schools · Web Tutorials', u: 'https://www.w3schools.com/', t: 'Quick reference + quiz', d: 'Try-it-yourself editor and short quizzes on every topic.' },
      { n: 'OWASP Top 10', u: 'https://owasp.org/www-project-top-ten/', t: 'Security guide', d: 'Understand XSS, injection and broken authentication.' }
    ],
    quizLinks: [
      { n: 'W3Schools HTML/CSS/JS Quizzes', u: 'https://www.w3schools.com/quiztest/default.asp', d: 'Interactive checks across the whole web stack.' },
      { n: 'freeCodeCamp Certification Tests', u: 'https://www.freecodecamp.org/learn/', d: 'Hands-on coding challenges that verify real skills.' }
    ]
  },
  cn: {
    primary: { n: 'Kurose & Ross · Computer Networking', u: 'https://www.kurose-ross.com/' },
    level: 'Intermediate', hours: '40–55 hours',
    prereqs: ['Basic networking usage', 'Binary arithmetic and basic algebra'],
    outcomes: ['Map data flow across the OSI and TCP/IP layers', 'Calculate subnets, CIDR ranges and usable hosts accurately', 'Explain TCP reliability, congestion control and UDP trade-offs', 'Understand DNS, HTTP, routing protocols and network security'],
    overview: [
      'Computer Networks explains how a request travels from your browser across switches, routers and autonomous systems to a server and back. Placement tests love layered architecture, IP subnetting, TCP vs UDP, DNS/HTTP and routing protocols, so a solid conceptual model plus numerical practice goes a long way.',
      'This course covers network types and topologies, OSI/TCP-IP encapsulation, physical/data-link frames and MAC addressing, IP addressing and subnetting, TCP/UDP, DNS and HTTP, routing protocols (RIP, OSPF, BGP), application protocols (SMTP, IMAP, FTP) and network security/TLS. Every lesson includes long narrated notes, worked calculations and links to free courses and RFCs.',
      'Study tip: draw the packet encapsulation stack and label source/destination addresses at every hop. Practise subnetting with binary until /26, /27 and /30 feel automatic.'
    ],
    path: [
      { t: 'Step 1 · Layered Architecture', u: 'https://www.cloudflare.com/learning/network-layer/what-is-the-osi-model/', d: 'OSI 7 layers, TCP/IP 4 layers and encapsulation.' },
      { t: 'Step 2 · Link & Network Layer', u: 'https://www.cloudflare.com/learning/network-layer/what-is-an-ip-address/', d: 'MAC addresses, Ethernet frames, IPv4, CIDR and subnetting.' },
      { t: 'Step 3 · Transport Layer', u: 'https://www.cloudflare.com/learning/network-layer/tcp-vs-udp/', d: 'TCP handshake, flow/congestion control, UDP and ports.' },
      { t: 'Step 4 · Application Layer', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', d: 'DNS records, HTTP methods/status codes, SMTP/IMAP/FTP.' },
      { t: 'Step 5 · Routing & Security', u: 'https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/', d: 'RIP, OSPF, BGP, firewalls, encryption and TLS.' }
    ],
    platforms: [
      { n: 'Kurose & Ross · Book Chapters (free PDF)', u: 'https://www.kurose-ross.com/', t: 'University textbook', d: 'University-level text with problems and Wireshark labs.' },
      { n: 'Cloudflare Learning Center', u: 'https://www.cloudflare.com/learning/', t: 'Free explainers', d: 'Clear visual articles on DNS, TCP, TLS, BGP and DDoS.' },
      { n: 'Cisco Networking Academy', u: 'https://www.netacad.com/', t: 'Free intro courses', d: 'Networking basics, routing and switching fundamentals.' },
      { n: 'GeeksforGeeks · Computer Networks', u: 'https://www.geeksforgeeks.org/computer-networks/', t: 'Placement notes', d: 'Layer-wise notes, subnetting examples and MCQs.' },
      { n: 'RFC Editor', u: 'https://www.rfc-editor.org/', t: 'Primary standards', d: 'Read the actual specifications (RFC 9293 TCP, RFC 5321 SMTP).' }
    ],
    quizLinks: [
      { n: 'GeeksforGeeks CN MCQs', u: 'https://www.geeksforgeeks.org/computer-networks-mcq-questions-with-answers/', d: 'Layer, protocol and subnetting questions.' },
      { n: 'IndiaBIX Computer Networks', u: 'https://www.indiabix.com/computer-networks/', d: 'Classic objective placement questions.' }
    ]
  },
  verbal: {
    primary: { n: 'Purdue OWL · Grammar & Writing', u: 'https://owl.purdue.edu/owl/general_writing/grammar/index.html' },
    level: 'All levels', hours: '25–40 hours',
    prereqs: ['Basic reading and writing in English'],
    outcomes: ['Identify all parts of speech and their function in a sentence', 'Use tenses, articles and prepositions accurately', 'Correct subject-verb agreement, modifiers and parallelism errors', 'Tackle synonyms, reading comprehension, para jumbles and formal emails'],
    overview: [
      'Verbal ability is often the deciding round in campus placements because everyone has the technical skills on paper. It tests precision: subject-verb agreement, tenses, articles, prepositions, vocabulary in context, comprehension and coherent paragraph structure. These are habits built through deliberate reading and rule-based practice.',
      'This course is organised as a complete grammar-to-application path: parts of speech, tenses, agreement, articles/prepositions, vocabulary, sentence correction, active/passive voice, reading comprehension, para jumbles and idioms/email writing. Each lesson includes narrated examples, long notes with error-analysis checklists and links to free grammar references and practice sets.',
      'Study tip: keep an error log. Whenever you get a sentence-correction or para-jumble question wrong, write the exact rule you missed and revisit it after three days; this converts mistakes into marks quickly.'
    ],
    path: [
      { t: 'Step 1 · Grammar Foundations', u: 'https://owl.purdue.edu/owl/general_writing/grammar/index.html', d: 'Parts of speech, sentence structure and modifiers.' },
      { t: 'Step 2 · Tenses, Agreement & Articles', u: 'https://www.britishcouncil.org/english/grammar/tenses', d: 'Verb tenses, subject-verb agreement, articles and prepositions.' },
      { t: 'Step 3 · Sentence Correction & Voice', u: 'https://owl.purdue.edu/owl/general_writing/grammar/active_and_passive_voice.html', d: 'Parallelism, pronouns, dangling modifiers and voice.' },
      { t: 'Step 4 · Vocabulary in Context', u: 'https://www.merriam-webster.com/', d: 'Roots, prefixes, suffixes, synonyms and antonyms.' },
      { t: 'Step 5 · Comprehension & Professional Writing', u: 'https://owl.purdue.edu/owl/general_writing/communication/email_etiquette.html', d: 'Main idea, inference, para jumbles and email etiquette.' }
    ],
    platforms: [
      { n: 'Purdue OWL', u: 'https://owl.purdue.edu/', t: 'Reference', d: 'Authoritative free guide to grammar, style and academic writing.' },
      { n: 'Khan Academy · Grammar', u: 'https://www.khanacademy.org/humanities/grammar', t: 'Free course', d: 'Interactive lessons on parts of speech and punctuation.' },
      { n: 'IndiaBIX · English', u: 'https://www.indiabix.com/english/', t: 'Placement practice', d: 'Thousands of solved verbal questions by topic.' },
      { n: 'Cambridge Dictionary', u: 'https://dictionary.cambridge.org/', t: 'Dictionary', d: 'Meanings, collocations, idioms and grammar notes.' },
      { n: 'British Council · Grammar', u: 'https://www.britishcouncil.org/english/grammar', t: 'Free lessons', d: 'Clear explanations of tenses, articles and prepositions.' }
    ],
    quizLinks: [
      { n: 'IndiaBIX English Test', u: 'https://www.indiabix.com/english/online-test/', d: 'Timed mixed verbal practice tests.' },
      { n: 'W3Schools English Quiz', u: 'https://www.w3schools.com/english/english_quiz.asp', d: 'Quick grammar checks.' }
    ]
  },
  apt: {
    primary: { n: 'Khan Academy · Math & Reasoning', u: 'https://www.khanacademy.org/math' },
    level: 'Beginner → Placement level', hours: '30–50 hours',
    prereqs: ['School-level arithmetic (fractions, percentages, algebra)'],
    outcomes: ['Solve percentages, ratios, profit/loss and interest problems quickly', 'Apply work-rate, speed and averages shortcuts', 'Handle permutations, combinations and probability accurately', 'Decode number series, coding-decoding, blood relations and directions'],
    overview: [
      'Aptitude tests measure speed and accuracy with fundamental maths and logic rather than advanced theory. The trick is recognising the pattern of a problem in seconds and applying a clean formula or diagram. Most questions are variations on percentages, ratios, rates, counting and logical patterns.',
      'This course covers percentages and ratios, time/speed/work, logical reasoning, profit and loss, simple and compound interest, averages, permutations and combinations, probability, coding-decoding and blood relations/directions. Every lesson has a narrated step-by-step explanation, formula notes, worked calculations and links to free practice sets.',
      'Study tip: memorise the fraction-to-percentage table, squares up to 25, cubes up to 12 and common Pythagorean triples. Then solve timed sets of 15–20 questions and review every shortcut you missed.'
    ],
    path: [
      { t: 'Step 1 · Percentages & Ratios', u: 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates', d: 'Fraction-percentage conversion, percent change and proportion.' },
      { t: 'Step 2 · Arithmetic Word Problems', u: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:eqns/rate-problems', d: 'Speed, work rate, averages, profit/loss and interest.' },
      { t: 'Step 3 · Counting & Probability', u: 'https://www.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations', d: 'Factorials, nPr, nCr, AND/OR rules and conditional probability.' },
      { t: 'Step 4 · Logical Reasoning', u: 'https://www.indiabix.com/logical-reasoning/', d: 'Series, coding-decoding, directions and blood relations.' },
      { t: 'Step 5 · Timed Practice', u: 'https://www.indiabix.com/aptitude/', d: 'Mock tests to build speed and accuracy under pressure.' }
    ],
    platforms: [
      { n: 'Khan Academy · Math', u: 'https://www.khanacademy.org/math', t: 'Free course', d: 'Courses from arithmetic to probability with adaptive practice.' },
      { n: 'IndiaBIX · Aptitude & Reasoning', u: 'https://www.indiabix.com/aptitude/', t: 'Placement practice', d: 'Topic-wise solved questions and timed online tests.' },
      { n: 'Math is Fun', u: 'https://www.mathsisfun.com/', t: 'Visual explanations', d: 'Clear illustrated explanations of percentages, probability and more.' },
      { n: 'Art of Problem Solving · Wiki', u: 'https://artofproblemsolving.com/wiki', t: 'Free wiki', d: 'Detailed solutions to challenging counting and number problems.' }
    ],
    quizLinks: [
      { n: 'IndiaBIX Quantitative Aptitude Test', u: 'https://www.indiabix.com/aptitude/online-test/', d: 'Timed mixed aptitude mock tests.' },
      { n: 'IndiaBIX Reasoning Test', u: 'https://www.indiabix.com/logical-reasoning/online-test/', d: 'Timed logical reasoning practice.' }
    ]
  }
};

/* Full explanations for every short placeholder explanation in js/data.js */
const QUIZ_EXPLAIN = {
  'dbms|Which command removes a table completely?': 'DROP is DDL: it deletes the table definition along with all its rows, indexes and constraints. DELETE removes only matching rows and keeps the table; TRUNCATE removes all rows but keeps the schema.',
  'dbms|Which clause filters groups?': 'WHERE filters individual rows before grouping, while HAVING filters the grouped results after GROUP BY and can test aggregate values such as COUNT(*) > 2.',
  'dbms|The A in ACID means': 'Atomicity guarantees a transaction is all-or-nothing: either every statement commits or none of its effects remain after a ROLLBACK.',
  'dbms|A foreign key refers to': 'A foreign key is a column whose values must match a primary or unique key in another (or the same) table, enforcing referential integrity between related rows.',
  'py|Which type is immutable?': 'A tuple cannot be modified after creation, unlike a list, dict or set. Because it is immutable and hashable (when its elements are), a tuple can be used as a dictionary key.',
  'py|Keyword to define a function?': 'Python uses def followed by the function name and parameter list, for example def add(a, b): return a + b.',
  'py|What does len([1,2,3]) return?': 'len() returns the number of items in a container. The list [1, 2, 3] contains three elements, so len returns 3 (indices are 0, 1, 2).',
  'py|Which handles exceptions?': 'try/except wraps risky code and catches a matching exception so the program can recover or report a clear error instead of terminating with a traceback.',
  'os|Which scheduling can starve long jobs?': 'SJF (Shortest Job First) always prefers the shortest burst time, so a continuous stream of short jobs can postpone a long job indefinitely — a problem called starvation, fixed by aging.',
  'os|A page fault means': 'A page fault occurs when a process references a virtual page not currently resident in physical RAM; the OS loads it from disk or resolves the mapping and restarts the instruction. It is not necessarily an error.',
  'os|Which is a deadlock condition?': 'Circular wait is one of Coffman\'s four necessary deadlock conditions: each process waits for a resource held by the next process in a cycle. The others are mutual exclusion, hold-and-wait and no preemption.',
  'os|Threads of a process share': 'Threads share the process\'s address space (heap, code, data) and open file descriptors, which makes communication fast but requires synchronisation; each thread still has its own stack, registers and program counter.',
  'dsa|A stack follows': 'LIFO means Last-In, First-Out: the most recently pushed element is the first one popped, like a stack of plates. Queues are FIFO (First-In, First-Out).',
  'dsa|Binary search needs data that is': 'Binary search compares the middle element to the target and discards half the range based on the ordering, so the collection must be sorted; on unsorted data the result is meaningless.',
  'dsa|BFS uses a': 'Breadth-First Search explores vertices level by level, so it uses a FIFO queue to hold the next nodes to visit (DFS uses a stack or recursion).',
  'dsa|Average HashMap lookup is': 'A hash map maps keys to buckets via a hash function, giving O(1) average lookup when the load factor is controlled; worst case is O(n) if many keys collide.',
  'web|HTML stands for': 'HTML stands for HyperText Markup Language. It is a markup language that defines the structure and meaning of a web page using elements/tags.',
  'web|Which method creates a resource in REST?': 'POST creates a new resource (typically returning 201 Created). GET reads, PUT replaces, PATCH partially updates and DELETE removes a resource.',
  'web|Which hook holds state in React?': 'useState lets a function component store a value across renders; calling its setter triggers a re-render. useEffect handles side effects instead.',
  'web|CSS property for text colour?': 'The CSS color property sets the foreground/text colour (for example color: #5b3df5). background-color sets the background, and there is no font-color property.',
  'cn|Which layer routes packets?': 'The Network layer (Layer 3) is responsible for logical addressing (IP) and forwarding packets between networks via routers. Switches forward frames at the Data Link layer.',
  'cn|An IPv4 address has': 'An IPv4 address is 32 bits, written as four 8-bit decimal octets (0–255 each). IPv6 uses 128 bits to provide a vastly larger address space.',
  'cn|HTTPS uses port': 'HTTPS is HTTP over TLS and uses TCP port 443 by default; plain HTTP uses port 80, FTP uses 20/21 and SSH uses 22.',
  'cn|Which device uses MAC addresses?': 'A switch learns MAC addresses and forwards Ethernet frames only to the port where the destination MAC is located. Routers use IP addresses to forward packets between networks.',
  'apt|Average of 10, 20 and 30?': 'Sum = 10 + 20 + 30 = 60, count = 3, so average = 60 / 3 = 20.',
  'apt|Cost 100, sold 120. Profit percent?': 'Profit = SP − CP = 120 − 100 = 20. Profit percent is always on cost price: (20 / 100) × 100 = 20%.',
  'apt|Probability of heads on a fair coin?': 'A fair coin has 2 equally likely outcomes (heads, tails) and 1 favourable outcome, so P(heads) = 1/2.',
  'apt|Value of 5C2?': '5C2 = 5! / (2! × 3!) = (5 × 4) / (2 × 1) = 10 unordered ways to choose 2 items from 5.',
  'verbal|She ___ to work daily.': '"She" is third-person singular and "daily" signals simple present habit, so the verb takes -s: goes.',
  'verbal|Plural of "child"?': '"Child" forms an irregular plural by adding -ren: children (not childs). Other irregulars: man→men, woman→women, foot→feet, mouse→mice.',
  'verbal|___ honest man.': 'Use "an" before a vowel SOUND. The h in honest is silent, so the word begins with a vowel sound: "an honest man".',
  'verbal|Synonym of "rapid"': '"Rapid" means very fast, so "fast" is the closest synonym; "slow" and "dull" are closer to antonyms.',
  'verbal|Antonym of "expand"': '"Expand" means to grow or widen, so its opposite is "shrink" (to become smaller).',
  'verbal|Each of the boys ___ a pen.': '"Each" is always grammatically singular even when followed by a plural noun ("of the boys"), so the verb is "has".',
  'verbal|I have lived here ___ 2020.': 'Use "since" with a specific starting point in time (since 2020) and present perfect; use "for" with a duration (for three years).',
  'verbal|He is good ___ maths.': 'The fixed collocation is "good at" a subject or skill: good at maths, good at swimming. "Good in" is not standard here.',
  'verbal|Passive of "He wrote a letter"': 'The object "a letter" becomes the subject, "wrote" (simple past) becomes "was written" (be + past participle in the same tense), and the original subject becomes "by him".',
  'verbal|Correct spelling': '"Receive" follows the i-before-e rule except after c (cei-), so "receive" is correct; "recieve" and "receeve" are misspellings.',
  'verbal|If I ___ rich, I would travel.': 'This is a second conditional (hypothetical present), which uses "If + simple past" with "would + base verb": If I were rich, I would travel. "Were" is the formal subjunctive for all persons.',
  'verbal|Neither the teacher nor the students ___ ready.': 'With neither…nor, the verb agrees with the nearer subject. "The students" is plural and nearer, so "were" is correct.',
  'verbal|"Break the ice" means': '"Break the ice" is an idiom meaning to ease initial awkwardness and start a conversation, for example with a friendly opening remark.',
  'verbal|Synonym of "meticulous"': '"Meticulous" means showing great attention to detail, so "careful" (or thorough) is the synonym; "careless" is the antonym.',
  'verbal|By next year, she ___ her degree.': '"By next year" is a future deadline with completion before it, requiring future perfect: "will have completed".',
  'java|Which keyword lets a class inherit from another class?': 'A subclass uses extends to inherit fields and methods from a superclass (class Dog extends Animal). Java allows only one class parent, but a class can implement many interfaces to gain multiple inheritance of type.',
  'java|Which method runs automatically when an object is created?': 'A constructor initialises a newly allocated object and runs automatically when new is used. It has the same name as the class and no return type; if you write none, Java supplies a default no-arg constructor.',
  'java|Which keyword calls the parent class constructor?': 'super() invokes the superclass constructor and must be the first statement in a subclass constructor. Without it, Java inserts an implicit super() call, which fails to compile if the parent has only parameterized constructors.',
  'java|An abstract class in Java can contain…': 'Abstract classes may mix abstract methods (no body, forcing subclasses to implement them) with concrete implemented methods and fields. Use an abstract class when related classes share state as well as behaviour.',
  'java|Which access modifier makes a member visible only inside its own class?': 'private restricts access to the declaring class, hiding internal state (encapsulation). Outside classes must use public getters/setters, which can validate mutations and protect invariants.',
  'java|Which of these can NOT be overridden in a subclass?': 'final methods cannot be overridden, which lets a base class lock in critical behaviour (like String.length()). final on a class also prevents inheritance entirely; static methods are hidden rather than overridden.',
  'dbms|Which key uniquely identifies each row in a table?': 'A primary key uniquely identifies every row, is implicitly NOT NULL, and is backed by a unique index. It may be a single column or a composite of several columns, and it is chosen from the table\'s candidate keys.',
  'dbms|Which join returns only rows with matches in both tables?': 'INNER JOIN keeps only rows where the join condition matches on both sides. Use LEFT JOIN when you must preserve every row from the left table even when no matching row exists on the right.',
  'dbms|Which normal form removes partial dependency?': '2NF removes partial dependency of a non-key attribute on part of a composite key — every non-key column must depend on the WHOLE key. It builds on 1NF (atomic values); 3NF then removes transitive dependencies.',
  'py|Which symbol starts a comment in Python?': 'Python comments start with # and continue to the end of the line; everything after # is ignored by the interpreter. Multi-line explanatory strings use triple quotes, and docstrings document modules, classes and functions.',
  'py|Which of these is immutable?': 'Tuples cannot be changed after creation, unlike lists, dicts or sets. That makes tuples hashable (when their elements are), so they can be dictionary keys and are slightly lighter in memory.',
  'py|What does [1,2,3][-1] return?': 'Index -1 is the last element (3); -2 is the second-last, and so on. Positive indices start at 0 from the front, while Python raises IndexError only when an index is out of range.',
  'py|What does *args do in a function definition?': '*args collects extra positional arguments into a tuple, letting a function accept any number of positional inputs. **kwargs similarly collects extra keyword arguments into a dict.',
  'py|By convention, what is the first parameter of an instance method?': 'self refers to the instance the method is called on and must be the first parameter of an instance method. It lets the method read and update attributes such as self.name; the name is a convention, not Python syntax.',
  'os|A running instance of a program is called a...': 'A process is a program in execution with its own address space, PCB, registers and open files. A thread is a lighter unit inside a process that shares its memory with sibling threads.',
  'os|Which of these is NOT an OS function?': 'Compiling HTML is not an OS job — browsers parse and render HTML, and compilers handle programming languages. The OS manages processes, memory, files and I/O devices.',
  'os|Which scheduling algorithm gives each process a fixed time quantum?': 'Round Robin assigns each Ready process a fixed time quantum and then moves it to the back of the queue, giving fair response times for time-sharing. Too small a quantum causes excessive context switches; too large one behaves like FCFS.',
  'os|Paging helps to avoid...': 'Fixed-size frames in paging eliminate external fragmentation (unusable scattered holes), though small internal fragmentation remains within the last frame. Segmentation, by contrast, uses variable sizes and suffers external fragmentation.',
  'os|Which of these is NOT a necessary condition for deadlock?': 'Coffman\'s necessary conditions are mutual exclusion, hold-and-wait, no preemption and circular wait (so "preemption" alone is not one — the condition is NO preemption). Breaking any one condition prevents deadlock.',
  'os|A semaphore is used to...': 'A semaphore is an integer counter with atomic wait()/signal() operations used to coordinate access to shared resources and signal between threads. A counting semaphore can allow up to N concurrent users; a binary semaphore acts like a lock.',
  'dsa|Accessing an array element by index takes...': 'Array elements are stored contiguously, so the address of index i is base + i × element_size — one arithmetic step, O(1). Inserting in the middle is O(n) because elements must shift.',
  'dsa|A stack follows which order?': 'LIFO (Last-In, First-Out): the most recently pushed element is popped first, like a pile of plates. Stacks power recursion, undo/redo, expression evaluation and DFS; queues are FIFO.',
  'dsa|Binary search requires the array to be...': 'Binary search compares the middle element and discards half the range each iteration, which is only valid on sorted data. It runs in O(log n) time versus O(n) for linear search, needing about 30 steps for a billion items.',
  'dsa|What is the worst-case time of bubble sort?': 'Bubble sort repeatedly compares and swaps adjacent pairs; on reversed input it needs roughly n(n−1)/2 comparisons, so O(n²). Merge sort and heap sort guarantee O(n log n) in the worst case.',
  'dsa|In-order traversal of a BST gives...': 'In-order traversal visits left subtree, node, then right subtree. Because a BST keeps smaller keys left and larger keys right, this always yields ascending sorted order.',
  'dsa|BFS uses which data structure?': 'BFS explores level by level and uses a FIFO queue so earlier-discovered vertices are expanded first. This guarantees shortest path in number of edges on an unweighted graph; DFS uses a stack/recursion.',
  'web|Which tag creates a hyperlink?': 'The anchor tag <a href="url">text</a> creates a hyperlink. <link> is used in <head> to attach stylesheets and icons; there are no <href> or <url> tags.',
  'web|Which CSS property changes text color?': 'The color property sets the text (foreground) colour, e.g. color: #5b3df5. background-color sets the area behind the text; font-color is not a valid CSS property.',
  'web|Which keyword declares a block-scoped variable?': 'let (and const) are block-scoped: they exist only inside the nearest { ... } block and cannot be redeclared in the same scope. var is function-scoped and hoisted, which leads to surprising bugs.',
  'web|Which method selects an element by its id?': 'document.getElementById("x") returns the single element with that id, or null. For class, attribute or complex selectors use querySelector / querySelectorAll.',
  'web|Which hook manages state in a function component?': 'useState adds local state to a function component and returns [value, setter]; calling the setter triggers a re-render. useEffect manages side effects such as fetching and subscriptions.',
  'web|Node.js runs JavaScript on the...': 'Node.js is a server-side JavaScript runtime built on Chrome\'s V8 engine with an event loop and non-blocking I/O, making it suitable for APIs, CLIs and real-time services.',
  'cn|How many layers are in the OSI model?': 'The OSI reference model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation and Application. The practical internet model, TCP/IP, has 4 layers.',
  'cn|Which device connects different networks?': 'A router operates at Layer 3 (Network), uses IP addresses and routing tables, and forwards packets between different networks. A switch connects devices within one LAN using MAC addresses.',
  'cn|How many bits is an IPv4 address?': 'IPv4 addresses are 32 bits, written as four decimal octets (e.g. 192.168.1.10). IPv6 addresses are 128 bits to solve IPv4 exhaustion.',
  'cn|Which protocol is connection-oriented?': 'TCP sets up a three-way handshake (SYN, SYN-ACK, ACK) and provides ordered, acknowledged, retransmitted delivery with flow and congestion control. UDP is connectionless and faster but gives no delivery guarantee.',
  'cn|What does DNS do?': 'DNS resolves human-readable domain names (example.com) to IP addresses using a hierarchical system of root, TLD and authoritative servers with cached records (A, AAAA, CNAME, MX, TXT).',
  'cn|Which HTTP status code means Not Found?': '404 Not Found means the server could not find the requested resource. 200 means success, 301 a permanent redirect, 401 missing authentication, 403 forbidden and 500 a server error.',
  'apt|What is 20% of 250?': '20% means 20/100 = 1/5, so 250 × 20 / 100 = 50. Using the fraction shortcut (1/5 of 250) gives the same answer mentally.',
  'apt|If A:B = 2:3 and A = 10, what is B?': '2 ratio parts correspond to 10, so one part = 5 and B = 3 × 5 = 15. Ratio problems are fastest when you first find the value of one part.',
  'apt|A does a job in 10 days and B in 15 days. Together they take...': 'Add work rates, not days: A does 1/10 per day and B 1/15 per day, so together 1/10 + 1/15 = (3+2)/30 = 1/6 of the job per day → 6 days total.',
  'apt|A car travels 150 km in 3 hours. What is its speed?': 'Speed = Distance / Time = 150 / 3 = 50 km/h. Keep units consistent; to convert km/h to m/s multiply by 5/18.',
  'apt|Find the next term: 2, 6, 12, 20, 30, ?': 'Successive differences are +4, +6, +8, +10, so the next difference increases by 2 to +12 and the next term is 30 + 12 = 42. Equivalently the nth term is n(n+1): 1×2, 2×3, 3×4, …, 6×7 = 42.',
  'apt|What is the simple interest on 1000 at 10% for 2 years?': 'SI = P × R × T / 100 = 1000 × 10 × 2 / 100 = 200, so the total amount is 1200. Simple interest is computed only on the original principal each year; compound interest would give 210.'
};

const deepFor = (cid, i) => (DEEP[cid] || [])[i] || null;
const courseSrc = cid => COURSE_SOURCES[cid] || null;

/* Build timed narration segments (one per slide + intro + recap), always >= 60 seconds */
function voiceSegments(L) {
  if (!L) return [];
  if (L._segs && L._segs.length) return L._segs;
  const D = L._deep || null;
  const first = L.slides && L.slides[0] ? L.slides[0] : { h: L.t, b: [] };
  const intro = D
    ? `${L.t}. ${D.expl}`
    : `${L.t}. ${(first.b || []).join('. ')}. Let us go through each part carefully.`;
  const segs = [{ text: intro, slide: 0, kind: 'intro' }];
  (L.slides || []).forEach((s, i) => {
    const parts = [s.h + '.', ...(s.b || [])];
    const c = D && D.concepts ? D.concepts[i] : null;
    if (c) parts.push(`${c[0]}. ${c[1]}`);
    else if (s.detail) parts.push(s.detail);
    if (i === 0 && D && D.example && D.example[1]) parts.push('Worked example. ' + D.example[1]);
    segs.push({ text: parts.join(' ').replace(/\s+/g, ' ').trim(), slide: i, kind: 'slide' });
  });
  if (D) {
    const recap = `Now let us review the common mistakes. ${D.mistakes.join(' ')} ` +
      `Key ideas to remember: ${D.concepts.map(c => c[0]).join('; ')}. ` +
      `For deeper study, visit ${D.sources.map(s => s[0]).join(', ')}. ` +
      `After this lecture, take the quiz to check what you have learned.`;
    segs.push({ text: recap, slide: Math.max(0, (L.slides || []).length - 1), kind: 'recap' });
  }
  let sumW = 0;
  segs.forEach(s => { s.w = (s.text.match(/\S+/g) || []).length; sumW += s.w; });
  const total = Math.max(MIN_VIDEO_SECS, segs.length * 6, Math.round(sumW / WORDS_PER_SEC) + 6);
  let acc = 0;
  segs.forEach((s, i) => {
    s.start = acc;
    s.end = i === segs.length - 1
      ? total
      : Math.min(total - (segs.length - 1 - i) * 5, Math.max(acc + 5, Math.round(total * (s.w / Math.max(1, sumW)))));
    acc = s.end;
  });
  segs._total = total;
  L._segs = segs;
  L._dur = total;
  return segs;
}

const voiceDuration = L => { voiceSegments(L); return L._dur || MIN_VIDEO_SECS; };
const lessonScript = L => voiceSegments(L).map(s => s.text).join('\n\n');
const segAt = (L, t) => {
  const segs = voiceSegments(L);
  for (let i = 0; i < segs.length; i++) if (t < segs[i].end) return segs[i];
  return segs[segs.length - 1];
};

/* Long, structured, website-sourced notes for display, copy and Word export */
function lessonNotesHtml(L, cid) {
  const D = L._deep;
  const src = L.sources || [];
  const out = [];
  if (D) {
    out.push(`<h4>Detailed Explanation</h4>${D.expl.split(/\n\n/).map(p => `<p>${esc(p)}</p>`).join('')}`);
    out.push(`<h4>Key Concepts</h4>${D.concepts.map(c => `<div class="note-c"><b>${esc(c[0])}</b><p>${esc(c[1])}</p></div>`).join('')}`);
    if (D.example && D.example[0]) out.push(`<h4>Worked Example</h4><pre>${esc(D.example[0])}</pre><p>${esc(D.example[1] || '')}</p>`);
    out.push(`<h4>Common Mistakes to Avoid</h4><ul>${D.mistakes.map(m => `<li>${esc(m)}</li>`).join('')}</ul>`);
    out.push(`<h4>Key Takeaways</h4><ul>${(L.notes || []).slice(0, 10).map(n => `<li>${esc(n)}</li>`).join('')}</ul>`);
  } else {
    out.push(`<h4>Course Notes</h4><ul>${(L.notes || []).map(n => `<li>${esc(n)}</li>`).join('')}</ul>`);
  }
  if (src.length) {
    out.push(`<h4>Reference Websites</h4><ul class="src-links">${src.map(s =>
      `<li><a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])} ↗</a><div class="small muted">${esc(s[1])}</div></li>`).join('')}</ul>`);
  }
  const cs = courseSrc(cid);
  if (cs) out.push(`<p class="small muted" style="margin-top:10px">Primary course website: <a href="${esc(cs.primary.u)}" target="_blank" rel="noopener noreferrer">${esc(cs.primary.n)} ↗</a></p>`);
  return out.join('');
}

function lessonNotesPlain(L, cid) {
  const D = L._deep;
  const lines = [];
  lines.push(`${L.t} — ${(courseSrc(cid) || {}).n || ''} Course Notes`);
  lines.push('='.repeat(Math.max(20, L.t.length + 20)));
  if (D) {
    lines.push('', 'DETAILED EXPLANATION', D.expl);
    lines.push('', 'KEY CONCEPTS');
    D.concepts.forEach((c, i) => lines.push(`${i + 1}. ${c[0]}: ${c[1]}`));
    if (D.example && D.example[0]) lines.push('', 'WORKED EXAMPLE', D.example[0], D.example[1] || '');
    lines.push('', 'COMMON MISTAKES TO AVOID');
    D.mistakes.forEach(m => lines.push('- ' + m));
    lines.push('', 'KEY TAKEAWAYS');
    (L.notes || []).slice(0, 10).forEach(n => lines.push('- ' + n));
  } else {
    lines.push('', 'NOTES');
    (L.notes || []).forEach(n => lines.push('- ' + n));
  }
  if (L.sources && L.sources.length) {
    lines.push('', 'REFERENCE WEBSITES');
    L.sources.forEach(s => lines.push(`- ${s[0]}: ${s[1]}`));
  }
  const cs = courseSrc(cid);
  if (cs) lines.push('', `PRIMARY COURSE WEBSITE: ${cs.primary.n} — ${cs.primary.u}`);
  return lines.join('\n');
}

/* Enhance lessons, notes, narration and quizzes once at load time */
function enhanceCourses() {
  Object.keys(LESSONS_BY).forEach(cid => {
    const cs = courseSrc(cid);
    (LESSONS_BY[cid] || []).forEach((L, i) => {
      const D = deepFor(cid, i);
      if (D) {
        L._deep = D;
        L.expl = D.expl;
        L.concepts = D.concepts;
        L.example = D.example;
        L.mistakes = D.mistakes;
        L.sources = D.sources;
        (L.slides || []).forEach((s, k) => {
          if (D.concepts[k] && !s.detail) s.detail = D.concepts[k][1];
        });
        L.notes = [
          D.expl,
          ...D.concepts.map(c => `${c[0]}: ${c[1]}`),
          ...(D.example && D.example[1] ? ['Worked example: ' + D.example[1]] : []),
          ...D.mistakes.map(m => 'Avoid: ' + m)
        ];
      } else {
        L.sources = cs ? [cs.primary] : [];
        L.notes = (L.notes || []).concat((L.slides || []).flatMap(s => s.b || []));
      }
      L.script = lessonScript(L);
    });
  });
  Object.keys(BANKS).forEach(cid => {
    const cs = courseSrc(cid);
    (BANKS[cid] || []).forEach(q => {
      const key = cid + '|' + q.q;
      if (QUIZ_EXPLAIN[key]) q.e = QUIZ_EXPLAIN[key];
      else if (/^Correct answer:/i.test(q.e || '')) {
        q.e = String(q.e).replace(/^Correct answer:\s*/i, '') + '. Check the detailed lesson notes and reference websites for the full reasoning.';
      }
      if (cs) q.sources = [cs.primary, ...(cs.quizLinks || []).slice(0, 1)];
    });
  });
}
enhanceCourses();
