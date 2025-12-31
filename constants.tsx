
import React from 'react';
import { Language, Level } from './types';

export const LANGUAGES: { id: Language; name: string; icon: string; color: string }[] = [
  { id: 'python', name: 'Python', icon: '🐍', color: 'bg-blue-500' },
  { id: 'javascript', name: 'JavaScript', icon: 'JS', color: 'bg-yellow-400' },
  { id: 'html', name: 'HTML', icon: '🌐', color: 'bg-orange-500' },
  { id: 'css', name: 'CSS', icon: '🎨', color: 'bg-blue-400' },
  { id: 'java', name: 'Java', icon: '☕', color: 'bg-red-500' },
  { id: 'cpp', name: 'C++', icon: 'C+', color: 'bg-indigo-500' },
  { id: 'c', name: 'C', icon: 'C', color: 'bg-gray-500' },
  { id: 'php', name: 'PHP', icon: '🐘', color: 'bg-purple-500' },
  { id: 'sql', name: 'SQL', icon: '📊', color: 'bg-emerald-500' },
  { id: 'r', name: 'R', icon: 'R', color: 'bg-blue-600' },
];

export const LEVELS: Record<Language, Level[]> = {
  python: [
    {
      id: 1,
      title: "The Python Hello",
      description: "Basics (Hello World)",
      theory: "Python is famous for its simple syntax. To print text, we use the `print()` function. Think of it as Python's megaphone!",
      startingCode: "print(\"Hello World\")",
      targetOutput: "Hi",
      instruction: "Change the output message from 'Hello World' to exactly 'Hi'.",
    },
    {
      id: 2,
      title: "Variable Power",
      description: "Variables & Comments",
      theory: "Variables are like boxes that store data. In Python, we create them like this: `name = 'Bravocoder'`. Comments start with `#` and are ignored by the computer.",
      startingCode: "# Set your name below\nname = \"Alex\"\nprint(name)",
      targetOutput: "Bravocoder",
      instruction: "Change the value of the variable `name` to 'Bravocoder' to see it printed!",
    },
    {
      id: 3,
      title: "The Logic Gate",
      description: "Conditions",
      theory: "If-statements allow our program to make decisions. It's like a fork in the road! `if energy > 0: print('Go!')`",
      startingCode: "score = 50\nif score > 80:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
      targetOutput: "Pass",
      instruction: "Modify the `score` variable so that the output becomes 'Pass'.",
    },
    {
      id: 4,
      title: "Data Master",
      description: "Lists",
      theory: "Lists help us store many things in one place. `items = ['Sword', 'Shield']`. We can access items by their index (starting at 0).",
      startingCode: "items = [\"Bronze\", \"Silver\"]\nprint(items[1])",
      targetOutput: "Gold",
      instruction: "Add 'Gold' to the list and change the print index to show it!",
    },
  ],
  javascript: [
    {
      id: 1,
      title: "JS Hello",
      description: "Logging",
      theory: "In JavaScript, we use `console.log()` to talk to the browser console. It's the most common tool for debugging!",
      startingCode: "console.log(\"Hello World\")",
      targetOutput: "Hi",
      instruction: "Change the console message to 'Hi'.",
    },
  ],
  c: [], cpp: [], java: [], html: [], css: [], php: [], sql: [], r: []
};

// Default empty levels for languages not fully implemented in demo
LANGUAGES.forEach(lang => {
  if (!LEVELS[lang.id] || LEVELS[lang.id].length === 0) {
    LEVELS[lang.id] = [
      {
        id: 1,
        title: `${lang.name} Intro`,
        description: "The Basics",
        theory: `Welcome to ${lang.name}! Let's start with the standard output.`,
        startingCode: "Output(\"Hello\")",
        targetOutput: "Hi",
        instruction: "Change 'Hello' to 'Hi' to pass Level 1.",
      }
    ];
  }
});

export const MOCK_LEADERBOARD = [
  { name: "CodeNinja", xp: 4500, avatar: "🥷" },
  { name: "BinaryWizard", xp: 4200, avatar: "🧙" },
  { name: "PythonPrincess", xp: 3800, avatar: "👸" },
  { name: "JavaJoe", xp: 3100, avatar: "👨‍💻" },
  { name: "LogicLlama", xp: 2900, avatar: "🦙" },
];

export const MOTIVATIONAL_QUOTES = [
  "The only way to learn a new programming language is by writing programs in it. — Dennis Ritchie",
  "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. — Martin Fowler",
  "First, solve the problem. Then, write the code. — John Johnson",
  "Code is like humor. When you have to explain it, it’s bad. — Cory House",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "Your only limit is your soul. — Ratatouille",
  "Programming isn't about what you know; it's about what you can figure out. — Chris Pine",
  "Keep coding, you're becoming a legend! ✨",
  "Complexity is your enemy. Any fool can make something complicated. It is hard to keep things simple. — Bill Gates"
];
