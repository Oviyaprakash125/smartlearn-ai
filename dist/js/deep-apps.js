/* deep-apps.js - Detailed, beginner-friendly lesson explanations for DSA, Web Dev, Networks, Verbal and Aptitude.
   Each entry matches LESSONS_BY[course][index] in js/data.js exactly. */
Object.assign(DEEP, {
dsa: [
  {
    expl: 'Data Structures & Algorithms (DSA) is about organising data so operations are fast and designing step-by-step procedures to solve problems within limits. Arrays and linked lists are the two simplest linear structures; every other structure (stacks, queues, trees, hash tables) builds on their trade-offs. Understanding memory layout explains why their time complexities differ.',
    concepts: [
      ['Array', 'Elements stored in contiguous memory, so address of index i = base + i × element_size. Random access is O(1). Insertion or deletion in the middle shifts elements and costs O(n); resizing a fixed array requires allocating a new one and copying (dynamic arrays double capacity to keep amortised append O(1)).'],
      ['Linked list', 'Each node stores data plus a pointer to the next node. Insertion or deletion at a known node is O(1) if you already hold its predecessor, but reaching index i takes O(n) because you must follow pointers. Extra memory is spent on pointers and access is poor for CPU cache locality.'],
      ['Variants', 'Singly linked list (one next pointer), doubly linked list (next and prev, enabling O(1) deletion given the node), and circular list (tail points back to head, useful for round-robin scheduling).'],
      ['Choosing between them', 'Use an array when you index frequently and rarely insert in the middle. Use a linked list when you mostly insert/delete at ends or already have node references (e.g. LRU cache with a doubly linked list + hash map).'],
      ['Complexity vocabulary', 'Time complexity measures how runtime grows with input size n, space complexity measures extra memory. Worst-case (Big-O), average-case and best-case are distinct; always state which one you mean in an interview.']
    ],
    example: ['class Node:\n    def __init__(self, val):\n        self.val, self.next = val, None\n\nhead = Node(10); head.next = Node(20)\n# insert 15 after head\nn = Node(15); n.next = head.next; head.next = n', 'The two pointer assignments relink the list without moving any existing data — O(1) once the insertion position is known. To insert at index k instead, you must first walk k nodes from head, costing O(k).'],
    mistakes: ['Saying linked lists always beat arrays for insertion — inserting at the end of a singly linked list without a tail pointer still requires an O(n) traversal.', 'Forgetting to handle an empty list or head insertion as a separate case in linked-list code.'],
    sources: [['VisuAlgo: Linked Lists Visualised', 'https://visualgo.net/en/list'], ['GeeksforGeeks: Arrays and Linked Lists', 'https://www.geeksforgeeks.org/data-structures/'], ['CP Algorithms: Data Structures', 'https://cp-algorithms.com/data_structures/']]
  },
  {
    expl: 'Stacks and queues are linear structures with restricted access patterns. A stack is Last-In First-Out (LIFO), like a pile of plates; a queue is First-In First-Out (FIFO), like a ticket counter. These restrictions are not limitations — they guarantee useful ordering properties used throughout compilers, browsers and graph algorithms.',
    concepts: [
      ['Stack operations', 'push adds to the top, pop removes the top, peek/top reads without removing. All are O(1). Applications: function call stack, expression evaluation and parenthesis matching, undo/redo, backtracking and depth-first search.'],
      ['Queue operations', 'enqueue adds at the rear, dequeue removes from the front; O(1) with a circular buffer or linked nodes. Applications: print/task queues, BFS, CPU and network packet scheduling, and buffering between producer and consumer.'],
      ['Array implementation trick', 'A naive queue built on an array shifts elements on dequeue (O(n)). A circular queue uses modulo arithmetic (rear = (rear+1) % capacity) so both enqueue and dequeue are O(1).'],
      ['Deque and priority queue', 'A deque (double-ended queue) supports insertion/removal at both ends and backs sliding-window maximum problems. A priority queue serves the highest-priority element next and is usually implemented with a heap (O(log n)), not a plain FIFO queue.'],
      ['Recursion and stack overflow', 'Every recursive call pushes a frame (parameters, local variables, return address) onto the call stack. Too many nested calls or a missing base case causes stack overflow.'],
      ['Common interview patterns', 'Valid parentheses and next greater element use a stack; level-order tree traversal, BFS shortest path and task scheduling use a queue.']
    ],
    example: ['stack = []\nfor ch in "({[]})":\n    if ch in "({[": stack.append(ch)\n    else:\n        if not stack or "({[".index(stack.pop()) != ")}]".index(ch):\n            print("Invalid"); break\nelse:\n    print("Valid" if not stack else "Unclosed")', 'Each opening bracket is pushed; each closing bracket must match the most recent unclosed opener (LIFO). At the end the stack must be empty. Trying this with a queue would fail because nesting order is lost.'],
    mistakes: ['Trying to pop from an empty stack or dequeue from an empty queue without checking — raises IndexError or returns undefined.', 'Using a plain list pop(0) in Python as a queue — that is O(n) because all elements shift; use collections.deque instead.'],
    sources: [['VisuAlgo: Stacks and Queues', 'https://visualgo.net/en/list'], ['GeeksforGeeks: Stack and Queue', 'https://www.geeksforgeeks.org/stack-data-structure/'], ['CP Algorithms: Stack', 'https://cp-algorithms.com/data_structures/stack_queue_modification.html']]
  },
  {
    expl: 'Trees model hierarchical data (folders, DOM, organisation charts) and enable fast search when kept balanced. Sorting arranges data in order so searching, merging and range queries become efficient. Balanced search trees and divide-and-conquer sorts are the backbone of many library and database implementations.',
    concepts: [
      ['Tree terminology', 'Root (top node), parent/child, leaf (no children), height (longest root-to-leaf edge count), depth (edges from root), degree (number of children). A binary tree has at most two children per node; a full binary tree has 0 or 2 children everywhere; a complete binary tree fills levels left to right.'],
      ['Binary Search Tree (BST)', 'For every node, left-subtree keys are smaller and right-subtree keys are larger. In-order traversal (left, node, right) yields sorted order. Balanced BSTs (AVL, Red-Black) guarantee O(log n) search/insert/delete; an unbalanced BST degrades to O(n) (a sorted input creates a linked list).'],
      ['Tree traversals', 'DFS: inorder (L-N-R, sorted for BST), preorder (N-L-R, copying a tree), postorder (L-R-N, deleting a tree). BFS: level-order using a queue. Recursive implementations are succinct; iterative ones use an explicit stack/queue.'],
      ['Comparison sorts', 'Bubble/Insertion/Selection are O(n²) but simple (insertion sort is fast on nearly sorted data). Merge sort: O(n log n) worst-case, stable, O(n) extra space. Quick sort: O(n log n) average, in-place, O(n²) worst-case without good pivot selection; heap sort gives O(n log n) with O(1) extra space but is not stable.'],
      ['Sorting terminology', 'Stability means equal keys keep their relative order; in-place means O(1) extra memory. Non-comparison sorts like counting/radix sort achieve O(n + k) when keys are small integers.']
    ],
    example: ['def inorder(node):\n    if not node: return\n    inorder(node.left)\n    print(node.val)\n    inorder(node.right)\n\n# BST with 5,3,7,1,4 → inorder prints 1,3,4,5,7', 'The recursive function visits the entire left subtree, emits the node, then visits the right subtree. Because BSTs keep smaller keys on the left, this always produces ascending order — the reason BST in-order is equivalent to sorting.'],
    mistakes: ['Assuming every binary tree is a BST — the ordering property is what makes search O(log n).', 'Forgetting that quicksort\'s worst case occurs on already sorted input with a naive first/last-element pivot; use median-of-three or random pivot.'],
    sources: [['VisuAlgo: Binary Search Trees and Sorting', 'https://visualgo.net/en/bst'], ['GeeksforGeeks: Tree Data Structure', 'https://www.geeksforgeeks.org/tree-data-structure/'], ['CP Algorithms: Sorting Theory', 'https://cp-algorithms.com/algorithms/sorting-theory.html']]
  },
  {
    expl: 'Complexity analysis predicts how an algorithm scales as input size grows, letting you compare solutions before running them. Big-O gives an asymptotic upper bound and ignores constant factors and lower-order terms. Being able to derive time and space complexity from loops and data structures is a core interview skill.',
    concepts: [
      ['Common growth classes', 'O(1) constant (array index, hash lookup), O(log n) logarithmic (binary search, balanced tree), O(n) linear (single scan), O(n log n) (merge/quick/heap sort), O(n²) (nested loops, naive pair checks), O(2^n) (naive subsets), O(n!) (naive permutations).'],
      ['Deriving from code', 'A single loop over n is O(n); two sequential loops are O(n + n) = O(n); nested loops where both run n are O(n²); a loop that halves the range each time is O(log n). Sum inside a loop: Σ i = n(n+1)/2 = O(n²).'],
      ['Amortised complexity', 'A dynamic array append is normally O(1) but occasionally O(n) when it resizes. Doubling capacity means resizes happen at n = 2, 4, 8, … so total copying over m appends is < 2m → amortised O(1) per append.'],
      ['Space complexity', 'Count auxiliary memory beyond the input: recursion depth counts stack frames (O(log n) for balanced divide-and-conquer, O(n) for linear recursion); an array of size n allocated for merging is O(n).'],
      ['Best, average, worst', 'Big-O is often used loosely for worst-case; Big-Ω is a lower bound and Big-Θ a tight bound. Always clarify what input distribution you assume (e.g. hash table average O(1), worst O(n) with many collisions).']
    ],
    example: ['for i in range(n):          # O(n)\n    for j in range(n):      # O(n²)\n        print(i, j)\n\nwhile n > 1:\n    n //= 2                 # O(log n)', 'The nested loops execute n × n iterations, giving O(n²) time and O(1) auxiliary space. The while loop divides n by 2 each step, so after k steps n/2^k ≤ 1 → k = log₂n.'],
    mistakes: ['Multiplying complexities of sequential blocks instead of adding them — O(n) then O(n) is O(n), not O(n²).', 'Ignoring the cost of "cheap-looking" built-ins: list.insert(0, x) is O(n), and "x in list" is O(n) whereas "x in set" is O(1) average.'],
    sources: [['GeeksforGeeks: Asymptotic Analysis', 'https://www.geeksforgeeks.org/asymptotic-analysis/'], ['CP Algorithms: Complexity', 'https://cp-algorithms.com/'], ['Khan Academy: Algorithms', 'https://www.khanacademy.org/computing/computer-science/algorithms']]
  },
  {
    expl: 'Hashing maps a key to a bucket index using a hash function, enabling average O(1) insertion, deletion and lookup. Hash tables power dictionaries, sets, caches, symbol tables and database indexes. The key challenges are designing a good hash function and handling collisions when two keys map to the same bucket.',
    concepts: [
      ['Hash function properties', 'Deterministic (same key → same hash), uniform distribution across buckets, and fast to compute. A poor function clusters keys and degrades performance to O(n). Python hashes strings with a randomised SipHash to resist collision attacks.'],
      ['Collision resolution: chaining', 'Each bucket holds a list (or tree, as in Java 8+) of entries whose keys hash there. Average lookup O(1 + load_factor); if many keys collide in one bucket it becomes O(n).'],
      ['Collision resolution: open addressing', 'Probe for the next empty slot using linear probing (+1), quadratic probing (+i²) or double hashing. Load factor must stay below ~0.7 or probes cluster badly; deletion uses tombstones so probe chains are not broken.'],
      ['Load factor and rehashing', 'load factor = number_of_entries / capacity. When it passes a threshold (often 0.75), the table doubles in size and every entry is rehashed — an O(n) event amortised to O(1) per insert.'],
      ['Hashable keys', 'Keys must be immutable and consistent: if a key\'s hash changes while it is stored, lookup fails. In Java override both equals() and hashCode() together; in Python use tuples, not lists, as dict keys.']
    ],
    example: ['nums = [2, 7, 11, 15]; target = 9\nseen = {}\nfor i, x in enumerate(nums):\n    if target - x in seen:\n        print([seen[target - x], i]); break\n    seen[x] = i   # [0, 1]', 'Instead of checking every pair in O(n²), store each value and its index in a hash map. For x = 7, the complement 2 is already in seen, so we find the pair in one O(n) pass using O(n) extra space.'],
    mistakes: ['Using a mutable object as a key and then mutating it — the hash changes and the entry becomes unreachable.', 'Assuming hash tables give O(1) worst-case; adversarial collisions or a bad custom hashCode can make operations O(n).'],
    sources: [['VisuAlgo: Hash Tables', 'https://visualgo.net/en/hashtable'], ['GeeksforGeeks: Hashing Data Structure', 'https://www.geeksforgeeks.org/hashing-data-structure/'], ['CP Algorithms: Hashing', 'https://cp-algorithms.com/data_structures/hash_tables.html']]
  },
  {
    expl: 'Recursion solves a problem by calling itself on a smaller instance until it reaches a base case. Backtracking is a systematic form of recursion used for search and constraint problems: build a candidate choice, recurse, and undo (backtrack) the choice if it fails. It underpins N-Queens, Sudoku, subsets and permutations.',
    concepts: [
      ['Base case and recursive step', 'Every recursive function needs a base case that returns directly (stopping condition) and a recursive step that reduces the problem toward it. Missing the base case causes infinite recursion and stack overflow; recursion depth also costs O(d) stack space.'],
      ['Call stack and tracing', 'Each call creates a new frame with its own parameters and local variables; frames unwind in reverse order on return. Tracing small inputs by hand (factorial(3), fib(4)) is the best way to build intuition.'],
      ['Naive recursion vs memoization', 'Naive recursive Fibonacci recomputes the same subproblems exponentially (O(2^n)). Storing results (memoization / DP) makes it O(n) — a fixed top-down table of subproblem answers.'],
      ['Backtracking template', 'choose → explore (recurse) → unchoose. At each step maintain a partial solution, check validity constraints (prune early when impossible), and record a full solution when the goal is reached.'],
      ['Recursion vs iteration', 'Recursion is often clearer for trees, grammars and branch-and-bound; iteration avoids stack limits and may be faster. Tail-recursive calls can be optimised to loops in some languages (not in standard Python/Java).']
    ],
    example: ['def fact(n):\n    if n <= 1: return 1          # base case\n    return n * fact(n - 1)       # smaller subproblem\n\ndef subsets(a, i=0, cur=[]):\n    if i == len(a): yield list(cur); return\n    subsets(a, i+1, cur)                 # skip a[i]\n    cur.append(a[i]); subsets(a, i+1, cur); cur.pop()  # take + undo', 'factorial(3) expands to 3 × fact(2) = 3 × 2 × fact(1) = 6. In subsets, cur.pop() undoes the choice so sibling branches start from the same state — that undo is what makes it backtracking.'],
    mistakes: ['Using a mutable list as a default argument in a recursive/backtracking function and forgetting to undo changes, so branches contaminate each other.', 'Recursing on the same input size (e.g. fact(n) calling fact(n)) instead of strictly smaller subproblems.'],
    sources: [['GeeksforGeeks: Recursion and Backtracking', 'https://www.geeksforgeeks.org/backtracking-algorithms/'], ['CP Algorithms: Backtracking', 'https://cp-algorithms.com/algorithms/all-subsets.html'], ['Khan Academy: Recursive Algorithms', 'https://www.khanacademy.org/computing/computer-science/algorithms/recursive-algorithms/a/recursion']]
  },
  {
    expl: 'Searching finds a target element in a collection. Linear search checks items one by one and works on unsorted data in O(n). Binary search exploits sorted order to discard half the remaining range at every step, achieving O(log n) — one billion sorted items need only about 30 comparisons.',
    concepts: [
      ['Linear search', 'Scan from index 0 to n−1 comparing each element; O(n) worst/average, O(1) space, no ordering requirement. It is the right choice for small or unsorted arrays and linked lists.'],
      ['Binary search invariant', 'Maintain [lo, hi] such that if the target exists it lies inside. Compute mid = lo + (hi − lo)//2 (avoids overflow in fixed-width integers). If a[mid] < target set lo = mid+1, if > target set hi = mid−1, else return mid.'],
      ['Loop termination', 'Use while lo <= hi (inclusive bounds) with hi = mid − 1 / lo = mid + 1, or while lo < hi (half-open [lo, hi)) with hi = mid / lo = mid + 1. Mixing the two conventions causes off-by-one bugs and infinite loops.'],
      ['Boundary variants', 'lower_bound finds the first index ≥ target; upper_bound the first index > target. They handle duplicates cleanly and are used in count-occurrences and insertion-position problems.'],
      ['Binary search on answer', 'Whenever a feasibility predicate is monotonic (if x works then any larger x works), you can binary search the answer over a numeric range — e.g. minimum capacity to ship packages in D days, or kth root.']
    ],
    example: ['def bsearch(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if a[mid] == target: return mid\n        if a[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1', 'On [1,3,5,7,9] searching 7: mid=2 → 5<7 so lo=3; mid=3 → 7 found. Each step halves the range, giving O(log n) time and O(1) space. Sorted input is mandatory: binary search on unsorted data gives wrong answers.'],
    mistakes: ['Forgetting that the array must be sorted before binary search.', 'Writing while lo < hi with hi = mid - 1, which can make hi < lo and loop forever or skip the answer.'],
    sources: [['CP Algorithms: Binary Search', 'https://cp-algorithms.com/algorithms/binary-search.html'], ['VisuAlgo: Binary Search', 'https://visualgo.net/en/binarysearch'], ['GeeksforGeeks: Binary Search', 'https://www.geeksforgeeks.org/binary-search/']]
  },
  {
    expl: 'A heap is a complete binary tree that satisfies the heap-order property: in a min-heap every parent ≤ its children (so the root is the minimum), in a max-heap every parent ≥ its children. It is stored compactly in an array and powers priority queues, heap sort and "top-k" problems efficiently.',
    concepts: [
      ['Array representation', 'For zero-based index i: parent = (i−1)//2, left child = 2i+1, right child = 2i+2. No pointers are needed because the tree is complete (every level filled except possibly the last, left to right).'],
      ['Heapify operations', 'insert: append at the end then "bubble up" swapping with the parent until order holds — O(log n). extract-min/root: swap root with last element, remove it, then "bubble down" (sift down) with the smaller child — O(log n). peek root is O(1).'],
      ['Build-heap in O(n)', 'Heapifying all internal nodes bottom-up from index ⌊n/2⌋−1 down to 0 costs O(n), not O(n log n), because most nodes are near the leaves and move only a few levels.'],
      ['Heap sort', 'Build a max-heap O(n), then repeatedly extract the maximum to the end of the array O(n log n). Total O(n log n) time and O(1) extra space, but not stable and with poor cache locality compared with quicksort.'],
      ['Priority queue applications', 'Dijkstra shortest paths, Prim MST, merge k sorted lists, kth largest element (maintain a min-heap of size k), CPU/task scheduling and event-driven simulations.']
    ],
    example: ['import heapq\nh = []\nfor x in [5, 1, 9, 3]:\n    heapq.heappush(h, x)\nprint(heapq.heappop(h))  # 1, then 3, 5, 9', 'heapq implements a min-heap in Python. Pushing 4 items is O(log n) each; heappop removes the smallest in O(log n). To get the k largest elements, keep a min-heap of size k and replace the root whenever a bigger item arrives.'],
    mistakes: ['Assuming a heap is fully sorted — only the root is guaranteed to be the min/max; traversing the array does not yield sorted order.', 'In Python heapq (a min-heap), simulating a max-heap requires negating the keys and negating them back on pop.'],
    sources: [['VisuAlgo: Heaps', 'https://visualgo.net/en/heapsort'], ['CP Algorithms: Priority Queue / Heap', 'https://cp-algorithms.com/data_structures/heap_factories.html'], ['Python Docs: heapq', 'https://docs.python.org/3/library/heapq.html']]
  },
  {
    expl: 'A graph is a set of vertices (nodes) connected by edges, modelling networks, maps, dependencies and social connections. Graph algorithms answer reachability, shortest path, cycle detection and ordering questions. BFS and DFS are the two fundamental traversals from which most other graph algorithms are built.',
    concepts: [
      ['Representations', 'Adjacency list stores each vertex\'s neighbours (O(V + E) space, ideal for sparse graphs); adjacency matrix is a V×V boolean/number grid (O(V²) space, O(1) edge lookup, better for dense graphs). Edges may be directed/undirected and weighted/unweighted.'],
      ['Breadth-First Search (BFS)', 'Uses a queue to explore vertices level by level. Guarantees the shortest path in terms of number of edges in an unweighted graph. Time O(V + E), space O(V) for queue and visited set.'],
      ['Depth-First Search (DFS)', 'Uses a stack (or recursion) to go as deep as possible before backtracking. Good for cycle detection, topological ordering, connected components and path finding; not shortest-path guaranteed. Recursive DFS uses O(V) call-stack space.'],
      ['Directed acyclic graphs and topological sort', 'Kahn\'s algorithm repeatedly removes zero-in-degree vertices using a queue; DFS-based topological sort appends vertices in reverse finish order. Both run in O(V + E) and fail if a cycle exists.'],
      ['Weighted shortest paths', 'Dijkstra (priority queue, O((V+E) log V)) works for non-negative weights; Bellman-Ford (O(VE)) handles negative edges and detects negative cycles; Floyd-Warshall (O(V³)) finds all-pairs shortest paths.']
    ],
    example: ['from collections import deque\ndef bfs(adj, start):\n    q, vis = deque([start]), {start}\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if v not in vis:\n                vis.add(v); q.append(v)\n    return vis', 'Marking a vertex visited when enqueuing (not when dequeuing) prevents the same node from being pushed many times, keeping each edge examined at most once → O(V + E). Using a list pop(0) instead of deque.popleft() would silently make it O(V²).'],
    mistakes: ['Using BFS for shortest path on a weighted graph — BFS minimises edge count, not total weight; use Dijkstra.', 'Not marking visited early or not handling disconnected components, causing infinite loops or missed vertices.'],
    sources: [['VisuAlgo: Graph Traversals (BFS/DFS)', 'https://visualgo.net/en/dfsbfs'], ['CP Algorithms: Graph Theory', 'https://cp-algorithms.com/graph/'], ['GeeksforGeeks: Graph Data Structure', 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/']]
  },
  {
    expl: 'Dynamic Programming (DP) solves problems with overlapping subproblems by computing each subproblem once and reusing its answer. It turns exponential brute force into polynomial time. Two equivalent styles exist: top-down memoization (recursion + cache) and bottom-up tabulation (fill a table iteratively).',
    concepts: [
      ['When DP applies', 'Two properties: Optimal Substructure (an optimal solution is built from optimal solutions to smaller subproblems) and Overlapping Subproblems (the same smaller problems recur many times, unlike divide-and-conquer such as merge sort).'],
      ['Top-down vs bottom-up', 'Memoization adds a cache dictionary/array to recursive code — easy to write from the recurrence, limited by recursion depth. Tabulation fills a dp array from base cases upward — avoids recursion and often makes space optimisation obvious.'],
      ['State definition', 'The hardest part is choosing what dp[i] (or dp[i][j]) means in plain language. Write the definition and recurrence on paper before coding, then verify base cases and the final answer index.'],
      ['Space optimisation', 'If dp[i] depends only on a few previous rows/states, keep rolling variables instead of the whole table. For example Fibonacci needs only two variables, dropping space from O(n) to O(1).'],
      ['Classic problems', 'Fibonacci, climbing stairs, 0/1 knapsack, longest common subsequence, longest increasing subsequence, edit distance, coin change and grid paths. Notice the recurrence pattern: take vs skip, or last digit / last character.']
    ],
    example: ['def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n# fib(10) = 55 in O(n) time, O(1) space', 'Naive recursion computes fib(n) in O(2^n) by recomputing fib(k) repeatedly. Iterating from base cases with two rolling variables gives the same answer in O(n) time and constant memory.'],
    mistakes: ['Defining a DP state vaguely ("dp[i] is the answer for i") without stating exactly what it counts or minimises, leading to wrong base cases.', 'Applying DP to a problem whose subproblems do not overlap — that is just plain recursion or divide-and-conquer.'],
    sources: [['GeeksforGeeks: Dynamic Programming', 'https://www.geeksforgeeks.org/dynamic-programming/'], ['CP Algorithms: DP Tutorial', 'https://cp-algorithms.com/dynamic_programming/intro_to_dynamic_programming.html'], ['freeCodeCamp: DP for Beginners', 'https://www.freecodecamp.org/news/dynamic-programming-for-beginners/']]
  }
],
web: [
  {
    expl: 'The web is built on three core technologies: HTML defines the structure and meaning of a page, CSS controls how it looks and is laid out, and JavaScript adds behaviour. Every web app you use is ultimately a tree of HTML elements styled by CSS rules and manipulated by JavaScript.',
    concepts: [
      ['HTML document structure', '<!DOCTYPE html>, <html>, <head> (title, meta, stylesheet links) and <body>. Semantic tags such as <header>, <nav>, <main>, <article>, <section> and <footer> describe meaning, improving accessibility and SEO compared with generic <div> soup.'],
      ['Elements, attributes and nesting', 'Tags can have attributes (id, class, href, src, alt, type). id must be unique; class can be reused. void elements like <img>, <br> and <input> have no closing tag. Always provide alt text on images for screen readers.'],
      ['CSS rules and the cascade', 'selector { property: value; } applies styles. Specificity (id > class > element) and source order decide which rule wins when several match. The box model (content, padding, border, margin) determines element size; box-sizing: border-box makes width include padding and border.'],
      ['Layout tools', 'Display types (block, inline, inline-block, flex, grid), position (static, relative, absolute, fixed, sticky), and units (px, %, rem, em, vw/vh). Flexbox handles one-dimensional rows/columns; Grid handles two-dimensional layouts.'],
      ['Responsive basics', 'A <meta name="viewport" content="width=device-width, initial-scale=1"> tag plus @media queries and fluid units make a page adapt from phone to desktop. Mobile-first CSS starts with small screens and adds min-width breakpoints.']
    ],
    example: ['<h1 class="title">Hello</h1>\n<style>\n  .title { color: #5b3df5; font-size: 2rem; }\n  .card { box-sizing: border-box; padding: 16px; }\n</style>', 'The class selector .title matches the heading and applies purple text at twice the root font size. box-sizing: border-box ensures the 16px padding is inside the declared width instead of expanding it.'],
    mistakes: ['Using <div> for everything instead of semantic elements, hurting accessibility and SEO.', 'Setting explicit pixel widths on every container, which breaks on mobile screens; prefer max-width and fluid widths.'],
    sources: [['MDN: Learn HTML', 'https://developer.mozilla.org/en-US/docs/Learn/HTML'], ['MDN: Learn CSS', 'https://developer.mozilla.org/en-US/docs/Learn/CSS'], ['W3Schools: HTML and CSS Tutorial', 'https://www.w3schools.com/'], ['web.dev: Learn CSS', 'https://web.dev/learn/css']]
  },
  {
    expl: 'JavaScript turns a static document into an interactive application. It started as a small browser scripting language and now runs on servers (Node.js), mobile apps and desktops. Mastering variables, functions, the DOM, events and asynchronous code is the minimum needed for any frontend role.',
    concepts: [
      ['Variables and types', 'let and const are block-scoped (prefer const by default, let when reassigning; avoid var). Primitive types: string, number, boolean, null, undefined, symbol, bigint; objects and arrays are reference types. === compares value and type, avoiding surprising coercion from ==.'],
      ['Functions and array methods', 'Regular functions and arrow functions (x => x * 2); arrow functions inherit this from their enclosing scope. map transforms, filter selects, reduce aggregates, find returns the first match, and forEach runs side effects.'],
      ['DOM manipulation', 'document.querySelector(".cls") / getElementById find elements. textContent sets plain text safely (innerHTML can inject HTML and create XSS vulnerabilities). classList.add/toggle updates styles without inline overrides.'],
      ['Events', 'addEventListener("click", handler) attaches behaviour; the event object carries target, key, preventDefault() and stopPropagation(). Events bubble from child to parent, enabling efficient event delegation on a common ancestor.'],
      ['Truthiness and errors', 'false, 0, "", null, undefined and NaN are falsy. Try/catch handles runtime errors; console.log, debugger and browser DevTools are your primary investigation tools.']
    ],
    example: ['const btn = document.getElementById("go");\nbtn.addEventListener("click", () => {\n  const items = [1, 2, 3, 4];\n  const total = items.filter(x => x % 2 === 0)\n                     .reduce((s, x) => s + x, 0);\n  btn.textContent = "Even sum: " + total;  // 6\n});', 'Clicking the button filters even numbers [2, 4] and reduces them to 6, then updates the button text safely via textContent. The arrow function captures no separate this, which is convenient inside callbacks.'],
    mistakes: ['Using innerHTML with unsanitised user input — a classic cross-site scripting (XSS) security hole.', 'Mutating an array while calling map/filter on it, or forgetting that const objects can still have their properties changed (const fixes the binding, not the object).'],
    sources: [['MDN: JavaScript First Steps', 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps'], ['JavaScript.info: Modern JS Tutorial', 'https://javascript.info/'], ['freeCodeCamp: JavaScript Algorithms and Data Structures', 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/']]
  },
  {
    expl: 'React is a component-based library for building user interfaces from state; Node.js lets JavaScript run on the server. Together they power full-stack apps where UI components fetch and update data through backend APIs. Learn component composition, state and effects before adding frameworks.',
    concepts: [
      ['Components, props and JSX', 'A component is a function returning JSX (HTML-like syntax compiled to React elements). Props are read-only inputs passed from parent to child: <User name="Asha" />. Components should be pure: same props + state → same output.'],
      ['useState and rendering', 'const [count, setCount] = useState(0) adds local state. Calling the setter schedules a re-render; never mutate state directly (setCount(count + 1), not count++). Lists need a stable unique key prop so React can reconcile items efficiently.'],
      ['useEffect and data fetching', 'useEffect runs side effects after render (fetching, subscriptions, timers). The dependency array controls when it re-runs; return a cleanup function to cancel requests or timers and avoid memory leaks.'],
      ['Node.js runtime', 'Node runs JS on V8 outside the browser with an event loop and non-blocking I/O, making it well suited to concurrent network apps. require/import loads modules; package.json manages dependencies and scripts.'],
      ['Express basics', 'Express maps HTTP methods and URL paths to handler functions: app.get("/api/users", (req, res) => res.json(...)). req carries params/query/body; res sends JSON or status codes. Middleware functions run in order and can modify req/res or end the response.']
    ],
    example: ['function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>Count: {n}</button>;\n}\n\napp.get("/api/count", (req, res) => res.json({ count: 42 }));', 'Clicking dispatches a state update, React re-renders Counter with the new n, and the DOM updates only the changed text. On the server, GET /api/count responds with JSON — the same data format the React component can fetch.'],
    mistakes: ['Calling a state setter unconditionally inside render, causing an infinite render loop.', 'Forgetting to return cleanup from useEffect, leading to duplicate API calls or stale state updates after a component unmounts.'],
    sources: [['React Official Learn Guide', 'https://react.dev/learn'], ['Node.js Learn', 'https://nodejs.org/en/learn'], ['Express Getting Started', 'https://expressjs.com/en/starter/hello-world.html'], ['The Odin Project', 'https://www.theodinproject.com/']]
  },
  {
    expl: 'Flexbox and Grid are CSS layout systems that replaced floats and table hacks. Flexbox distributes items along one axis (a row or a column), while Grid controls rows and columns simultaneously. Using them correctly makes alignment, spacing and responsive reflow straightforward.',
    concepts: [
      ['Flex container and items', 'display: flex turns the parent into a flex container. justify-content aligns along the main axis (center, space-between, space-around); align-items aligns along the cross axis; flex-direction sets row/column; gap adds space between items without margins.'],
      ['flex shorthand', 'flex: 1 means grow:1, shrink:1, basis:0% so items share available width equally. flex: none prevents shrinking. flex-wrap: wrap lets items move to a new line when space runs out.'],
      ['Grid tracks', 'display: grid with grid-template-columns: repeat(3, 1fr) creates three equal columns; 1fr is one fraction of free space. grid-template-rows, gap, and minmax(200px, 1fr) build responsive tracks without media queries.'],
      ['Placing grid items', 'grid-column: span 2 makes an item occupy two columns; grid-area with named template areas builds page skeletons (header, sidebar, main, footer) readably.'],
      ['Alignment and ordering', 'place-items: center centres content in a grid area; align-self / justify-self override container alignment for one item. Avoid CSS order for logical reading order — it can confuse keyboard and screen-reader users.']
    ],
    example: ['.nav { display: flex; justify-content: space-between; align-items: center; gap: 16px; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; }', 'The nav pushes the logo and links to opposite ends while vertically centring them. The card grid automatically fits as many ≥220px columns as the viewport allows and stretches them with 1fr — responsive with zero media queries.'],
    mistakes: ['Using margin: auto or float hacks for layout when flex/grid solves it in two lines.', 'Forgetting min-width: 0 on a flex/grid child containing long unbreakable content, which prevents it from shrinking and overflows the container.'],
    sources: [['MDN: CSS Flexbox', 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox'], ['MDN: CSS Grid', 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids'], ['CSS-Tricks: Complete Guide to Flexbox', 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/'], ['Flexbox Froggy & Grid Garden', 'https://flexboxfroggy.com/']]
  },
  {
    expl: 'Responsive design makes one website work well on phones, tablets and wide monitors. It combines a proper viewport meta tag, fluid layouts, flexible media and media queries so content reflows instead of shrinking or overflowing. Mobile-first design has become the industry standard.',
    concepts: [
      ['Viewport meta tag', '<meta name="viewport" content="width=device-width, initial-scale=1"> tells mobile browsers to use the device\'s CSS pixel width rather than a fake ~980px desktop viewport. Without it, media queries behave incorrectly on phones.'],
      ['Media queries', '@media (min-width: 768px) { ... } applies rules only above a breakpoint. Prefer min-width (mobile-first) and choose breakpoints where content actually breaks, not fixed device brands.'],
      ['Fluid units', 'Use %, fr, rem, em, vw and clamp(1rem, 2vw, 2rem) instead of rigid px for widths and font sizes. rem scales relative to the root font size, respecting user accessibility settings; max-width prevents lines from becoming too long to read.'],
      ['Flexible images and containers', 'img { max-width: 100%; height: auto; } prevents overflow. aspect-ratio reserves space before an image loads (reducing layout shift). srcset and <picture> serve appropriately sized images to save mobile bandwidth.'],
      ['Touch and accessibility', 'Minimum ~44px tap targets, adequate colour contrast, visible focus styles, and testing with keyboard navigation and browser DevTools device mode.']
    ],
    example: ['<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>\n  .grid { display: grid; gap: 16px; }\n  @media (min-width: 768px) {\n    .grid { grid-template-columns: 1fr 1fr; }\n  }\n  h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }\n</style>', 'Below 768px the grid is a single column (easy on a phone); at 768px and above it becomes two columns. clamp() smoothly scales the heading between 1.5rem and 2.5rem instead of jumping at a breakpoint.'],
    mistakes: ['Designing for desktop first and merely shrinking elements on mobile, resulting in tiny unreadable text and cramped taps.', 'Hard-coding height on text containers so content clips when font size or language changes.'],
    sources: [['MDN: Responsive Design', 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design'], ['web.dev: Learn Responsive Design', 'https://web.dev/learn/design'], ['W3Schools: Responsive Web Design', 'https://www.w3schools.com/css/css_rwd_intro.asp']]
  },
  {
    expl: 'The DOM (Document Object Model) is the browser\'s object representation of an HTML page. JavaScript uses it to find elements, read or change content and styles, create new nodes, and react to user events. Almost every interactive feature — modals, forms, live search — is built from DOM operations.',
    concepts: [
      ['Selecting elements', 'document.getElementById("id"), querySelector(".card") (first match), querySelectorAll("li") (NodeList), getElementsByClassName (live HTMLCollection). Use CSS selector syntax with querySelector for flexibility.'],
      ['Reading and updating content', 'textContent gets/sets raw text (safe, fast); innerHTML parses HTML (use only with trusted or sanitised content); value reads form inputs; setAttribute / classList / style control attributes and styling.'],
      ['Creating and removing nodes', 'document.createElement("div"), el.append(child), el.remove(), el.replaceWith(other). Building many nodes in a DocumentFragment and appending once avoids repeated layout recalculations.'],
      ['Events and bubbling', 'addEventListener(type, fn, options) attaches handlers; events propagate capture → target → bubble. Event delegation attaches one listener to a parent and checks e.target.closest("button"), which keeps dynamically added items working without re-binding.'],
      ['Forms and default actions', 'Submitting a form or clicking a link triggers navigation by default; call e.preventDefault() to handle it in JS (e.g. validate before sending a fetch request).']
    ],
    example: ['const list = document.querySelector("#todos");\nlist.addEventListener("click", e => {\n  const btn = e.target.closest("[data-del]");\n  if (btn) btn.parentElement.remove();\n});', 'One listener on the parent handles clicks on any current or future delete button (event delegation). closest() walks up from the clicked element to find the matching button, so clicking the icon inside it still works.'],
    mistakes: ['Attaching listeners inside a loop to elements that get replaced on every render, stacking duplicate handlers and causing multiple triggers.', 'Using innerHTML with user-supplied text, enabling XSS attacks; prefer textContent or sanitise carefully.'],
    sources: [['MDN: Introduction to the DOM', 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction'], ['JavaScript.info: Document and DOM', 'https://javascript.info/document'], ['JavaScript.info: Event Delegation', 'https://javascript.info/event-delegation']]
  },
  {
    expl: 'JavaScript is single-threaded but handles thousands of concurrent network requests through its asynchronous event loop. Promises and async/await let you write non-blocking code that reads almost like synchronous code. This is essential for calling APIs without freezing the user interface.',
    concepts: [
      ['Synchronous vs asynchronous', 'Synchronous code blocks until it finishes; an async operation (fetch, timer, file read) is handed off to the runtime and its continuation runs later in the callback/microtask queue once the call stack is empty.'],
      ['Promises', 'A Promise is in pending, fulfilled (resolved with a value) or rejected (with a reason) state. .then() handles success, .catch() handles errors, .finally() always runs. Promise.all runs independent tasks in parallel and rejects if any fails; Promise.allSettled waits for all regardless of outcome.'],
      ['async / await', 'An async function always returns a Promise. await pauses that function until the awaited Promise settles, without blocking the rest of the program. Wrap await in try/catch to handle rejections.'],
      ['fetch API', 'const res = await fetch(url); checks res.ok (fetch does NOT reject on HTTP 404/500), then const data = await res.json(). Pass method, headers and JSON body for POST/PUT requests.'],
      ['Common async bugs', 'Forgetting await returns a Promise object instead of data; awaiting tasks sequentially inside a loop when Promise.all could run them concurrently; starting an async call without catching its rejection.']
    ],
    example: ['async function loadUser(id) {\n  try {\n    const res = await fetch(`/api/users/${id}`);\n    if (!res.ok) throw new Error("HTTP " + res.status);\n    return await res.json();\n  } catch (err) {\n    console.error("Load failed", err);\n  }\n}', 'await suspends loadUser (not the whole browser) until the response arrives. Checking res.ok explicitly is required because fetch resolves even for 404/500 responses. The try/catch catches both network failures and thrown HTTP errors.'],
    mistakes: ['Assuming fetch rejects on a 404 status — it resolves with res.ok === false.', 'Using await inside a for-loop for independent requests; collect Promises and use Promise.all for parallel execution.'],
    sources: [['MDN: Using Promises', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises'], ['MDN: async / await', 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Async_await'], ['JavaScript.info: Promises and async/await', 'https://javascript.info/async-await']]
  },
  {
    expl: 'REST (Representational State Transfer) is an architectural style for web APIs built around resources and standard HTTP methods. Express is the most popular minimal Node.js framework for implementing REST endpoints. Designing clean routes, status codes and validation is a core backend skill.',
    concepts: [
      ['Resources and HTTP methods', 'A resource is addressable by a URL (/api/students/42). GET reads (safe, idempotent), POST creates (returns 201 + created resource), PUT replaces (idempotent), PATCH partially updates, DELETE removes (idempotent).'],
      ['Status codes', '2xx success (200 OK, 201 Created, 204 No Content), 3xx redirection (301, 304), 4xx client error (400 Bad Request, 401 Unauthorised, 403 Forbidden, 404 Not Found, 409 Conflict), 5xx server error (500, 502, 503).'],
      ['Request and response shapes', 'req.params for URL path variables, req.query for ?page=2, req.body for JSON payload (needs express.json() middleware). Respond with res.status(code).json(payload) consistently and structure errors ({ error: "message" }).'],
      ['Middleware', 'Functions (req, res, next) that run before the final handler: logging, authentication, body parsing, validation, error handling. Call next() to pass control or next(err) to reach the error handler.'],
      ['Statelessness and API design', 'Each request carries everything needed (e.g. token); the server does not rely on session state. Use plural nouns, versioning (/api/v1/...), pagination and consistent error formats.']
    ],
    example: ['app.use(express.json());\napp.get("/api/students/:id", (req, res) => {\n  const s = findStudent(req.params.id);\n  if (!s) return res.status(404).json({ error: "Student not found" });\n  res.json(s);\n});\napp.post("/api/students", (req, res) => {\n  const s = createStudent(req.body);\n  res.status(201).json(s);\n});', 'express.json() parses JSON request bodies into req.body. The GET route reads :id from the path and returns 404 when missing; the POST route creates a resource and returns 201 Created — standard REST semantics.'],
    mistakes: ['Using GET to create or delete data — GET must be safe and cacheable; use POST/DELETE.', 'Forgetting express.json() and getting undefined for req.body, or returning 200 for every error instead of proper 4xx/5xx codes.'],
    sources: [['MDN: HTTP Request Methods', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods'], ['Express: Routing', 'https://expressjs.com/en/guide/routing.html'], ['The Odin Project: Node/Express', 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs']]
  },
  {
    expl: 'MongoDB is a document-oriented NoSQL database that stores JSON-like BSON documents in collections. It is a natural fit for Node.js stacks because documents map directly to JavaScript objects. Mongoose adds schema validation, models and middleware on top of the native driver.',
    concepts: [
      ['Documents and collections', 'A document is a BSON object with fields and nested arrays/objects, identified by _id (ObjectId by default). A collection is a group of documents (roughly analogous to a SQL table) but does not enforce a fixed schema unless you add validation.'],
      ['CRUD operations', 'db.collection.insertOne / insertMany, find / findOne with filter objects, updateOne($set, $inc) and deleteOne / deleteMany. Filters use operators like $gt, $in, $regex; create indexes on frequently queried fields.'],
      ['Mongoose schemas and models', 'new Schema({ name: { type: String, required: true }, age: Number }) defines validation and defaults; mongoose.model("User", schema) gives helpers such as User.findById(), User.create() and .save().'],
      ['Embedding vs referencing', 'Embed related data inside one document when it is always read together and bounded (e.g. address inside user). Reference with ObjectId when the related data is large, unbounded or shared across parents (e.g. orders referencing users).'],
      ['Aggregation pipeline', 'db.orders.aggregate([{ $match: ... }, { $group: { _id: "$status", total: { $sum: "$amount" } } }, { $sort: ... }]) processes documents through stages, similar to SQL GROUP BY.']
    ],
    example: ['// Mongoose schema + query\nconst User = mongoose.model("User", new Schema({\n  name: { type: String, required: true },\n  age: { type: Number, min: 0 }\n}));\nconst adults = await User.find({ age: { $gte: 18 } }).sort({ name: 1 });', 'The schema enforces that name exists and age is non-negative. find with $gte filters adults in the database (not in JS memory), and sort orders the results — always filter in the query so indexes can be used.'],
    mistakes: ['Embedding unbounded arrays (e.g. every order inside the user document) — documents have a 16 MB limit and grow inefficiently.', 'Skipping indexes on fields used in find() and then wondering why queries slow down as the collection grows.'],
    sources: [['MongoDB University (free)', 'https://learn.mongodb.com/'], ['MongoDB CRUD Docs', 'https://www.mongodb.com/docs/manual/crud/'], ['Mongoose Official Guide', 'https://mongoosejs.com/docs/guide.html']]
  },
  {
    expl: 'Putting an API online requires authenticating users, protecting data in transit and at rest, and deploying to a host that keeps the service running. A beginner should understand password hashing, JWT/session tokens, HTTPS, environment variables and basic security headers before shipping.',
    concepts: [
      ['Password hashing', 'Never store plaintext passwords. Use a slow, salted hashing algorithm such as bcrypt, Argon2 or scrypt: the salt makes identical passwords produce different hashes (defeating rainbow tables), and the work factor makes brute force expensive. Compare with a constant-time verify function.'],
      ['Sessions vs JWT', 'A server-side session stores a random session id in an HttpOnly cookie and keeps state in a store; revocation is easy. A JWT is a signed token (header.payload.signature) carrying claims such as user id and expiry; it is stateless but cannot easily be revoked before expiry. Always set short expiries and use HTTPS.'],
      ['Middleware protection', 'An auth middleware reads the token/cookie, verifies the signature, loads the user and attaches it to req.user; protected routes reject unauthenticated requests with 401 and insufficient roles with 403.'],
      ['Secrets and configuration', 'Keep database URLs, API keys and JWT secrets in environment variables (.env, never committed to git) and inject them via the hosting platform\'s secret settings. Never embed secret keys in browser JavaScript.'],
      ['Deployment and hardening', 'Build for production, deploy to PaaS/edge hosting (Cloudflare Pages/Workers, Vercel, Render, Railway), use HTTPS + HSTS, set CORS allowlists, validate all inputs, and keep dependencies updated.']
    ],
    example: ['// Protect an Express route with a JWT middleware\nfunction auth(req, res, next) {\n  const token = req.headers.authorization?.replace("Bearer ", "");\n  if (!token) return res.status(401).json({ error: "Missing token" });\n  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }\n  catch { res.status(401).json({ error: "Invalid token" }); }\n}\napp.get("/api/me", auth, (req, res) => res.json(req.user));', 'The middleware extracts the Bearer token, verifies its signature with a secret kept in an environment variable, and only then calls next() to reach /api/me. Tampering with the payload invalidates the signature and returns 401.'],
    mistakes: ['Storing JWTs in localStorage when XSS protection is weak — prefer HttpOnly, Secure, SameSite cookies where possible.', 'Committing .env with real secrets, or trusting client-supplied user ids instead of deriving them from the verified token.'],
    sources: [['OWASP Web Security Testing Guide (free)', 'https://owasp.org/www-project-web-security-testing-guide/'], ['MDN: HTTP Cookies and Security', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies'], ['JWT.io: Introduction to JSON Web Tokens', 'https://jwt.io/introduction']]
  }
],
cn: [
  {
    expl: 'Computer networks connect devices so they can exchange data. Because building one monolithic protocol for everything would be impossible, networking is organised into layers: each layer solves one set of problems and passes its data to the next. The OSI model (7 layers) is the teaching reference; TCP/IP (4 layers) is what the internet actually uses.',
    concepts: [
      ['OSI 7 layers', '1 Physical (bits, cables, signals), 2 Data Link (frames, MAC addresses, switches), 3 Network (packets, IP addresses, routers), 4 Transport (segments, TCP/UDP, ports), 5 Session (dialogues), 6 Presentation (encoding, encryption, compression), 7 Application (HTTP, DNS, SMTP). Mnemonic: All People Seem To Need Data Processing (top to bottom).'],
      ['TCP/IP 4 layers', 'Network Access (Physical + Data Link), Internet (IP, ICMP, ARP), Transport (TCP, UDP), Application (Session + Presentation + Application combined — HTTP, DNS, SSH, SMTP).'],
      ['Encapsulation and decapsulation', 'Going down the stack, each layer adds a header (and maybe a trailer) to the payload from the layer above: Application data → TCP segment → IP packet → Ethernet frame → bits. At the receiver each layer strips its matching header.'],
      ['Addressing at each layer', 'Data Link uses MAC addresses for the next hop on the local link; Network uses IP addresses for end-to-end logical delivery across networks; Transport uses port numbers to deliver to the right process on a host.'],
      ['Why layering helps', 'Each layer can evolve independently (Ethernet → Wi-Fi without changing HTTP), different hardware can interoperate via standard protocols, and troubleshooting can be isolated layer by layer.']
    ],
    example: ['App data: "GET / HTTP/1.1"\n+ TCP header (src port 51000, dst 80)\n+ IP header  (src 192.168.1.10, dst 93.184.216.34)\n+ Ethernet   (src MAC, next-hop router MAC)', 'Notice the IP destination is the final web server, while the Ethernet destination is only the local router\'s MAC. That distinction — end-to-end IP vs hop-by-hop MAC — is central to understanding routing.'],
    mistakes: ['Treating OSI as an implemented protocol stack rather than a conceptual reference model; the real internet follows TCP/IP.', 'Saying the Physical layer handles "packets" — its unit is bits/signals; Data Link handles frames, Network handles packets, Transport handles segments.'],
    sources: [['Cloudflare Learning Center: OSI Model', 'https://www.cloudflare.com/learning/network-layer/what-is-the-osi-model/'], ['GeeksforGeeks: OSI and TCP/IP Models', 'https://www.geeksforgeeks.org/difference-between-osi-and-tcp-ip-model/'], ['Kurose & Ross: Computer Networking (free chapter PDFs)', 'https://www.kurose-ross.com/']]
  },
  {
    expl: 'IP addressing gives every device a logical address so packets can be routed across networks. Subnet masks divide an IP into network and host portions, and routers use the destination network part to forward packets hop by hop. TCP and UDP then use port numbers to deliver data to specific applications.',
    concepts: [
      ['IPv4 structure', '32 bits written as four decimal octets (192.168.1.10). Classes A/B/C are largely historical; modern networks use CIDR (/24 means the first 24 bits are the network prefix, leaving 8 host bits → 256 addresses, 254 usable).'],
      ['Subnet mask and CIDR', 'A mask like 255.255.255.0 (/24) has 1s for network bits and 0s for host bits. Network address = IP AND mask; broadcast address = IP OR NOT(mask). Splitting /24 into /26 creates 4 subnets of 64 addresses each.'],
      ['Private vs public IP and NAT', 'RFC 1918 private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Home routers use NAT to map many private addresses to one public IP, translating port numbers on the way out and back in. IPv6 uses 128 bits to solve address exhaustion.'],
      ['Routing', 'A router looks up the longest matching prefix in its routing table and forwards the packet out the appropriate interface, decrementing TTL/IPv4 hop limit by 1 (packet dropped at 0). Default route 0.0.0.0/0 sends unknown destinations to the ISP gateway.'],
      ['TCP vs UDP and ports', 'TCP: connection-oriented three-way handshake (SYN, SYN-ACK, ACK), acknowledgements, retransmission, sequencing, flow and congestion control — reliable but with headers/overhead (HTTP, SSH, SMTP). UDP: connectionless, no delivery guarantee, low latency (DNS, VoIP, gaming, QUIC). Well-known ports: HTTP 80, HTTPS 443, DNS 53, SSH 22, SMTP 25.']
    ],
    example: ['IP:  192.168.1.130\nMask: 255.255.255.192  (/26)\n130 = 10000010, 192 = 11000000\nAND  = 10000000 = 128 → network 192.168.1.128/26\nUsable hosts: .129 – .190, broadcast .191', 'Borrowing 2 host bits from /24 creates 4 subnets (.0, .64, .128, .192) of 64 addresses each (62 usable). Bitwise AND of IP and mask extracts the subnet address — a skill frequently tested in placement exams.'],
    mistakes: ['Counting all 2^host_bits addresses as usable — the network and broadcast addresses are reserved (except /31 point-to-point links).', 'Saying UDP is "unreliable therefore bad" — it is deliberately chosen when low latency matters more than guaranteed ordering.'],
    sources: [['Cloudflare: What is an IP address?', 'https://www.cloudflare.com/learning/network-layer/what-is-an-ip-address/'], ['GeeksforGeeks: Subnetting', 'https://www.geeksforgeeks.org/subnetmask/'], ['RFC 9293: Transmission Control Protocol', 'https://www.rfc-editor.org/rfc/rfc9293']]
  },
  {
    expl: 'DNS translates human-readable names like example.com into IP addresses, and HTTP defines how browsers and servers exchange web resources. Together they make the human-facing web work: you type a name, DNS resolves it, and HTTP over TCP (secured by TLS for HTTPS) fetches the page.',
    concepts: [
      ['DNS hierarchy and resolution', 'Root (.) → TLD (.com, .in) → authoritative nameserver (example.com). A resolver checks browser/OS cache, then hosts file, then recursive DNS cache before querying root/TLD/authoritative servers. Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (nameserver), TXT (verification/SPF).'],
      ['TTL and caching', 'Each DNS record has a Time-To-Live; resolvers cache it until expiry, so DNS changes can take time to propagate. DNS normally uses UDP port 53 for speed, falling back to TCP for large responses; DoH/DoT encrypt queries for privacy.'],
      ['HTTP request/response', 'A request has method (GET, POST, PUT, DELETE), path, version, headers (Host, User-Agent, Accept, Authorization) and optional body. A response has status line (e.g. 200 OK), headers (Content-Type, Cache-Control, Set-Cookie) and a body.'],
      ['Status codes and caching', '1xx informational, 2xx success (200, 201, 204), 3xx redirect (301 permanent, 302 temporary, 304 Not Modified), 4xx client error (400, 401, 403, 404, 429), 5xx server error (500, 502, 503, 504). Cache-Control and ETag/Last-Modified reduce bandwidth.'],
      ['HTTPS and TLS', 'HTTPS is HTTP over TLS: the client verifies the server\'s certificate (signed by a trusted CA) and negotiates symmetric session keys, providing confidentiality, integrity and server authentication. Port 443 vs HTTP port 80.']
    ],
    example: ['$ dig example.com A\n;; ANSWER SECTION:\nexample.com.  300  IN  A  93.184.216.34\n\nGET /index.html HTTP/1.1\nHost: example.com\n-> HTTP/1.1 200 OK\nContent-Type: text/html', 'TTL 300 means resolvers may cache the A record for 5 minutes. The Host header tells a server hosting multiple domains which site is requested. A 200 response with Content-Type tells the browser how to interpret the body.'],
    mistakes: ['Confusing 401 Unauthorised (authentication missing/invalid) with 403 Forbidden (authenticated but lacking permission).', 'Thinking DNS returns a port number — DNS maps names to IP/hostname records; ports come from the URL or protocol defaults.'],
    sources: [['MDN: How the Web Works', 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works'], ['Cloudflare: What is DNS?', 'https://www.cloudflare.com/learning/dns/what-is-dns/'], ['MDN: HTTP Status Codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status']]
  },
  {
    expl: 'Computer networks are classified by geographic scope (LAN, MAN, WAN, PAN) and organised by topology (star, bus, ring, mesh, tree). Understanding these basics explains why a home or office network uses a switch and router, and how local traffic differs from traffic crossing the internet.',
    concepts: [
      ['Network types by scale', 'PAN (personal, Bluetooth, ~10 m), LAN (building/campus, Ethernet + Wi-Fi), MAN (city), WAN (countries/continents, the internet). Speed, ownership and error rates differ: LANs are fast and privately owned; WANs are slower and use carrier links.'],
      ['Topologies', 'Star: all nodes connect to a central switch/hub — easy to manage, single point of failure (the switch). Bus: one shared backbone, cheap but collisions and hard to troubleshoot. Ring: each node connects to two neighbours, token passing avoids collisions. Mesh: every node interconnects, highly fault-tolerant but expensive and cabling-heavy.'],
      ['Client-server vs peer-to-peer', 'Client-server: dedicated servers provide resources to clients (web, email, DNS) — centralised management and security. Peer-to-peer: nodes act as both client and server (BitTorrent), resilient but harder to secure and administer.'],
      ['Hardware building blocks', 'NIC (network interface card with a MAC address), switch (learns MAC → port table, forwards frames only to the destination port, reducing collisions), router (connects different IP networks using routing tables), access point (Wi-Fi), modem and firewall.'],
      ['Bandwidth, latency, throughput', 'Bandwidth is maximum capacity (bps), throughput is actual achieved rate, latency is delay (propagation + transmission + queuing + processing). A high-bandwidth satellite link can still feel slow due to high propagation latency.']
    ],
    example: ['Home LAN:  Laptop --(Wi-Fi)--> AP/Switch --(Ethernet)--> Router --(ISP)--> Internet\nSwitch forwards by MAC within 192.168.1.0/24\nRouter forwards by IP between 192.168.1.0/24 and the ISP', 'The switch never sends a frame meant for one laptop out to every other wired device once it learns the MAC table. Only traffic whose destination IP is outside the LAN reaches the router.'],
    mistakes: ['Saying a switch routes between networks — switches operate at Layer 2 using MAC addresses; routers operate at Layer 3 using IP addresses.', 'Confusing bandwidth with throughput or latency; a 1 Gbps link with 200 ms latency can feel sluggish for interactive apps.'],
    sources: [['Cisco Networking Academy: Intro to Networks', 'https://www.netacad.com/'], ['GeeksforGeeks: Types of Computer Networks', 'https://www.geeksforgeeks.org/types-of-computer-network/'], ['Cloudflare: What is a Switch?', 'https://www.cloudflare.com/learning/network-layer/what-is-a-network-switch/']]
  },
  {
    expl: 'The bottom two OSI layers turn data into physical signals and move frames across a single local link. The Physical layer deals with bits, cables and signals; the Data Link layer packages bits into frames, addresses them with MAC addresses, detects errors and controls access to the shared medium.',
    concepts: [
      ['Physical layer', 'Defines voltage levels, bit encoding, data rate, cable type (twisted pair, coax, fibre), connectors and modulation for Wi-Fi/radio. Transmission modes: simplex (one way), half-duplex (alternating), full-duplex (simultaneous). Analogue vs digital signals and Nyquist/Shannon capacity limits belong here.'],
      ['Data Link sublayers', 'LLC (Logical Link Control) handles flow/access control and interfaces to the Network layer; MAC (Media Access Control) handles framing, physical addressing and medium access.'],
      ['MAC addresses and frames', '48-bit hexadecimal address burned into the NIC (e.g. 00:1A:2B:3C:4D:5E). A frame carries preamble, source/destination MAC, payload (IP packet) and an FCS/CRC trailer for error detection. If CRC fails at the receiver, the frame is silently dropped.'],
      ['Media access control', 'CSMA/CD (carrier sense, multiple access with collision detection) for classic half-duplex Ethernet: listen, transmit, detect collision, back off randomly (binary exponential backoff), retry. CSMA/CA (collision avoidance) for Wi-Fi, plus RTS/CTS, because wireless devices cannot reliably detect collisions while transmitting.'],
      ['Switch learning', 'A switch inspects incoming frame source MACs to build a MAC→port table, then forwards known unicast frames only to the matching port, floods unknown unicast/broadcast, and can filter loops with Spanning Tree Protocol (STP).']
    ],
    example: ['Frame: [Preamble][Dst MAC][Src MAC][Type][IP packet][FCS/CRC]\nCRC computed over header + payload; receiver recomputes and compares.\nMismatch → discard frame (no automatic retransmission at Layer 2).', 'Error detection tells the receiver whether corruption occurred but cannot repair it; reliable delivery is handled by TCP at Layer 4 when needed. MAC addresses change at every hop, while IP source/destination stay end-to-end (except with NAT).'],
    mistakes: ['Thinking CRC corrects errors — it only detects them; ARQ/retransmission at a higher layer handles recovery.', 'Assuming MAC addresses stay the same from source to destination across routers — each hop rewrites the Layer 2 frame with the next hop\'s MAC.'],
    sources: [['GeeksforGeeks: Data Link Layer', 'https://www.geeksforgeeks.org/data-link-layer/'], ['GeeksforGeeks: Physical Layer', 'https://www.geeksforgeeks.org/physical-layer/'], ['Kurose & Ross: Computer Networking', 'https://www.kurose-ross.com/']]
  },
  {
    expl: 'Subnetting splits a larger IP network into smaller logical subnetworks, giving better address efficiency, reduced broadcast traffic and tighter security control. CIDR notation (/n) and bitwise masks are the tools you use to calculate network ranges, usable hosts and summarised routes.',
    concepts: [
      ['Borrowing host bits', 'Starting from a prefix /p, borrowing b bits gives 2^b subnets, each with 2^(32−p−b) total addresses and 2^(32−p−b) − 2 usable host addresses. Increasing the prefix by 1 halves the subnet size and doubles the number of subnets.'],
      ['Useful subnet sizes', '/30 = 4 addresses (2 usable) for point-to-point router links, /29 = 8 (6 usable), /28 = 16 (14), /27 = 32 (30), /26 = 64 (62), /25 = 128 (126), /24 = 256 (254). Memorising powers of two makes exam problems fast.'],
      ['Calculations step by step', '1) Write the interesting octet in binary. 2) AND with the mask to get the network address. 3) Flip the mask bits to get the block size (256 − mask_octet). 4) Add block size repeatedly to list subnets; broadcast is next subnet minus 1.'],
      ['VLSM', 'Variable-Length Subnet Masking uses different prefix lengths inside one address space — e.g. /30 for router links, /27 for a 25-person office — instead of wasting one fixed size everywhere.'],
      ['Route aggregation (supernetting)', 'Conversely, several contiguous subnets can be summarised into one shorter-prefix route (e.g. 192.168.0.0/24 through 192.168.3.0/24 → 192.168.0.0/22), shrinking routing tables.']
    ],
    example: ['Split 192.168.10.0/24 into 4 equal subnets:\nBorrow 2 bits → /26, block size = 64\n192.168.10.0/26    hosts .1 – .62    bcast .63\n192.168.10.64/26   hosts .65 – .126  bcast .127\n192.168.10.128/26  hosts .129 – .190 bcast .191\n192.168.10.192/26  hosts .193 – .254 bcast .255', 'Each subnet has 6 host bits → 64 addresses, 62 usable. /26 is the prefix because /24 + 2 borrowed bits = /26; the last address of each block is the directed broadcast for that subnet.'],
    mistakes: ['Forgetting to subtract 2 for the network and broadcast addresses when asked for usable hosts.', 'Confusing "borrow 3 bits" (which creates 2^3 = 8 subnets) with /27 vs /24: prefix = 24 + 3 = 27.'],
    sources: [['GeeksforGeeks: Subnetting Examples', 'https://www.geeksforgeeks.org/subnetmask/'], ['Networking Babble: Subnetting (free guide)', 'https://www.practicalnetworking.net/stand-alone/subnetting-mastery/'], ['Cloudflare: CIDR Notation', 'https://www.cloudflare.com/learning/network-layer/what-is-cidr/']]
  },
  {
    expl: 'TCP and UDP are the two main Transport layer protocols. TCP trades overhead for guaranteed, ordered, error-checked delivery; UDP trades guarantees for speed and low latency. Choosing between them depends on whether losing a packet is worse than delaying it.',
    concepts: [
      ['TCP three-way handshake and teardown', 'Client sends SYN (seq=x), server replies SYN-ACK (seq=y, ack=x+1), client sends ACK (ack=y+1). Connection closes with a four-way FIN/ACK exchange (TIME_WAIT ensures the final ACK arrives and old packets expire).'],
      ['Reliability mechanisms', 'Sequence numbers order segments; acknowledgements (cumulative and selective) confirm receipt; retransmission on timeout or duplicate ACK (fast retransmit) recovers loss; checksums detect corruption; flow control uses a receiver-advertised window so a fast sender does not overwhelm the receiver.'],
      ['Congestion control', 'TCP probes available network capacity with a congestion window: slow start (exponential growth), congestion avoidance (linear growth), fast retransmit/recovery on triple duplicate ACK, and timeout → reset to 1 MSS. Modern variants include CUBIC and BBR.'],
      ['UDP datagrams', 'An 8-byte header (source port, dest port, length, checksum) with no connection, sequencing, ACKs or retransmission. Applications handle ordering/loss themselves if needed (QUIC/HTTP3 implements reliability over UDP). Used for DNS queries, VoIP, live video, gaming and broadcast/multicast.'],
      ['Ports and sockets', 'A socket is identified by (source IP, source port, dest IP, dest port, protocol); multiple client connections to the same server port are distinguished by their ephemeral source ports.']
    ],
    example: ['TCP: SYN → SYN-ACK → ACK  (then data + ACKs + FIN/ACK)\nUDP: just send datagrams\n\nHTTP  -> TCP 80    HTTPS -> TCP 443\nDNS   -> UDP 53 (queries); TCP 53 for zone transfers/large replies', 'For a web page, losing one segment means the page is wrong, so TCP retransmits it. For a live call, waiting to retransmit an old audio packet would cause a stutter, so UDP simply plays the next packet and hides the tiny loss.'],
    mistakes: ['Saying "TCP is faster than UDP" — UDP has lower latency/overhead, while TCP may deliver higher effective throughput on lossy links thanks to congestion control.', 'Forgetting that DNS can use TCP as well as UDP.'],
    sources: [['Cloudflare: TCP vs UDP', 'https://www.cloudflare.com/learning/network-layer/tcp-vs-udp/'], ['RFC 9293: TCP Specification', 'https://www.rfc-editor.org/rfc/rfc9293'], ['GeeksforGeeks: TCP vs UDP', 'https://www.geeksforgeeks.org/difference-between-tcp-and-udp/']]
  },
  {
    expl: 'Routers connect different IP networks and must know where to send each packet. Static routes are manually configured; dynamic routing protocols let routers exchange reachability information and automatically adapt when a link fails. Interior protocols run inside one organisation, exterior protocols between autonomous systems.',
    concepts: [
      ['Static vs dynamic routing', 'Static routes are simple, secure and predictable for small or stub networks (e.g. a default route to the ISP) but require manual updates on topology changes. Dynamic protocols discover networks and recompute paths automatically at the cost of CPU, bandwidth and convergence time.'],
      ['Distance-vector (RIP)', 'Each router periodically shares its distance (hop count) table with neighbours using Bellman-Ford. Simple but slow to converge, limited to 15 hops, and vulnerable to routing loops (mitigated by split horizon, poison reverse and hold-down timers).'],
      ['Link-state (OSPF, IS-IS)', 'Routers flood link-state advertisements (LSAs) to build an identical topology map of their area, then run Dijkstra\'s shortest-path algorithm with cost based on bandwidth. Faster convergence, hierarchical areas and no hop-count limit; more memory/CPU than RIP.'],
      ['Path-vector (BGP)', 'The exterior gateway protocol of the internet. Routers advertise full AS paths to destination prefixes; policies and AS path length (plus local preference, MED) guide selection, allowing organisations to control traffic entry/exit.'],
      ['Convergence and metrics', 'Convergence is the time until all routers agree on the best paths after a change. Metrics differ: RIP = hops, OSPF = cost (from bandwidth), EIGRP = composite of bandwidth/delay/load/reliability. Longest-prefix match wins when several routes cover a destination.']
    ],
    example: ['Router A: 192.168.2.0/24 via 10.0.0.2 (OSPF, cost 10)\nRouter A: 0.0.0.0/0     via 10.0.0.1 (static default)\nPacket to 192.168.2.5   → matches /24 (longer prefix) → 10.0.0.2\nPacket to 8.8.8.8       → only default matches → 10.0.0.1', 'Routers always choose the most specific (longest) matching prefix over a default route, regardless of the routing protocol that installed it. That is why a /24 overrides 0.0.0.0/0.'],
    mistakes: ['Assuming RIP and OSPF pick paths by the same metric — RIP counts hops (a slow 1-hop link can beat a fast 2-hop link), OSPF uses link cost.', 'Saying BGP is an interior protocol — BGP connects autonomous systems (exterior); OSPF/IS-IS/RIP/EIGRP are interior.'],
    sources: [['Cisco: Routing Protocols Explained', 'https://www.cisco.com/c/en/us/about/glossary/routing-protocols.html'], ['GeeksforGeeks: Routing Algorithms', 'https://www.geeksforgeeks.org/routing-algorithms/'], ['Cloudflare: What is BGP?', 'https://www.cloudflare.com/learning/network-layer/what-is-bgp/']]
  },
  {
    expl: 'Application-layer protocols define how software talks over a network. Email uses SMTP to send, and IMAP or POP3 to retrieve messages; file transfer uses FTP/SFTP, while network management uses SNMP. Each protocol specifies message formats, commands, reply codes and default ports.',
    concepts: [
      ['SMTP (Simple Mail Transfer Protocol)', 'Used to submit and relay outgoing mail between mail servers, typically port 25 (server-to-server), 587 (submission with STARTTLS) or 465 (SMTPS). Commands: HELO/EHLO, MAIL FROM, RCPT TO, DATA, QUIT. SMTP only pushes mail; it is not for reading your inbox.'],
      ['IMAP vs POP3', 'IMAP (port 993 with TLS) synchronises folders and read/unread flags with the server — ideal for multiple devices. POP3 (port 995 with TLS) downloads messages to one client and usually deletes them from the server — simpler but poor for multi-device use.'],
      ['MIME and email security', 'MIME extends SMTP to carry attachments, HTML bodies and non-ASCII text. SPF, DKIM and DMARC are DNS-based mechanisms that authenticate sending domains and combat spoofing/phishing.'],
      ['FTP, SFTP and TFTP', 'FTP (ports 20/21) separates control and data connections and sends credentials in plaintext unless FTPS; SFTP runs over SSH (port 22) with encryption and is preferred; TFTP is a minimal UDP-based transfer used for booting devices.'],
      ['Other application protocols', 'SSH (secure remote shell, port 22), SNMP (network device monitoring, UDP 161), Telnet (insecure, avoid), NTP (clock sync, UDP 123), DHCP (automatic IP assignment, UDP 67/68).']
    ],
    example: ['SMTP:  EHLO client.com  →  250 OK\n       MAIL FROM:<asha@client.com>  → 250 OK\n       RCPT TO:<ravi@server.com>    → 250 OK\n       DATA  → 354 End with <CRLF>.<CRLF>  → 250 Queued\nIMAP:  SELECT INBOX; FETCH 1 BODY[]; STORE 1 +FLAGS (\\Seen)', 'SMTP uses three-digit reply codes (2xx success, 3xx continue, 4xx temporary failure, 5xx permanent failure) and pushes mail to the recipient\'s server. IMAP then lets the recipient read and synchronise that mailbox from any device.'],
    mistakes: ['Saying SMTP retrieves email — SMTP sends/relays; IMAP or POP3 retrieves.', 'Using plain FTP for credentials or sensitive files instead of SFTP/FTPS.'],
    sources: [['GeeksforGeeks: SMTP, IMAP and POP3', 'https://www.geeksforgeeks.org/smtp-protocol/'], ['RFC 5321: Simple Mail Transfer Protocol', 'https://www.rfc-editor.org/rfc/rfc5321'], ['Cloudflare: What is SFTP?', 'https://www.cloudflare.com/learning/access-management/what-is-sftp/']]
  },
  {
    expl: 'Network security protects data and infrastructure from unauthorised access, interception and disruption. Core goals are confidentiality, integrity and availability (the CIA triad). Firewalls, encryption, authentication and secure protocols such as TLS work together at different layers.',
    concepts: [
      ['CIA triad', 'Confidentiality: only authorised parties can read data (encryption, access control). Integrity: data is not altered unnoticed (hashes, digital signatures, HMAC). Availability: systems stay reachable (redundancy, DDoS protection, backups).'],
      ['Firewalls and IDS/IPS', 'A packet-filtering firewall checks source/destination IP, port and protocol; stateful firewalls track active connections; application-layer (WAF) firewalls inspect HTTP for attacks like SQL injection. IDS detects and alerts, IPS also blocks suspicious traffic in real time.'],
      ['Encryption: symmetric vs asymmetric', 'Symmetric (AES, ChaCha20) uses one shared key and is fast for bulk data. Asymmetric (RSA, ECC) uses public/private key pairs for key exchange and digital signatures but is slower. HTTPS/TLS combines both: asymmetric authentication + key exchange, then symmetric session encryption.'],
      ['TLS handshake essentials', 'Client and server negotiate a cipher suite, the server presents a certificate signed by a trusted CA (proving identity), both authenticate/derive shared keys, then exchange encrypted application data with message authentication (AEAD).'],
      ['Common threats and defences', 'Eavesdropping → TLS/VPN; MITM → certificate validation, HSTS, pinning; replay → timestamps/nonces; DDoS → rate limiting, CDN/Anycast, filtering; phishing/spoofing → MFA, SPF/DKIM/DMARC; malware → patching, least privilege, segmentation.']
    ],
    example: ['HTTPS/TLS flow:\n1. ClientHello (supported cipher suites)\n2. ServerHello + digital certificate (contains server public key)\n3. Client verifies cert chain → generates session key, encrypts with server public key\n4. Both switch to fast symmetric AES-GCM for the HTTP data', 'Asymmetric crypto solves the "how do two strangers agree on a secret over an insecure wire" problem; symmetric crypto then delivers fast encrypted throughput. Certificate verification prevents an attacker from substituting their own public key.'],
    mistakes: ['Saying HTTPS encrypts everything including the destination IP — TLS protects the HTTP payload and headers, but IP addresses and SNI can still be visible to observers unless additional techniques (e.g. ECH/VPN) are used.', 'Disabling certificate verification in code to "fix" a TLS error — that removes MITM protection entirely.'],
    sources: [['Cloudflare Learning Center: TLS/SSL', 'https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/'], ['OWASP: Top 10 Web Risks', 'https://owasp.org/www-project-top-ten/'], ['Khan Academy: Cryptography', 'https://www.khanacademy.org/computing/computer-science/cryptography']]
  }
],
verbal: [
  {
    expl: 'Parts of Speech classify words by the job they do in a sentence. Knowing the eight categories — noun, pronoun, verb, adjective, adverb, preposition, conjunction and interjection — lets you build grammatically correct sentences and spot errors quickly in placement verbal rounds.',
    concepts: [
      ['Nouns and Pronouns', 'A noun names a person, place, thing or idea (student, Pune, honesty); common vs proper, countable vs uncountable, singular vs plural. A pronoun replaces a noun (he, she, it, they, this, who) and must agree with its antecedent in number and gender.'],
      ['Verbs', 'A verb expresses action or state (run, is, seem). Main verbs carry meaning; auxiliary verbs (be, have, do, will, can) form tenses, voice and mood. Transitive verbs take an object ("She wrote a letter"); intransitive verbs do not ("He slept").'],
      ['Adjectives and Adverbs', 'Adjectives modify nouns or pronouns ("a careful engineer"); adverbs modify verbs, adjectives or other adverbs ("She works carefully", "very fast"). Many adverbs end in -ly, but not all (fast, well, hard), and some -ly words are adjectives (friendly, lovely).'],
      ['Prepositions and Conjunctions', 'Prepositions show relationships of place, time or direction (in, on, at, by, with, for, from, between). Conjunctions join words, phrases or clauses: coordinating (and, but, or, so), subordinating (because, although, when, since) and correlative (either…or, neither…nor).'],
      ['Interjections and determining word class', 'Interjections express emotion ("Alas!", "Wow!"). The same word can change class by position: "light" is a noun in "turn on the light", an adjective in "a light bag", and a verb in "light the lamp" — always check function in context.']
    ],
    example: ['The quick brown fox jumped swiftly over the lazy dog.\nquick/brown/lazy = adjectives, fox/dog = nouns, jumped = verb,\nswiftly = adverb, over = preposition, the = article/determiner', 'Reading a sentence this way reveals the skeleton "fox jumped" and shows exactly which words add description or relationships — the fastest route to spotting agreement, tense and modifier errors.'],
    mistakes: ['Using an adjective where an adverb is needed: "She sings good" → "She sings well" (well is the adverb of good).', 'Confusing "between" (two items) with "among" (three or more), or "fewer" (countable) with "less" (uncountable).'],
    sources: [['Purdue OWL: Grammar Basics', 'https://owl.purdue.edu/owl/general_writing/grammar/index.html'], ['Khan Academy: Grammar', 'https://www.khanacademy.org/humanities/grammar'], ['Grammarly Blog: Parts of Speech', 'https://www.grammarly.com/blog/parts-of-speech/']]
  },
  {
    expl: 'Tenses combine time (past, present, future) with aspect (simple, continuous, perfect, perfect continuous) to show when an action happens and whether it is completed, ongoing or connected to another time. Accurate tense use is one of the most frequently tested areas in sentence-correction questions.',
    concepts: [
      ['Simple tenses', 'Simple present for habits, facts and schedules ("She works daily"; "The train leaves at 6"). Simple past for a finished event at a definite time ("He wrote a letter yesterday"). Simple future with will/shall for predictions and spontaneous decisions ("I will call you").'],
      ['Continuous (progressive) tenses', 'be + -ing shows an action in progress at a point in time ("They are studying now"; "I was reading when he called"). Avoid stative verbs (know, believe, own, like) in continuous forms in standard formal English.'],
      ['Perfect tenses', 'have + past participle links a prior action to a later reference point. Present perfect ("I have lived here since 2020") connects past to now; past perfect ("She had left before I arrived") marks the earlier of two past events; future perfect ("By next year, she will have completed her degree") looks back from a future point.'],
      ['Time markers', 'since + starting point (since 2020), for + duration (for three years), yesterday/last year/ago → simple past, already/yet/just → present perfect, by + future time → future perfect, while/when + continuous for interrupted actions.'],
      ['Sequence of tenses', 'In reported speech and conditional sentences, tenses often backshift ("He said he was tired") or follow fixed patterns: First conditional (If it rains, I will stay), Second (If I were rich, I would travel), Third (If I had known, I would have gone).']
    ],
    example: ['I have lived here since 2020.        (past → now, still true)\nShe had left before I arrived.       (earlier past)\nBy next year, she will have completed her degree.', 'Since pairs with a starting point, for with a length of time. Past perfect is required when describing which of two past actions happened first. Future perfect expresses completion before a stated future deadline.'],
    mistakes: ['Using simple past with "since" or "for" when the action continues into the present: "I live here since 2020" → "I have lived here since 2020".', 'Using "will" in the if-clause of a first conditional: "If it will rain, I will stay" → "If it rains, I will stay".'],
    sources: [['Purdue OWL: Tenses', 'https://owl.purdue.edu/owl/general_writing/grammar/verb_tenses.html'], ['British Council: English Grammar Tenses', 'https://www.britishcouncil.org/english/grammar/tenses'], ['W3Schools: English Tenses', 'https://www.w3schools.com/english/eng_grammar_tenses.asp']]
  },
  {
    expl: 'Subject-verb agreement means the verb matches its true subject in number (singular/plural). It looks simple until intervening phrases, inverted word order or indefinite pronouns hide the subject — which is exactly why exam questions love testing it.',
    concepts: [
      ['Find the true subject', 'Ignore everything between the subject and the verb (prepositional phrases, parenthetical remarks). "The box of books IS heavy" — the subject is box (singular), not books. Cross out noise phrases mentally before choosing the verb.'],
      ['Indefinite pronouns', 'Each, every, either, neither, anyone, everyone, somebody, everything and one are grammatically singular: "Each of the boys has a pen", "Everyone is present". Both, few, many, several and others are plural.'],
      ['Correlative conjunctions', 'With either…or / neither…nor / not only…but also, the verb agrees with the nearer subject: "Neither the teacher nor the students were ready", but "Neither the students nor the teacher was ready".'],
      ['Collective nouns and quantities', 'Team, committee, family and company take singular verbs in formal writing when acting as one unit ("The committee has decided"); plural when members act individually. "A number of" is plural, "the number of" is singular; "two-thirds of the water" follows water (uncountable → singular), "two-thirds of the students" is plural.'],
      ['Inverted sentences and there', 'In "There are three reasons" the verb agree with the following noun (reasons). In questions ("Does she know?") and sentences beginning with adverbs ("Rarely does he complain"), locate the subject after the auxiliary.']
    ],
    example: ['Each of the boys has a pen.              (Each = singular)\nNeither the teacher nor the students were ready. (nearer = students)\nThe quality of the products is high.    (subject = quality)', 'In every case, ignoring the distracting phrase or applying the nearest-subject rule gives the correct verb. Read the sentence aloud without the middle phrase if the agreement is not obvious.'],
    mistakes: ['Agreeing with the nearest noun inside a prepositional phrase ("The list of items are long" → "is long").', 'Treating "each" or "every" as plural because the phrase contains a plural noun ("Every student has", not "have").'],
    sources: [['Purdue OWL: Subject-Verb Agreement', 'https://owl.purdue.edu/owl/general_writing/grammar/subject_verb_agreement.html'], ['Khan Academy: Subject-Verb Agreement', 'https://www.khanacademy.org/humanities/grammar/syntax-conventions'], ['Grammarly: Subject-Verb Agreement', 'https://www.grammarly.com/blog/subject-verb-agreement/']]
  },
  {
    expl: 'Articles (a, an, the) and prepositions (in, on, at, by, for, with…) are small words that cause disproportionate errors. Articles depend on sound (not just spelling) and on whether the noun is specific; prepositions follow fixed usage patterns that are best learned in phrases.',
    concepts: [
      ['a vs an', 'Use a before a consonant SOUND and an before a vowel SOUND: a book, a university (yoo-), a one-time fee (wun-), but an hour (silent h), an honest man, an MP (em-). Pronunciation, not the first letter, decides.'],
      ['the vs zero article', 'Use the for a specific, already-known or unique noun (the sun, the student who called, the same hotel twice). Use a/an for one non-specific countable item (I need a pen). Use no article for general plural/uncountable concepts (Water is essential; Dogs bark) and most proper names.'],
      ['Prepositions of time', 'At for precise clock times and festivals (at 6 pm, at Diwali), on for days and dates (on Monday, on 15 August), in for months, years, seasons and parts of the day (in July, in 2026, in the morning). Note "at night" and "on the morning of 15 August" as exceptions.'],
      ['Prepositions of place', 'At for a point/address (at the bus stop, at 12 MG Road), in for enclosed spaces and large places (in the room, in Pune), on for surfaces and streets (on the table, on Main Street).'],
      ['Fixed collocations', 'Learn verb/adjective + preposition pairs as chunks: good at, interested in, depend on, result in (cause) vs result from (cause), consist of, suffer from, agree with (a person) / agree to (a proposal), married to, different from, proud of, responsible for.']
    ],
    example: ['An honest man entered the room at 6 pm on Monday.\nShe is good at maths and lives in Pune.\n"___ honest man" → An  (h is silent, vowel sound)', '"An" is chosen because "honest" begins with a vowel sound despite starting with the consonant letter h. "The room" is specific, "at 6 pm" is a clock time, "on Monday" a day, "good at" and "in Pune" are fixed usages.'],
    mistakes: ['Using "a" before "honest", "hour", "heir" or "MBA" because of the written first letter rather than the spoken sound.', 'Saying "I have lived here from 2020" or "in 15 August"; use since 2020 and on 15 August.'],
    sources: [['British Council: Articles', 'https://www.britishcouncil.org/english/grammar/articles'], ['Purdue OWL: Prepositions', 'https://owl.purdue.edu/owl/general_writing/grammar/prepositions.html'], ['Cambridge Dictionary: Prepositions', 'https://dictionary.cambridge.org/grammar/british-grammar/prepositions']]
  },
  {
    expl: 'Synonyms are words with similar meanings and antonyms are words with opposite meanings. Placement verbal sections test vocabulary in context — not just memorised word lists. Learning word families, prefixes, suffixes and root words builds a much larger usable vocabulary faster.',
    concepts: [
      ['Context is king', 'Words rarely have one exact synonym in every sentence. "Fast" maps to rapid, swift, quick, or prompt depending on whether it describes speed of movement, action or response. Always check tone, register and collocation before picking a substitute.'],
      ['Prefixes that reverse meaning', 'un- (happy→unhappy), in-/im-/il-/ir- (accurate→inaccurate, possible→impossible, legal→illegal, regular→irregular), dis- (agree→disagree), non- (essential→non-essential), a-/an- (symmetric→asymmetric). These instantly generate antonyms.'],
      ['Suffixes that change class', '-ful / -less (careful / careless), -able / -ible (readable / flexible), -ous (dangerous), -ive (effective), -ment (development), -tion (information), -ly (quickly). Knowing them helps you predict a word\'s part of speech in a blank.'],
      ['Latin/Greek roots', 'aud (hear: audience, audible), vis (see: vision, visible), port (carry: transport, import), dict (say: predict, dictionary), log/logue (speech/study: logic, dialogue), cred (believe: credible, credit), phil (love: philosophy). Roots unlock unfamiliar words.'],
      ['Building retention', 'Learn words in pairs (synonym + antonym) with an example sentence and a phrase ("meticulous attention to detail"), review spaced over days, and read editorials or short articles daily rather than cramming raw lists.']
    ],
    example: ['rapid ≈ fast / swift / prompt     ↔ antonym: slow / sluggish\nexpand ≈ grow / enlarge / extend  ↔ antonym: shrink / contract\nmeticulous ≈ careful / thorough   ↔ antonym: careless / sloppy', 'Notice each synonym set is not fully interchangeable: "prompt reply" sounds natural, "swift reply" less so. Memorise the company a word keeps (its collocations) along with its meaning.'],
    mistakes: ['Choosing a "synonym" with the wrong emotional tone (e.g. "thrifty" vs "stingy" — both mean careful with money, but one praises and one criticises).', 'Assuming a negative prefix always attaches directly: "in- + possible" assimilates to "impossible" before p/b/m, and to "illegal" before l.'],
    sources: [['Merriam-Webster: Word Roots and Vocabulary', 'https://www.merriam-webster.com/'], ['Purdue OWL: Vocabulary Building', 'https://owl.purdue.edu/owl/general_writing/academic_writing/vocabulary.html'], ['IndiaBIX: English Synonyms and Antonyms Practice', 'https://www.indiabix.com/english/synonyms/']]
  },
  {
    expl: 'Sentence correction asks you to find and fix errors in grammar, agreement, tense, pronoun reference, modifiers and parallelism — or choose "no error". A systematic checklist beats intuition: check the skeleton and agreement first, then tense, pronouns, modifiers and sentence structure.',
    concepts: [
      ['Step 1: subject-verb agreement', 'Strip away modifiers and prepositional phrases to expose the subject and verb. Check singular/plural and compounded subjects (either…or → nearer subject).'],
      ['Step 2: tense and voice', 'Ensure tenses are consistent and logically sequenced (past perfect before simple past). Keep parallel structures in lists ("to read, to write, and to learn", not "to read, writing, and to learn").'],
      ['Step 3: pronouns and antecedents', 'A pronoun must agree with its antecedent in number and gender and refer unambiguously. "Each student should bring his or her book" (or "their" in modern singular usage), not "Each student should bring their books" in strict formal tests. Avoid vague "this" or "it" with no clear noun.'],
      ['Step 4: modifiers and comparison', 'Place modifiers next to what they modify ("Only I saw him" ≠ "I only saw him"). Avoid dangling modifiers ("Walking down the street, the tree looked beautiful" — the tree was not walking). Compare like with like: "The salary of a engineer is higher than a teacher" → "...than that of a teacher."'],
      ['Step 5: redundancy and word choice', 'Cut duplicated meaning ("past history", "revert back", "very unique", "more preferable") and choose the right word (affect = verb, effect = noun; its = possessive, it\'s = it is; compliment vs complement).']
    ],
    example: ['Incorrect: Neither the manager nor the employees was present.\nCorrect:   Neither the manager nor the employees were present.\nIncorrect: The data are accurate, but the conclusion are flawed.\nCorrect:   The data are accurate, but the conclusion is flawed.', 'In the first, the nearer subject "employees" is plural → were. In the second, "data" is plural but "conclusion" is singular, so each verb must match its own subject. Checking each clause independently catches mixed errors.'],
    mistakes: ['Picking the option that merely "sounds polished" instead of verifying the grammatical rule — some wrong options are deliberately fluent-sounding.', 'Changing a correct "No error" sentence because you suspect a hidden trick; always verify each rule before editing.'],
    sources: [['Purdue OWL: Grammar and Style', 'https://owl.purdue.edu/owl/general_writing/grammar/index.html'], ['IndiaBIX: English Sentence Correction', 'https://www.indiabix.com/english/sentence-correction/'], ['Grammarly: Common Grammar Mistakes', 'https://www.grammarly.com/blog/grammar-mistakes/']]
  },
  {
    expl: 'Active voice puts the doer of the action as the subject ("The chef prepared the meal"); passive voice puts the receiver first ("The meal was prepared by the chef"). Formal writing often prefers active voice for clarity, while passive voice is useful when the actor is unknown or unimportant.',
    concepts: [
      ['Basic transformation', 'Object becomes the new subject, add the appropriate form of be in the SAME tense as the original verb, then add the past participle (V3), and optionally "by + original subject". "He wrote a letter" (simple past) → "A letter was written by him."'],
      ['Tense mapping table', 'Simple present → am/is/are + V3; Simple past → was/were + V3; Simple future → will be + V3; Present continuous → is/are being + V3; Present perfect → has/have been + V3; Past perfect → had been + V3; Modals → modal + be + V3 (can be done, must be submitted).'],
      ['Intransitive verbs cannot be passive', 'Verbs with no object (happen, sleep, arrive, die, occur) cannot be made passive: "An accident happened" has no passive form. Only transitive verbs with an object can shift.'],
      ['When passive is better', 'When the doer is unknown ("My bike was stolen"), obvious ("The law was passed"), or you want to emphasise the result/process ("The samples were tested in a lab"). Scientific reports use passive heavily for objectivity.'],
      ['Avoiding awkward passive', 'Prefer active for direct, vigorous writing: "The committee rejected the proposal" is clearer than "The proposal was rejected by the committee" unless the proposal is the focus.']
    ],
    example: ['Active:  He wrote a letter.\nPassive: A letter was written by him.\n\nActive:  They will complete the project tomorrow.\nPassive: The project will be completed tomorrow.', 'In the first pair, "wrote" is simple past so the passive uses "was + written". In the second, "will complete" becomes "will be + completed"; the doer "they" is omitted because it is obvious.'],
    mistakes: ['Changing the tense during conversion: "He wrote a letter" → "A letter is written by him" (present instead of past).', 'Trying to passivise intransitive verbs ("He was slept" is impossible) or forgetting the past participle ("A letter was wrote").'],
    sources: [['Purdue OWL: Active and Passive Voice', 'https://owl.purdue.edu/owl/general_writing/grammar/active_and_passive_voice.html'], ['W3Schools: English Active/Passive', 'https://www.w3schools.com/english/eng_grammar_active_passive.asp'], ['IndiaBIX: Active and Passive Voice Practice', 'https://www.indiabix.com/english/active-and-passive-voice/']]
  },
  {
    expl: 'Reading comprehension tests whether you can extract information from a passage accurately, infer what is implied, identify the main idea and understand the author\'s tone — without importing outside knowledge. A structured reading method improves both speed and accuracy under time pressure.',
    concepts: [
      ['Skim first, then read strategically', 'Glance at the title and the first/last sentences of each paragraph to get the passage\'s map. If time is tight, read the questions first so you know what to look for, then scan for keywords and read the relevant sentences carefully.'],
      ['Main idea vs supporting detail', 'The main idea is the central point the whole passage develops, usually signalled in the opening or concluding sentences. A supporting detail is one example or fact; an option that is true but too narrow is not the main idea.'],
      ['Inference vs assumption', 'An inference is logically supported by clues in the text ("the streets were empty and shops shut" → likely early morning or a holiday). An assumption is something the author takes for granted without stating it. Never choose an option that requires outside facts or extreme words like "always" or "only".'],
      ['Tone and purpose', 'Identify attitude (analytical, critical, appreciative, sarcastic, cautious, optimistic) from word choices and qualifiers ("perhaps", "undoubtedly", "unfortunately"). Purpose asks why the author wrote it: to inform, persuade, compare, warn or entertain.'],
      ['Vocabulary in context', 'Use surrounding sentences, contrast markers (however, unlike, whereas), cause-effect markers (therefore, consequently) and word parts to deduce an unfamiliar word\'s meaning rather than its most common dictionary sense.']
    ],
    example: ['Passage: "Although early studies praised the method, later trials with larger samples found its gains were modest and often disappeared after six months."\nQ: What is the author\'s attitude? → Cautious / critical of early claims.\nThe contrast marker "Although … later trials" signals the shift in evidence.', 'Notice the answer comes strictly from the contrast and qualifiers ("modest", "often disappeared"), not from personal opinions about the method. Avoid options that say "completely ineffective" — that overstates the text.'],
    mistakes: ['Choosing an option because it is factually true in the real world but not supported by the passage.', 'Treating a single example or detail as the central theme, or falling for extreme absolutes (all, never, exclusively) when the passage uses hedged language.'],
    sources: [['Purdue OWL: Reading Critically', 'https://owl.purdue.edu/owl/general_writing/academic_writing/reading_critically.html'], ['IndiaBIX: Reading Comprehension Practice', 'https://www.indiabix.com/english/reading-comprehension/'], ['Khan Academy: Reading Comprehension', 'https://www.khanacademy.org/ela']]
  },
  {
    expl: 'Para Jumbles (sentence rearrangement) ask you to put scrambled sentences into a coherent paragraph. Success comes from spotting the independent opening sentence and then following grammatical and logical links: pronoun references, repetition of key terms, connectors and fixed pairs.',
    concepts: [
      ['Find the opener', 'The first sentence usually introduces a subject without depending on earlier context: no "this/these/it/he" referring to an unknown noun, no "however/therefore/also" at the start, and no "the" pointing to something not yet introduced. Options that cannot open can be eliminated immediately.'],
      ['Pronoun-noun and article chains', 'A sentence containing "this method" must follow one that introduces a method. "A scientist…" is typically followed by "The scientist…". Matching singular/plural and definite/indefinite articles reveals mandatory pairs (AB pairs).'],
      ['Connectors and transition words', 'However/but signal contrast; therefore/thus/as a result signal conclusion; moreover/furthermore/in addition signal addition; for example/such as introduce specifics; meanwhile/later/afterwards signal sequence. These fix the relative order of adjacent sentences.'],
      ['Logical progression', 'General → specific, cause → effect, problem → solution, old → new, or chronological order. Check that the final sentence closes the thought rather than introducing a brand-new topic.'],
      ['Elimination strategy', 'Rather than trying all permutations, test the answer choices against mandatory pairs and the opener: most multiple-choice options break at least one pair, so you can discard them quickly.']
    ],
    example: ['A. However, its cost remains high.\nB. Electric vehicles reduce emissions.\nC. Therefore, adoption is still limited.\nD. This makes them attractive to cities.\n\nCorrect order: B → D → A → C', 'B introduces "Electric vehicles" (independent opener). "This" in D refers to reduced emissions (BD pair). "However" in A contrasts with that advantage and "its cost" refers to an electric vehicle. "Therefore" in C concludes from high cost.'],
    mistakes: ['Starting with a sentence that contains an unresolved pronoun ("It was introduced in 1990") simply because it appears first in an option.', 'Relying on "which option sounds smooth" instead of identifying mandatory pronoun/connector pairs.'],
    sources: [['IndiaBIX: Para Jumbles Practice', 'https://www.indiabix.com/english/para-jumbles/'], ['Purdue OWL: Paragraph Coherence', 'https://owl.purdue.edu/owl/general_writing/paragraphs/paragraph_development.html'], ['Grammarly: Coherence and Cohesion', 'https://www.grammarly.com/blog/cohesion/']]
  },
  {
    expl: 'Idioms are figurative phrases whose meaning cannot be deduced word by word ("break the ice" = start a conversation). Formal email writing tests clarity, politeness and structure. Both are practical skills for workplace communication and placement group discussions.',
    concepts: [
      ['How idioms work', 'They are learned as fixed chunks with a cultural story: "break the ice" (easing first awkwardness), "bite the bullet" (endure something unpleasant), "hit the nail on the head" (identify the exact issue), "on the same page" (in agreement), "burn the midnight oil" (work late), "a blessing in disguise" (a hidden benefit).'],
      ['Using idioms appropriately', 'Idioms add warmth in conversation and informal writing, but in formal reports or international teams they can confuse non-native readers. Use them sparingly and never translate them literally.'],
      ['Email structure', 'Subject line (specific: "Meeting Rescheduled: 28 Dec, 3 PM"), salutation (Dear Ms Rao / Hi Ravi), opening purpose ("I am writing to confirm…"), body in short paragraphs or bullets, clear call to action with a deadline, polite closing ("Kind regards") and signature.'],
      ['Tone and politeness', 'Use hedges and modals for requests: "Could you please share…", "Would it be possible to…", "I would appreciate it if…". Replace blaming language ("You forgot the file") with neutral phrasing ("The file appears to be missing"). Keep it concise — busy readers scan.'],
      ['Common email pitfalls', 'Missing subject line, ALL CAPS (shouting), vague urgency, attaching the wrong version, reply-all to everyone unnecessarily, and forgetting to proofread names, dates and links.']
    ],
    example: ['Subject: Request for Project Update by 29 Dec\n\nDear Mr. Sharma,\n\nCould you please share the current status of the login module by\n5 PM tomorrow? I would also appreciate a note on any blockers.\n\nKind regards,\nAsha', 'The subject states the topic and deadline, the request uses "Could you please" and "would appreciate" for politeness, and the action required is unambiguous — the traits recruiters look for in professional emails.'],
    mistakes: ['Using an idiom literally in formal writing ("We will break the ice at the client site" can baffle a reader).', 'Writing long unstructured paragraphs or omitting the specific date/action in a request email.'],
    sources: [['Cambridge Dictionary: Idioms', 'https://dictionary.cambridge.org/dictionary/english/idiom'], ['Purdue OWL: Email Etiquette', 'https://owl.purdue.edu/owl/general_writing/communication/email_etiquette.html'], ['IndiaBIX: English Idioms & Phrases', 'https://www.indiabix.com/english/idioms-and-phrases/']]
  }
],
apt: [
  {
    expl: 'Percentages and ratios are the building blocks of quantitative aptitude. A percentage is a fraction expressed per 100, and a ratio compares two quantities by division. Almost every profit-loss, interest, mixture and data-interpretation question ultimately reduces to these two ideas.',
    concepts: [
      ['Percentage basics', 'x% of N = N × x / 100. To convert a fraction to a percentage multiply by 100 (3/4 = 75%); to convert a percentage to a fraction divide by 100 and simplify (25% = 1/4). Memorising 1/2=50%, 1/3=33⅓%, 1/4=25%, 1/5=20%, 1/6=16⅔%, 1/8=12.5% saves huge time.'],
      ['Percent change', 'Percentage change = (new − old) / old × 100 — the base is always the ORIGINAL value. An increase of 25% followed by a decrease of 25% does NOT return to the original: 100 → 125 → 93.75 (net −6.25%).'],
      ['Successive changes', 'Two successive changes of a% and b% multiply by (1 + a/100)(1 + b/100). For successive increases of a and b, net = a + b + ab/100; for an increase a and decrease b, net = a − b − ab/100.'],
      ['Ratio and proportion', 'a:b means a/b; if a:b = c:d then ad = bc (cross-multiplication). If A:B = 2:3 and A = 10, one part = 5 so B = 15. To compare ratios, convert to decimals or equalise one term.'],
      ['Splitting a quantity', 'To divide N in ratio a:b, each part = N/(a+b), so shares are Na/(a+b) and Nb/(a+b). For three-way a:b:c use N/(a+b+c).']
    ],
    example: ['20% of 250 = 250 × 20/100 = 50\nA:B = 2:3, A = 10 → 1 part = 5 → B = 15\nPrice up 20% then down 20%: 100 → 120 → 96 (net −4%)', 'The last line shows why percentage bases matter: the 20% decrease is taken on 120, not 100. Using successive-change formula: +20 − 20 − (20×20)/100 = −4%.'],
    mistakes: ['Taking the percentage of the new value instead of the original when computing percentage change.', 'Assuming equal +x% and −x% changes cancel out — they always produce a net loss of x²/100 %.'],
    sources: [['Khan Academy: Percentages', 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-percent'], ['IndiaBIX: Percentage Questions', 'https://www.indiabix.com/aptitude/percentage/'], ['Math is Fun: Percentages', 'https://www.mathsisfun.com/percentage.html']]
  },
  {
    expl: 'Time, Speed and Distance and Time and Work are two of the highest-yield aptitude topics. Both rely on a single idea — rate × time = work/distance — and clever use of ratios, units and relative speed turns long word problems into quick mental arithmetic.',
    concepts: [
      ['Core speed formulas', 'Speed = Distance / Time; Distance = Speed × Time; Time = Distance / Speed. Convert km/h to m/s by multiplying by 5/18, and m/s to km/h by 18/5. Average speed over equal distances = 2xy/(x+y) (harmonic mean), NOT (x+y)/2.'],
      ['Relative speed', 'Two bodies moving in the SAME direction: relative speed = |v₁ − v₂|; in OPPOSITE directions = v₁ + v₂. For a train of length L crossing a pole, distance = L; crossing a platform of length P, distance = L + P; two trains crossing each other, distance = L₁ + L₂.'],
      ['Work rate method', 'If A finishes a job in d days, A\'s one-day work = 1/d. Working together, rates add: 1/10 + 1/15 = (3+2)/30 = 1/6 → 6 days. If A is twice as efficient as B, their time ratio is 1:2 (efficiency and time are inversely proportional).'],
      ['Pipes and cisterns', 'Inlet pipes add positive rates, outlet/leak pipes subtract. Net rate = inlet rate − outlet rate; time to fill = 1 / net rate.'],
      ['Unit consistency', 'Check that all distances and times use compatible units before substituting. Many errors come from mixing minutes with hours or metres with kilometres.']
    ],
    example: ['A does a job in 10 days, B in 15 days.\nA\'s rate = 1/10, B\'s rate = 1/15\nTogether = 1/10 + 1/15 = 1/6 → 6 days.\n\n150 km in 3 h → 50 km/h', 'Adding 1-day work fractions gives the fraction of the whole job finished per day; its reciprocal is the number of days for the full job. For the car, simple division gives speed directly.'],
    mistakes: ['Using the arithmetic mean (x+y)/2 for average speed when equal distances are travelled at x and y — the correct formula is 2xy/(x+y) because more time is spent at the slower speed.', 'Adding times instead of rates when people work together.'],
    sources: [['IndiaBIX: Time and Work', 'https://www.indiabix.com/aptitude/time-and-work/'], ['IndiaBIX: Speed, Time and Distance', 'https://www.indiabix.com/aptitude/speed-time-and-distance/'], ['Khan Academy: Rate Problems', 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:eqns/rate-problems']]
  },
  {
    expl: 'Logical reasoning tests pattern recognition and structured thinking. Number series, coding-decoding, syllogisms and analogies appear in almost every placement aptitude test. The method is to look for a simple consistent rule and verify it against every term rather than forcing a complicated pattern.',
    concepts: [
      ['Number series strategies', 'First compute successive differences; if they are constant it is arithmetic, if the differences form an arithmetic progression it is quadratic. If differences grow fast, check ratios, squares, cubes, alternating two interleaved sequences, or operations like ×2+1, ×3−2. Always verify your rule on the last known transition.'],
      ['Common special sequences', 'Squares (1,4,9,16…), cubes (1,8,27,64…), Fibonacci (each term = sum of previous two), prime numbers, triangular numbers n(n+1)/2, and powers of 2 or 3.'],
      ['Syllogisms and Venn diagrams', 'Draw overlapping circles for "All A are B", "No A is B", "Some A are B", "Some A are not B". A conclusion follows only if it is true in EVERY valid diagram; a "possible" conclusion that fails in one diagram does not follow.'],
      ['Coding-decoding', 'Map each letter to its alphabet position (A=1…Z=26); check constant shift (Caesar), reverse alphabet (A↔Z, so position = 27 − p), alternating shifts, or position-based shifts. Write the alphabet with numbers beneath it before starting.'],
      ['Analogy and classification', 'Identify the exact relationship (part-whole, cause-effect, synonym, antonym, tool-function, worker-workplace) and apply the same relation to the second pair; for odd-one-out, find a property shared by three items.']
    ],
    example: ['Series: 2, 6, 12, 20, 30, ?\nDifferences: +4, +6, +8, +10 → next +12\nAnswer: 30 + 12 = 42  (also n(n+1): 1×2, 2×3, 3×4, …)', 'Two independent rules confirm 42: the increasing even differences and the formula n(n+1). Having a second confirmation is the hallmark of a reliable series solution.'],
    mistakes: ['Stopping after fitting a rule to only the first two or three terms — a valid rule must explain every transition.', 'Assuming "Some A are B" implies "Some A are not B" in formal syllogisms; it does not necessarily follow.'],
    sources: [['IndiaBIX: Logical Reasoning Series', 'https://www.indiabix.com/logical-reasoning/number-series/'], ['GeeksforGeeks: Reasoning Puzzles', 'https://www.geeksforgeeks.org/reasoning-puzzles/'], ['Art of Problem Solving', 'https://artofproblemsolving.com/wiki']]
  },
  {
    expl: 'Profit and Loss applies percentage logic to commerce. Cost Price (CP) is what the seller paid, Selling Price (SP) is what the buyer paid, and profit or loss is the difference measured as a percentage of CP. Discount, by contrast, is always calculated on the Marked Price.',
    concepts: [
      ['Core definitions', 'Profit = SP − CP (when SP > CP); Loss = CP − SP (when CP > SP). Profit % = (Profit / CP) × 100 and Loss % = (Loss / CP) × 100 — the denominator is always Cost Price unless stated otherwise.'],
      ['Multipliers', 'SP = CP × (1 + P%/100) for profit, CP × (1 − L%/100) for loss. Conversely CP = SP / (1 + P%/100). Working with multipliers turns multi-step problems into one line.'],
      ['Marked Price and Discount', 'Marked Price (MP) is the listed price; Discount % = (MP − SP) / MP × 100 (base is MP). If an article is marked up by m% and then discounted by d%, net effect on CP = (1 + m/100)(1 − d/100) − 1.'],
      ['Successive profit/loss', 'Two successive profits of a% and b% give net = a + b + ab/100 %. A profit of a% followed by a loss of a% always results in a net loss of a²/100 %.'],
      ['Special shortcuts', 'If two items are sold at the same SP, one at x% profit and one at x% loss, there is always an overall loss of (x/10)² %. If CP of x articles equals SP of y articles, profit % = (x − y)/y × 100.']
    ],
    example: ['Cost = 100, Sold = 120 → Profit = 20\nProfit % = 20/100 × 100 = 20%\n\nMarked 150, discount 20% → SP = 150 × 0.8 = 120', 'Profit percentage uses CP (100) as the base, giving 20%. Discount uses MP (150) as the base: 20% of 150 = 30, so SP = 120 — which happens to give the same 20% profit over CP.'],
    mistakes: ['Computing profit % over Selling Price instead of Cost Price.', 'Applying discount % to Cost Price rather than Marked Price.'],
    sources: [['IndiaBIX: Profit and Loss', 'https://www.indiabix.com/aptitude/profit-and-loss/'], ['Khan Academy: Markup and Discount', 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-discounts-and-markups'], ['Math is Fun: Percentages', 'https://www.mathsisfun.com/percentage.html']]
  },
  {
    expl: 'Simple Interest (SI) is calculated only on the original principal every year. Compound Interest (CI) is calculated on the principal plus previously accumulated interest, so it grows exponentially. The difference between them is a favourite placement question.',
    concepts: [
      ['Simple Interest', 'SI = P × R × T / 100, where P = Principal, R = annual rate %, T = time in years. Total amount A = P + SI. Interest earned each year is identical, so growth is linear.'],
      ['Compound Interest', 'Amount after n years (annual compounding): A = P (1 + R/100)^n, and CI = A − P. For k compounding periods per year: A = P (1 + R/(100k))^(nk). More frequent compounding yields more interest at the same nominal rate.'],
      ['CI − SI for 2 years', 'The difference equals P × (R/100)² — essentially interest on the first year\'s interest. For 3 years: P(R/100)² (3 + R/100). These formulas solve reverse questions in seconds.'],
      ['Effective rate', 'Two successive percentage increases of r% compound to an effective rate of 2r + r²/100 %. For example, 10% twice = 21%, not 20%.'],
      ['Time unit care', 'If time is given in months, divide by 12; if compounding is quarterly/half-yearly, adjust both rate and number of periods (half-yearly → R/2 and 2T).']
    ],
    example: ['P = 1000, R = 10%, T = 2 years\nSI = 1000 × 10 × 2 / 100 = 200  → amount 1200\nCI = 1000 × (1.1)² = 1210      → interest 210\nCI − SI = 210 − 200 = 10 = 1000 × (0.1)²', 'In year 1 both earn 100. In year 2, simple interest is again 100 on 1000, while compound interest is 10% of 1100 = 110 — the extra 10 is interest on the first year\'s interest.'],
    mistakes: ['Using T as months without converting to years in SI = PRT/100.', 'Forgetting to adjust the rate and periods for half-yearly or quarterly compounding.'],
    sources: [['IndiaBIX: Simple Interest and Compound Interest', 'https://www.indiabix.com/aptitude/simple-interest/'], ['Khan Academy: Compound Interest', 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:exponential-growth-decay'], ['Math is Fun: Compound Interest', 'https://www.mathsisfun.com/money/compound-interest.html']]
  },
  {
    expl: 'An average (arithmetic mean) summarises a group as sum divided by count. Aptitude questions rarely ask you to just divide — they ask how the average changes when values are added, removed or replaced, which you can solve with the "sum = average × count" trick without recomputing everything.',
    concepts: [
      ['Core relation', 'Average = Sum / Count, so Sum = Average × Count. Whenever a value is added or removed, update the total sum first, then divide by the new count.'],
      ['Adding or removing a value', 'If adding x raises the average of n values by d, then x = old_average + d × (n + 1). If removing x raises the average of n values by d, then x = old_average − d × (n − 1). Draw the balance: the added value must cover both the old average and the increase for every item.'],
      ['Replacing a value', 'Change in sum = (new value − removed value) = d × n, so the new value = removed value + d × n (with sign of d).'],
      ['Weighted average', 'When groups have different sizes, combine by total sums: weighted average = (n₁a₁ + n₂a₂) / (n₁ + n₂). Never take a simple average of two averages unless the group sizes are equal.'],
      ['Other means', 'For speeds over equal distances use the harmonic mean 2xy/(x+y); for growth over equal time periods use the geometric mean √(x·y). Know which mean fits the situation.']
    ],
    example: ['Average of 10, 20, 30 = 60/3 = 20\nAdd 40 → new average = (60 + 40)/4 = 25\nQuick check: x = 20 + 5 × 4 = 40 ✓', 'Adding 40 raises the average by 5 across all 4 values: the newcomer supplies the old average 20 plus 5 for each of the 4 items (20 + 20 = 40).'],
    mistakes: ['Averaging two subgroup averages directly when the groups have different sizes; always weight by group count.', 'Forgetting that the count changes when a value is added, removed or replaced.'],
    sources: [['Khan Academy: Mean, Median and Mode', 'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/mean-median-mode'], ['IndiaBIX: Averages', 'https://www.indiabix.com/aptitude/average/'], ['Math is Fun: Averages', 'https://www.mathsisfun.com/mean.html']]
  },
  {
    expl: 'Permutations count arrangements where ORDER matters; combinations count selections where order does NOT matter. Distinguishing the two is the entire battle — once you decide whether AB and BA are different, the formulas and factorials follow naturally.',
    concepts: [
      ['Factorial', 'n! = n × (n−1) × … × 2 × 1, with 0! = 1. It counts the ways to arrange n distinct objects in a row. 5! = 120, 6! = 720, 7! = 5040.'],
      ['Permutation', 'nPr = n! / (n−r)! counts ordered arrangements of r objects chosen from n distinct objects. Example: selecting a president, vice-president and treasurer from 10 people = 10P3 = 10×9×8 = 720.'],
      ['Combination', 'nCr = n! / (r!(n−r)!) counts unordered selections. Choosing 2 team members from 5 = 5C2 = 10. Note nCr = nC(n−r) — choosing r to include is the same as choosing n−r to leave out.'],
      ['The key test', 'Ask: "If I swap two selected items, is it a different outcome?" For a password or a podium finish → yes (permutation). For a committee or lottery ticket → no (combination). A helpful rule: Permutation = Combination × r!.'],
      ['Restrictions and repetitions', 'When items must be together, treat them as one block then arrange inside the block. When repetition is allowed, use n^r instead of nPr. For identical items, divide by the factorial of each repeated count (e.g. letters of "BANANA": 6!/(3!2!)).']
    ],
    example: ['5C2 = 5! / (2! × 3!) = (5 × 4) / (2 × 1) = 10\n10P3 = 10 × 9 × 8 = 720\nLetters of "BANANA": 6! / (3! × 2!) = 60', 'For 5C2 we cancel 3! and divide by 2! because swapping the two chosen items does not create a new selection. For BANANA, the three As and two Ns are indistinguishable, so we divide out their internal arrangements.'],
    mistakes: ['Using nPr for a committee/selection problem (overcounting by r!) or nCr for a password/arrangement problem (undercounting).', 'Forgetting 0! = 1 and that nC0 = nCn = 1.'],
    sources: [['Khan Academy: Permutations and Combinations', 'https://www.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations'], ['IndiaBIX: Permutation and Combination', 'https://www.indiabix.com/aptitude/permutation-and-combination/'], ['Math is Fun: Combinations and Permutations', 'https://www.mathsisfun.com/combinatorics/combinations-permutations.html']]
  },
  {
    expl: 'Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). In placement tests it is mostly counting: favourable outcomes divided by total equally likely outcomes, combined with addition, multiplication and complement rules.',
    concepts: [
      ['Basic probability', 'P(E) = favourable outcomes / total outcomes, and P(not E) = 1 − P(E). For a fair coin P(heads) = 1/2; for a fair die P(even) = 3/6 = 1/2. Probabilities always lie between 0 and 1 and sum to 1 over all outcomes.'],
      ['AND vs OR rules', 'For independent events, P(A and B) = P(A) × P(B) (two coins both heads = 1/2 × 1/2 = 1/4). For mutually exclusive events, P(A or B) = P(A) + P(B). In general P(A or B) = P(A) + P(B) − P(A and B) to avoid double-counting overlap.'],
      ['With vs without replacement', 'Drawing with replacement keeps the total constant and makes draws independent; without replacement changes both numerator and denominator on the next draw (dependent events). This distinction is the most common trap in card/ball problems.'],
      ['Conditional probability and Bayes', 'P(A | B) = P(A and B) / P(B) — restrict the sample space to cases where B occurred. Bayes\' theorem P(A|B) = P(B|A)P(A)/P(B) updates a belief with new evidence and is used in diagnostic-test questions.'],
      ['Expected value', 'E[X] = Σ (value × probability). For a fair die, expected roll = (1+2+3+4+5+6)/6 = 3.5, even though 3.5 can never be rolled in one throw.']
    ],
    example: ['Fair coin tossed twice:\nP(both heads) = 1/2 × 1/2 = 1/4\nP(at least one head) = 1 − P(both tails) = 1 − 1/4 = 3/4', 'Using the complement ("at least one" → "1 minus none") is far quicker than adding HH, HT and TH. When events are independent, multiply along the branches of a tree diagram.'],
    mistakes: ['Assuming events are independent without checking — drawing two cards without replacement is not independent.', 'Using P(A) + P(B) when A and B overlap, which double-counts the intersection.'],
    sources: [['Khan Academy: Probability Basics', 'https://www.khanacademy.org/math/statistics-probability/probability-library'], ['IndiaBIX: Probability', 'https://www.indiabix.com/aptitude/probability/'], ['Math is Fun: Probability', 'https://www.mathsisfun.com/data/probability.html']]
  },
  {
    expl: 'Coding-Decoding questions encode letters, numbers or words using a hidden rule and ask you to apply it to a new word. A=1…Z=26 mapping, alphabet position shifts, reverse alphabet and alternating patterns cover the vast majority of problems in placement tests.',
    concepts: [
      ['Letter-to-number mapping', 'Write A=1, B=2, …, M=13, N=14, …, Z=26. Useful reversible sums: A+Z=27, B+Y=27, M+N=27. This makes reverse-alphabet coding (A↔Z, B↔Y) instant: new position = 27 − old position.'],
      ['Constant shift (Caesar cipher)', 'Every letter moves by the same offset with wraparound: CAT with +2 → ECV (T+2 = V). Decode by subtracting the shift; find the shift by comparing one known pair.'],
      ['Alternating and position-based shifts', 'Shifts may alternate +1, −1 or follow the letter\'s position (+1 for the 1st letter, +2 for the 2nd, …). Compare the differences of each corresponding pair to reveal the rule.'],
      ['Letter swapping and reversal', 'Sometimes pairs of letters are swapped (AB → BA), the word is reversed, or the first and last halves are interchanged. Check for these when numerical shifts do not match.'],
      ['Number/symbol coding', 'Digits may be assigned letter codes or substituted using a given table; map each symbol carefully and watch for repeated digits and place-value tricks (some codes reverse the digit order).']
    ],
    example: ['Rule: each letter moves +3 (wraparound)\nCAT → FDW  (C+3=F, A+3=D, T+3=W)\nReverse alphabet: A↔Z\nCAT → XZG  (3? A→Z, T→G: 27−3=24=X, 27−1=26=Z, 27−20=7=G)', 'For the reverse alphabet, subtract each letter\'s position from 27. Always write the mapping table at the start of the section — it prevents arithmetic slips under time pressure.'],
    mistakes: ['Forgetting wraparound past Z (Z + 3 = C, not "]" or AC).', 'Assuming the same shift applies to every letter without checking all letters of the example word.'],
    sources: [['IndiaBIX: Coding and Decoding', 'https://www.indiabix.com/logical-reasoning/coding-decoding/'], ['GeeksforGeeks: Coding-Decoding Reasoning', 'https://www.geeksforgeeks.org/coding-decoding-reasoning/'], ['Khan Academy: Cryptography (Caesar cipher)', 'https://www.khanacademy.org/computing/computer-science/cryptography/ciphers/a/caesar-cipher']]
  },
  {
    expl: 'Blood Relations and Direction Sense turn everyday descriptions into diagrams. Both are solved by drawing rather than imagining: a family tree with gender and generation markers, or a compass grid with steps and turns. Drawing removes ambiguity and makes multi-step questions fast.',
    concepts: [
      ['Blood relation symbols', 'Use + for male, − for female, a horizontal line (=) for couples and a vertical line for parent→child. Break long statements into pairs ("A is B\'s sister" → A(−) sibling of B) and merge them into one tree.'],
      ['Common relations', 'Father\'s/mother\'s brother = uncle; father\'s/mother\'s sister = aunt; parent\'s parent = grandparent; sibling of parent = uncle/aunt; child of sibling = nephew/niece; father\'s father = paternal grandfather. Be careful with "maternal" (mother\'s side) vs "paternal" (father\'s side).'],
      ['Direction grid', 'Fix North up, East right, South down, West left. Right turn = 90° clockwise, left = 90° anticlockwise, about-turn = 180°. Track position after every leg with coordinates (x, y).'],
      ['Distance and displacement', 'After moving east/west and north/south, net east-west = |ΣE − ΣW| and net north-south = |ΣN − ΣS|. Straight-line distance = √(dx² + dy²) (use Pythagorean triples like 3-4-5 and 5-12-13 for speed).'],
      ['Facing and shadows', 'If a person faces North at sunrise, the shadow falls to the West (sun in the East); at sunset the shadow falls East. Use this to deduce unknown directions in some questions.']
    ],
    example: ['A walks 3 km North, turns right and walks 4 km East.\ndx = 4, dy = 3 → distance = √(4² + 3²) = 5 km\nDirection from start = North-East', 'Turning right from North faces East. The net displacement forms a 3-4-5 right triangle, so no calculator is needed — recognising common Pythagorean triples is a major time-saver.'],
    mistakes: ['Confusing "turn right" with "turn right relative to North" — turns are always relative to the direction currently faced.', 'Mixing paternal and maternal sides or assuming "sister" implies a specific gender for the referenced person.'],
    sources: [['IndiaBIX: Blood Relations', 'https://www.indiabix.com/logical-reasoning/blood-relations/'], ['IndiaBIX: Directions', 'https://www.indiabix.com/logical-reasoning/directions/'], ['GeeksforGeeks: Direction Sense Reasoning', 'https://www.geeksforgeeks.org/direction-sense-reasoning/']]
  }
]
});
