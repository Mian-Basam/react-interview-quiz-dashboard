# React Interview Quiz Dashboard – Practice React & JavaScript Interview Questions

> An interactive **interview preparation dashboard built with React 19 and Vite**. Practice **multiple-choice React and JavaScript interview questions**, filter by **category and difficulty**, race a **countdown timer**, track your progress and see your **final score**. It is built around a clean set of **custom React hooks**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Custom Hooks](https://img.shields.io/badge/Pattern-Custom%20Hooks-orange)
![Quiz](https://img.shields.io/badge/App-Quiz%20Dashboard-green)

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Custom Hooks](#custom-hooks)
- [Flow Diagram](#flow-diagram)
- [Adding Your Own Questions](#adding-your-own-questions)
- [Roadmap](#roadmap)
- [Author](#author)

---

## Overview

This project is a **frontend interview practice tool** and a reference for **splitting React logic into reusable custom hooks**. Fetching, timing, navigation, answers and auto-save each live in their own hook. Components stay small and presentational.

## Screenshots

<table>
  <tr>
    <td width="50%" align="center"><img src="screenshots/quiz.png" alt="React interview quiz dashboard with filters, timer and multiple-choice question" width="100%"><br><sub>Quiz screen: filters, timer, progress and options</sub></td>
    <td width="50%" align="center"><img src="screenshots/result.png" alt="React quiz result screen showing final score" width="100%"><br><sub>Result screen with final score</sub></td>
  </tr>
</table>

## Features

| Feature | Description |
| --- | --- |
| ❓ **Question bank** | Built-in multiple-choice questions on **React** and **JavaScript** |
| 🎚️ **Filters** | Filter by category (`React`, `JavaScript`) and difficulty (`Easy`, `Medium`, `Hard`) |
| ⏱️ **Countdown timer** | A 60-second timer that starts automatically |
| ⏭️ **Navigation** | Prev and Next buttons that stay within bounds |
| 📈 **Progress panel** | Shows "Question X / Y" and how many questions you've answered |
| ✅ **Scoring** | Click **Submit** to see your score out of the total |
| 🔄 **Restart** | Restart the quiz from the result screen |
| ⏳ **Simulated API** | `useFetch` mimics network latency (500 ms) with a loading state |

## Tech Stack

- **React 19**: function components and custom hooks
- **Vite 8**: dev server and bundler
- **Plain CSS**: dashboard layout, cards, option styles
- **ESLint 9**

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org) **20.19+**
- npm

### One-command launcher

```bash
git clone https://github.com/Mian-Basam/react-interview-quiz-dashboard.git
cd react-interview-quiz-dashboard
chmod +x run.sh
./run.sh
```

Open **http://localhost:5173**.

| Command | What it does |
| --- | --- |
| `./run.sh` | Install dependencies if needed and start the dev server |
| `./run.sh build` | Production build in `dist/` |
| `./run.sh preview` | Build and preview the production bundle |
| `./run.sh lint` | Run ESLint |

### npm scripts

```bash
npm install
npm run dev
```

## Project Structure

```
react-interview-quiz-dashboard/
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── run.sh                          # One-command launcher
├── commands.txt                    # Shell commands used to scaffold the folders
├── public/
└── src/
    ├── main.jsx                    # React entry point
    ├── App.jsx                     # Wires hooks together: filtering, scoring, result screen
    ├── App.css / index.css         # Styles
    ├── services/
    │   └── questionsApi.js         # Question bank (id, title, options, correct, category, difficulty)
    ├── hooks/
    │   ├── useFetch.js             # Loads questions with a simulated 500 ms delay
    │   ├── useInterviewSession.js  # Current index, next/prev, resets when the filter changes
    │   ├── useAnswers.js           # Map of questionId -> selected option index
    │   ├── useTimer.js             # Countdown with setInterval and cleanup
    │   └── useAutoSave.js          # Debounced callback helper (reusable)
    └── components/
        ├── Sidebar.jsx             # Category and difficulty filters
        ├── QuestionCard.jsx        # Question title, description, tags
        ├── AnswerEditor.jsx        # Radio options with selected state
        ├── Timer.jsx               # Timer display
        └── ProgressPanel.jsx       # Question X / Y, answered count
```

## Custom Hooks

| Hook | Returns | Purpose |
| --- | --- | --- |
| `useFetch()` | `{ data, loading }` | Loads the question bank asynchronously |
| `useInterviewSession(questions)` | `{ currentQuestion, index, next, prev, total }` | Navigation; resets to the first question when the filtered list changes size |
| `useAnswers()` | `{ answers, saveAnswer, getAnswer }` | Stores the selected option for each question |
| `useTimer(initial)` | `{ time }` | Counts down to 0 and clears its interval on unmount |
| `useAutoSave(cb, delay)` | `trigger(value)` | Generic debounce, ready for saving free-text answers |

## Flow Diagram

```mermaid
flowchart TD
    A([App mounts]) --> B[useFetch: loading = true]
    B -->|500 ms| C[getQuestions from questionsApi]
    C --> D[Apply Sidebar filter: category / difficulty]
    D --> E{Any questions match?}
    E -- No --> X[Show 'No questions found']
    E -- Yes --> F[useInterviewSession: current question]

    F --> G[Render ProgressPanel + Timer + QuestionCard + AnswerEditor]
    G --> H{User action}
    H -- Select option --> I[useAnswers.saveAnswer]
    I --> G
    H -- Prev / Next --> J[session.prev / session.next]
    J --> G
    H -- Change filter --> D
    H -- Submit --> K[Calculate score: answers that match correct]
    K --> L[Result screen: score / total]
    L -- Restart --> A

    T[useTimer: setInterval 1s] -.-> G
```

### Data Model

```mermaid
classDiagram
    class Question {
        +number id
        +string title
        +string description
        +string[] options
        +number correct
        +string category
        +string difficulty
    }
    class Answers {
        +object answers
        +saveAnswer(id, index)
        +getAnswer(id)
    }
    Answers --> Question : keyed by id
```

## Adding Your Own Questions

Add objects to the array in `src/services/questionsApi.js`:

```js
{
  id: 99,
  title: "What does useMemo do?",
  options: ["Memoizes a value", "Creates a ref", "Fetches data", "Handles routing"],
  correct: 0,            // index of the correct option
  category: "React",     // must match a Sidebar option
  difficulty: "Medium"   // Easy | Medium | Hard
}
```

## Roadmap

- [ ] Auto-submit when the timer reaches 0
- [ ] Explain the correct answer after submitting
- [ ] Load questions from a real REST API (Express + MongoDB)
- [ ] Save past scores to localStorage

## Author

**Mian Basam**: [GitHub @Mian-Basam](https://github.com/Mian-Basam)

⭐ Star the repo if it helps your interview prep!

---

**Keywords:** react interview questions, javascript interview quiz, frontend interview preparation, react quiz app, custom hooks react, react timer hook, react mcq app, vite react project, react dashboard, coding interview practice
