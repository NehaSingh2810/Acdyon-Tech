const express = require("express");

const router = express.Router();


// =====================================================
// TECHNICAL INTERVIEW QUESTIONS
// correctAnswer is 1-based:
// 1 = first option
// 2 = second option
// 3 = third option
// =====================================================

const questions = [

  // ===================================================
  // 1. OPERATING SYSTEMS
  // ===================================================

  {
    id: 1,
    category: "Operating Systems",
    type: "Technical Interview",

    question:
      "What is the difference between a process and a thread?",

    options: [
      "A process is a program, while a thread is a variable.",

      "A process is an independent program in execution, while threads are smaller execution units within a process.",

      "A process is always faster than a thread."
    ],

    correctAnswer: 2,

    explanation:
      "A process is an independent program in execution with its own resources. A thread is a smaller unit of execution within a process and shares resources with other threads in that process."
  },


  // ===================================================
  // 2. DBMS - PRIMARY KEY
  // ===================================================

  {
    id: 2,
    category: "DBMS",
    type: "Technical Interview",

    question:
      "What is a primary key?",

    options: [
      "A key that can contain duplicate values.",

      "A key used only for sorting records.",

      "A key that uniquely identifies each record in a table."
    ],

    // IMPORTANT:
    // The third option is the correct answer.
    correctAnswer: 3,

    explanation:
      "A primary key uniquely identifies each record in a database table. It cannot contain duplicate values and cannot normally be NULL."
  },


  // ===================================================
  // 3. OOP - ENCAPSULATION
  // ===================================================

  {
    id: 3,
    category: "OOP",
    type: "Technical Interview",

    question:
      "What is encapsulation in OOP?",

    options: [
      "Combining data and methods into a single unit and controlling access to them.",

      "Converting one data type into another.",

      "Creating multiple objects from one class."
    ],

    correctAnswer: 1,

    explanation:
      "Encapsulation is the concept of bundling data and the methods that operate on that data into a single unit, usually a class, while controlling access to the internal data."
  },


  // ===================================================
  // 4. DSA - BINARY SEARCH
  // ===================================================

  {
    id: 4,
    category: "DSA",
    type: "Technical Interview",

    question:
      "What is the time complexity of binary search?",

    options: [
      "O(n)",

      "O(log n)",

      "O(n²)"
    ],

    correctAnswer: 2,

    explanation:
      "Binary search repeatedly divides the search space into half. Therefore, its time complexity is O(log n)."
  },


  // ===================================================
  // 5. OPERATING SYSTEMS - DEADLOCK
  // ===================================================

  {
    id: 5,
    category: "Operating Systems",
    type: "Technical Interview",

    question:
      "What is a deadlock?",

    options: [
      "When two or more processes wait indefinitely for resources held by each other.",

      "When the CPU executes instructions quickly.",

      "When a process finishes execution."
    ],

    correctAnswer: 1,

    explanation:
      "A deadlock occurs when processes wait indefinitely for resources held by each other, so none of them can continue execution."
  },


  // ===================================================
  // 6. DBMS - NORMALIZATION
  // ===================================================

  {
    id: 6,
    category: "DBMS",
    type: "Technical Interview",

    question:
      "What is normalization in DBMS?",

    options: [
      "A process of organizing data to reduce redundancy and improve data integrity.",

      "A process of deleting all database records.",

      "A process of increasing duplicate data."
    ],

    correctAnswer: 1,

    explanation:
      "Normalization organizes data into related tables to reduce redundancy and prevent insertion, update, and deletion anomalies."
  },


  // ===================================================
  // 7. JAVASCRIPT - CONST
  // ===================================================

  {
    id: 7,
    category: "JavaScript",
    type: "Technical Interview",

    question:
      "Which keyword is used to declare a constant in JavaScript?",

    options: [
      "var",

      "const",

      "let"
    ],

    correctAnswer: 2,

    explanation:
      "The const keyword declares a variable that cannot be reassigned after initialization."
  },


  // ===================================================
  // 8. DSA - STACK
  // ===================================================

  {
    id: 8,
    category: "DSA",
    type: "Technical Interview",

    question:
      "Which data structure follows the LIFO principle?",

    options: [
      "Queue",

      "Stack",

      "Linked List"
    ],

    correctAnswer: 2,

    explanation:
      "A stack follows LIFO, meaning Last In, First Out. The last element inserted is the first element removed."
  },


  // ===================================================
  // 9. OOP - INHERITANCE
  // ===================================================

  {
    id: 9,
    category: "OOP",
    type: "Technical Interview",

    question:
      "What is inheritance in OOP?",

    options: [
      "The ability of a class to acquire properties and methods from another class.",

      "The process of hiding all class members.",

      "The process of creating a new database."
    ],

    correctAnswer: 1,

    explanation:
      "Inheritance allows a child or derived class to reuse and extend the properties and methods of a parent or base class."
  },


  // ===================================================
  // 10. DBMS - FOREIGN KEY
  // ===================================================

  {
    id: 10,
    category: "DBMS",
    type: "Technical Interview",

    question:
      "What is a foreign key?",

    options: [
      "A key that uniquely identifies every record in a table.",

      "A key used only for sorting records.",

      "A field that creates a relationship between two tables by referencing a key in another table."
    ],

    correctAnswer: 3,

    explanation:
      "A foreign key is a field or set of fields in one table that references a key, usually the primary key, in another table. It helps establish a relationship between tables."
  }

];


// =====================================================
// GET ALL QUESTIONS
// GET /api/questions
// =====================================================

router.get("/", (req, res) => {

  res.status(200).json({
    success: true,
    total: questions.length,
    questions
  });

});


module.exports = router;