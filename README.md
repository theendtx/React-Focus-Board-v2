# 🚀 Focus Board V2

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge\&logo=typescript\&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge\&logo=git\&logoColor=white)

A simple **task management board** built with **React + TypeScript**.

This project was created as a practice project to improve frontend architecture, state management, and TypeScript usage.

---

# ✨ Features

* ➕ Add new tasks
* ❌ Delete tasks
* ✔ Mark tasks as completed
* 🔎 Search tasks
* 📂 Filter tasks (All / Active / Completed)
* 🌙 Dark mode toggle
* ⌨ Keyboard interaction (press **Enter** to add task)
* 💾 Data persistence with **localStorage**

---

# 🧱 Architecture

The project uses a **component-based architecture**.

```
App
 └ Board
     └ List
         └ Card
```

State flows **top → down** through props.

Logic is separated using custom hooks:

* `useBoards` — manages board state and CRUD logic
* `useFilter` — manages filtering logic

---

# ⚡ Performance Optimizations

To improve rendering performance:

* `React.memo` is used to prevent unnecessary component re-renders
* `useMemo` is used for derived state calculations

---

# 💾 Persistence Layer

Tasks are stored in **localStorage**, so they remain after page refresh.

Safe parsing techniques were used:

* `unknown` handling
* `type guards`
* `try/catch` error protection

---

# 🧠 What I Practiced

This project helped me practice:

* React component architecture
* State management
* Immutable state updates
* Derived state patterns
* Custom hooks
* TypeScript type safety
* Basic performance optimization
* Git workflow

---

# 🛠 Tech Stack

* React
* TypeScript
* Vite
* Git
* CSS

---

# 📌 Project Goal

The goal of this project was to strengthen my understanding of:

* React architecture
* Type-safe development with TypeScript
* Real-world frontend patterns

---

# 👨‍💻 Author

Frontend practice project.
