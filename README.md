# Project Management System

A web based Project Management System built as a course micro project using **HTML, CSS, JavaScript, Bootstrap, and JsonPowerDB (JPDB)**.

The application helps users create, retrieve, update, and view project assignments with their owners and deadlines.

## Features

- Dashboard with project summary cards
- Create and save new project records
- Retrieve an existing project using its Project ID
- Update existing project details
- Form validation for required fields
- Prevents a deadline earlier than the assignment date
- Project directory displaying saved project information
- Duplicate Project ID detection during lookup
- Reset form to its initial state

## Tech Stack

- HTML5, CSS3, JavaScript
- Bootstrap 5.3.3 and Bootstrap Icons
- jQuery 3.7.1
- JsonPowerDB

## Database Configuration

| Setting | Value |
|---|---|
| Database | `COLLEGE-DB` |
| Relation | `PROJECT-TABLE` |
| Primary Key | `Project-ID` |

Each project record contains `Project-ID`, `Project-Name`, `Assigned-To`, `Assignment-Date`, and `Deadline`.

## Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Copy `config.local.example.js` and rename the copy to `config.local.js`.
4. Open `config.local.js` and set `window.JPDB_TOKEN` to your own authorized JsonPowerDB token.
5. Save the file and open `index.html` using VS Code Live Server.
6. Keep an active internet connection so the external libraries and JsonPowerDB service can load.

**Never commit `config.local.js` or a real token.** The file is excluded by `.gitignore`.

## Deployment and Security

GitHub Pages can host the static interface, but it will not receive `config.local.js` because that file is intentionally excluded from Git. Therefore, database operations will not work on the hosted site with this local-only configuration.

A browser based application cannot keep a database token secret. For a public deployment with working database operations, use a backend API that stores the token securely and proxies the database requests. Do not add the token to a public JavaScript file, GitHub Pages, or the repository.

## Project Structure

```text
Project-Management-System/
├── index.html
├── style.css
├── script.js
├── config.local.example.js
├── config.local.js          # Local only; ignored by Git
├── README.md
└── .gitignore
```

## Author

**Gagan Parmar**

---

Developed as a practical micro project while learning JsonPowerDB.
