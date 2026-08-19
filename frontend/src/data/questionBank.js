export const technicalQuestions = [
  {
    id: "os-process-thread",
    category: "Operating Systems",
    type: "Technical",
    question: "What is the difference between a process and a thread?",
    options: [
      "A process is a program, while a thread is a variable.",
      "A process is an independent program in execution, while threads are smaller execution units within a process.",
      "A process is always faster than a thread.",
    ],
    correctAnswer: 2,
    explanation: "A process owns its resources, while threads are smaller execution units that share resources within a process.",
  },
  {
    id: "dbms-primary-key",
    category: "DBMS",
    type: "Technical",
    question: "What is a primary key?",
    options: [
      "A key that can contain duplicate values.",
      "A key used only for sorting records.",
      "A key that uniquely identifies each record in a table.",
    ],
    correctAnswer: 3,
    explanation: "A primary key uniquely identifies each record and cannot contain duplicate values.",
  },
  {
    id: "oop-encapsulation",
    category: "OOP",
    type: "Technical",
    question: "What is encapsulation in OOP?",
    options: [
      "Combining data and methods into a single unit and controlling access to them.",
      "Converting one data type into another.",
      "Creating multiple objects from one class.",
    ],
    correctAnswer: 1,
    explanation: "Encapsulation bundles data and the methods that operate on it while controlling access to internal state.",
  },
  {
    id: "dsa-binary-search",
    category: "DSA",
    type: "Technical",
    question: "What is the time complexity of binary search on a sorted array?",
    options: ["O(n)", "O(log n)", "O(n²)"],
    correctAnswer: 2,
    explanation: "Binary search halves the remaining search space on each comparison, giving O(log n) time.",
  },
  {
    id: "js-const",
    category: "JavaScript",
    type: "Technical",
    question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "const", "let"],
    correctAnswer: 2,
    explanation: "const prevents reassignment of the binding after it has been initialized.",
  },
  {
    id: "os-deadlock",
    category: "Operating Systems",
    type: "Technical",
    question: "What is a deadlock?",
    options: [
      "Two or more processes wait indefinitely for resources held by one another.",
      "The CPU executes instructions quickly.",
      "A process finishes execution.",
    ],
    correctAnswer: 1,
    explanation: "A deadlock occurs when processes are permanently waiting for resources held by each other.",
  },
  {
    id: "dbms-normalization",
    category: "DBMS",
    type: "Technical",
    question: "What is normalization in DBMS?",
    options: [
      "Organizing data to reduce redundancy and improve integrity.",
      "Deleting all database records.",
      "Increasing duplicate data.",
    ],
    correctAnswer: 1,
    explanation: "Normalization separates related data to reduce duplication and prevent update anomalies.",
  },
];

export const behavioralQuestions = [
  {
    id: "tell-me-about-yourself",
    category: "Communication",
    type: "Behavioral",
    question: "Tell me about yourself and your journey so far.",
    prompts: ["Keep it to 60-90 seconds.", "Connect your experience to the role."],
  },
  {
    id: "difficult-problem",
    category: "Communication",
    type: "Behavioral",
    question: "Tell me about a difficult problem you solved.",
    prompts: ["Use the STAR structure: situation, task, action, result.", "Explain your specific contribution."],
  },
  {
    id: "weakness",
    category: "Communication",
    type: "Behavioral",
    question: "What is one weakness you are actively improving?",
    prompts: ["Choose a genuine professional skill.", "Describe the system you use to improve it."],
  },
  {
    id: "why-hire",
    category: "Communication",
    type: "Behavioral",
    question: "Why should we hire you for this role?",
    prompts: ["Name two relevant strengths.", "Support them with a concrete example."],
  },
];

export function getStoredResults() {
  try {
    return JSON.parse(localStorage.getItem("prepPilotResults") || "[]");
  } catch {
    return [];
  }
}

export function saveResult(result) {
  const results = [
    { ...result, id: `${Date.now()}-${Math.random()}`, date: new Date().toISOString() },
    ...getStoredResults(),
  ].slice(0, 50);
  localStorage.setItem("prepPilotResults", JSON.stringify(results));
  window.dispatchEvent(new Event("prepPilotResultsUpdated"));
  const token = localStorage.getItem("prepPilotToken");
  if (token) {
    fetch("https://acdyon-tech-d3vy.onrender.com/api/results", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(result),
    }).catch(() => {
      // Local history remains available when the API is offline.
    });
  }
  return results[0];
}

export function getSubjectScores() {
  const results = getStoredResults().filter((result) => result.type === "Technical");
  const scores = Object.fromEntries(["DSA", "DBMS", "OOP", "Operating Systems", "JavaScript"].map((name) => [name, []]));
  results.forEach((result) => {
    Object.entries(result.subjectScores || {}).forEach(([subject, score]) => {
      if (scores[subject]) scores[subject].push(score);
    });
  });
  return Object.fromEntries(Object.entries(scores).map(([subject, values]) => [
    subject,
    values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0,
  ]));
}
