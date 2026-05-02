# 🚀 Task Manager Full-Stack App

A simple full-stack web application to manage tasks, built using React and Node.js. This project demonstrates RESTful API integration, frontend-backend communication, and basic task prioritization logic.

---

## 📌 Features

* Add new tasks
* View all tasks
* Delete tasks
* Automatic priority detection

  * Tasks containing "urgent" are marked as **high priority**

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Database:** JSON file (local storage)
* **Tools:** Git, GitHub

---

## 📂 Project Structure

```
task-manager-fullstack/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── tasks.js
│   └── data/
│       └── tasks.json
│
├── frontend/
│   ├── src/
│   │   └── App.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ How to Run the Project

### 1️⃣ Clone the repository

```
git clone https://github.com/YOUR-USERNAME/task-manager-fullstack.git
cd task-manager-fullstack
```

---

### 2️⃣ Run Backend

```
cd backend
npm install
node server.js
```

Backend will run on:

```
http://localhost:5000
```

---

### 3️⃣ Run Frontend

Open a new terminal:

```
cd frontend
npm install
npm start
```

Frontend will run on:

```
http://localhost:3000
```

---

## 🔗 API Endpoints

| Method | Endpoint   | Description   |
| ------ | ---------- | ------------- |
| GET    | /tasks     | Get all tasks |
| POST   | /tasks     | Add new task  |
| DELETE | /tasks/:id | Delete a task |

---

## 🧠 Learning Outcomes

* Built a full-stack application from scratch
* Implemented RESTful APIs
* Connected frontend with backend
* Practiced state management in React
* Learned basic debugging and project structuring

---

## 📌 Future Improvements

* Add edit/update task feature
* Use MySQL instead of JSON
* Add authentication (login/signup)
* Improve UI with modern frameworks

---

## 👩‍💻 Author

**Inshrah**
GitHub: https://github.com/inshrahmumtaz
