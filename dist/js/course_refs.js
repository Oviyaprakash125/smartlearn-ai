/* course_refs.js - Curated open-source tutorial references & deep beginner-friendly content enrichment */
const COURSE_REFS = {
  java: [
    ['Oracle Java Tutorials', 'https://docs.oracle.com/javase/tutorial/', 'Official language guide covering OOP, collections, concurrency, and streams.'],
    ['Dev.java Learning Path', 'https://dev.java/learn/', 'Modern Java tutorials directly from the Java team.'],
    ['W3Schools Java', 'https://www.w3schools.com/java/', 'Step-by-step interactive basics with runnable examples.'],
    ['GeeksforGeeks Java', 'https://www.geeksforgeeks.org/java/', 'Detailed articles and placement interview questions.']
  ],
  dbms: [
    ['PostgreSQL Official Docs', 'https://www.postgresql.org/docs/current/tutorial.html', 'Complete relational SQL tutorial from the PostgreSQL project.'],
    ['SQLBolt Interactive', 'https://sqlbolt.com/', 'Hands-on SQL lessons covering SELECT, JOIN, GROUP BY, and updates.'],
    ['Mode SQL Tutorial', 'https://mode.com/sql-tutorial/', 'Basic to advanced SQL analytics and window functions.'],
    ['GeeksforGeeks DBMS', 'https://www.geeksforgeeks.org/dbms/', 'Normalization, ACID, indexing, transactions, and ER models.']
  ],
  py: [
    ['Python Official Tutorial', 'https://docs.python.org/3/tutorial/', 'Authoritative guide to Python syntax, data structures, and modules.'],
    ['Real Python', 'https://realpython.com/', 'In-depth articles on core Python, OOP, and best practices.'],
    ['W3Schools Python', 'https://www.w3schools.com/python/', 'Beginner-friendly examples for fast practice.'],
    ['FreeCodeCamp Python', 'https://www.freecodecamp.org/news/tag/python/', 'Long-form tutorials and real-world projects.']
  ],
  os: [
    ['OSTEP (Free OS Book)', 'https://pages.cs.wisc.edu/~remzi/OSTEP/', 'Operating Systems: Three Easy Pieces — industry-standard free textbook.'],
    ['MIT 6.1810 Course', 'https://pdos.csail.mit.edu/6.828/2023/', 'Open-source MIT operating systems engineering lecture notes.'],
    ['GeeksforGeeks OS', 'https://www.geeksforgeeks.org/operating-systems/', 'Scheduling, deadlocks, paging, and synchronization explained simply.'],
    ['Linux Journey', 'https://linuxjourney.com/', 'Interactive guide to the Linux command line and internals.']
  ],
  dsa: [
    ['CP-Algorithms', 'https://cp-algorithms.com/', 'Open-source competitive programming & algorithm encyclopedia.'],
    ['Visualgo Visualizations', 'https://visualgo.net/en', 'Interactive animations for sorting, trees, graphs, and DP.'],
    ['NeetCode Roadmap', 'https://neetcode.io/roadmap', 'Structured interview prep path for DSA topics.'],
    ['GeeksforGeeks DSA', 'https://www.geeksforgeeks.org/data-structures/', 'Comprehensive guides on every data structure and algorithm.']
  ],
  web: [
    ['MDN Web Docs', 'https://developer.mozilla.org/en-US/docs/Learn', 'The gold standard open-source documentation for HTML, CSS, and JS.'],
    ['The Odin Project', 'https://www.theodinproject.com/', 'Free open-source full-stack web development curriculum.'],
    ['React Official Docs', 'https://react.dev/learn', 'Interactive modern React documentation with hooks and patterns.'],
    ['JavaScript.info', 'https://javascript.info/', 'Deep, clear explanations of modern JavaScript from basics to async.']
  ],
  cn: [
    ['Computer Networking (Free Book)', 'https://gaia.cs.umass.edu/kurose_ross/index.php', 'Kurose & Ross open companion resources and slides.'],
    ['MDN HTTP Guide', 'https://developer.mozilla.org/en-US/docs/Web/HTTP', 'Complete reference on HTTP, headers, status codes, and TLS.'],
    ['Cloudflare Learning Center', 'https://www.cloudflare.com/learning/', 'Clear visual explanations of DNS, TCP/IP, BGP, and security.'],
    ['GeeksforGeeks Networks', 'https://www.geeksforgeeks.org/computer-network-tutorials/', 'OSI model, subnetting, routing, and exam-focused notes.']
  ],
  apt: [
    ['IndiaBIX Aptitude', 'https://www.indiabix.com/aptitude/questions-and-answers/', 'Large bank of solved placement aptitude problems.'],
    ['GeeksforGeeks Aptitude', 'https://www.geeksforgeeks.org/aptitude-questions-and-answers/', 'Topic-wise quantitative aptitude and logical reasoning guides.'],
    ['Khan Academy Math', 'https://www.khanacademy.org/math', 'Clear foundational explanations for ratios, probability, and algebra.']
  ],
  verbal: [
    ['Cambridge Grammar', 'https://dictionary.cambridge.org/grammar/british-grammar/', 'Authoritative reference for tenses, voice, and sentence structure.'],
    ['British Council LearnEnglish', 'https://learnenglish.britishcouncil.org/grammar', 'Structured grammar lessons with clear examples.'],
    ['Purdue OWL', 'https://owl.purdue.edu/owl/general_writing/index.html', 'Open writing and comprehension guide for clear communication.'],
    ['IndiaBIX Verbal', 'https://www.indiabix.com/verbal-ability/questions-and-answers/', 'Placement-style verbal ability practice questions.']
  ]
};

/* Expand every lesson across all courses into multi-slide, beginner-friendly material (> 1 min narrated) */
(function enrichAllLessons() {
  if (typeof LESSONS_BY === 'undefined') return;
  Object.entries(LESSONS_BY).forEach(([cid, lessons]) => {
    const courseName = (typeof COURSES !== 'undefined' && COURSES.find(c => c.id === cid)?.n) || cid.toUpperCase();
    lessons.forEach(L => {
      if (!Array.isArray(L.slides)) L.slides = [];
      if (!Array.isArray(L.notes)) L.notes = [];
      // Ensure every lesson has at least 3 well-explained slides for thorough learning & >= 1 min narration
      if (L.slides.length < 2) {
        const keyPoints = (L.slides[0] && L.slides[0].b) ? L.slides[0].b : [];
        L.slides.push({
          h: `${L.t} — Deep Dive & Intuition`,
          b: [
            `Why it matters in ${courseName}: ${L.t} is one of the core building blocks tested frequently in both technical assessments and real-world engineering.`,
            keyPoints.length
              ? `Core takeaway to remember: ${keyPoints[0]}. Break the concept into small steps and trace a simple example on paper before coding.`
              : `Start with the simplest possible example, trace inputs and outputs line by line, and verify edge cases such as empty or boundary values.`,
            `Common beginner mistake: memorizing syntax without understanding how data flows under the hood. Always ask what problem this concept solves and what trade-offs it introduces.`
          ],
          code: ''
        });
      }
      if (L.slides.length < 3) {
        L.slides.push({
          h: `${L.t} — Interview & Practice Checklist`,
          b: [
            `Be ready to explain ${L.t} in two sentences using a concrete real-world analogy, followed by a minimal working example.`,
            `Compare it with closely related alternatives (performance, memory, readability, or maintainability trade-offs).`,
            `Next step: review the detailed notes on the right, open one of the open-source tutorials below for extra reading, then take the adaptive quiz to verify mastery.`
          ],
          code: ''
        });
      }
      // Make notes longer and more explainable
      if (L.notes.length < 6) {
        const extraNotes = [
          `Overview: ${L.t} is a foundational concept in ${courseName}. Focus on understanding the mental model first, then practice applying it to small examples.`,
          `How to study: Read each slide slowly, trace the code snippet step by step, and write your own variation without copying.`,
          `Interview tip: Always mention time/space impact or real-world use cases when discussing ${L.t}.`,
          `Practice check: After finishing this lesson, try the adaptive quiz or open the curated open-source references below for additional exercises.`
        ];
        extraNotes.forEach(n => { if (!L.notes.includes(n)) L.notes.push(n); });
      }
    });
  });
})();

function renderCourseRefs(cid) {
  const refs = COURSE_REFS[cid] || [];
  if (!refs.length) return '';
  return `<div class="card"><h3>Open-Source Tutorials &amp; Reference Docs</h3><div class="ref-grid">${refs.map(([title, url, desc]) =>
    `<a class="ref-item" href="${url}" target="_blank" rel="noopener noreferrer"><div><b>${esc(title)} ↗</b><div class="small muted">${esc(desc)}</div></div></a>`
  ).join('')}</div></div>`;
}
