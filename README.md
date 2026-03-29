# 📌 Kanban Task Management App

## 📝 Overview

This project is a simple **Kanban Task Board** that allows users to create and manage tasks.
Tasks are saved using **localStorage**, which means they stay available even after refreshing the page.

This project helped me understand how to:

* Work with the DOM
* Use JavaScript to update the UI
* Store and retrieve data using localStorage

---

## 🚀 Features

### ➕ Add New Task

* Users can click the **“+ Add New Task”** button
* A modal opens where users can enter:

  * Task title
  * Task description
  * Task status (To Do, Doing, Done)

### 💾 Persistent Storage

* Tasks are saved in **localStorage**
* Tasks remain visible even after refreshing the page

### 📊 Task Columns

Tasks are automatically placed into the correct column:

* 🟢 To Do
* 🟣 Doing
* 🔵 Done

### ⚡ Instant Updates

* New tasks appear immediately after submission
* No page refresh is needed

---

## 🛠️ Technologies Used

* HTML
* CSS
* JavaScript (ES6)
* localStorage API

---

## 📂 Project Structure

* `index.html` → Structure of the app
* `styles.css` → Styling and responsiveness
* `main.js` → Logic for tasks, storage, and UI updates

---

## 🧠 How It Works (Beginner Explanation)

### 1. Adding a Task

When the user submits the form:

* JavaScript collects the input values
* A task object is created
* The task is saved in localStorage

### 2. Saving Data

Tasks are stored like this:

```javascript
[
  {
    id: 12345,
    title: "Study JavaScript",
    description: "Practice DOM manipulation",
    status: "todo"
  }
]
```

### 3. Loading Tasks

* When the page loads, tasks are retrieved from localStorage
* They are displayed in the correct columns

---

## 📱 Responsiveness

* The layout works on desktop, tablet, and mobile devices
* The **Add Task button** adjusts on smaller screens

---

## 📌 Key Learnings

* How to use **localStorage**
* How to manipulate the DOM dynamically
* How to handle form submissions in JavaScript
* How to organize code into reusable functions

---

## 🏁 Conclusion

This project demonstrates a simple but functional task management system.
It shows how JavaScript can be used to create interactive and persistent web applications.

---


