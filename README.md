# ProjectFlow 360

A web based Project Management System built as a course micro project using **HTML, CSS, JavaScript, Bootstrap, and JsonPowerDB (JPDB)**.

ProjectFlow 360 provides a simple workspace to create, retrieve, update, and view project assignments with their owners and deadlines.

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

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Bootstrap Icons
- jQuery 3.7.1
- JsonPowerDB

## Database Configuration

The application is configured to use the following JsonPowerDB database and relation:

| Setting | Value |
|---|---|
| Database | `COLLEGE-DB` |
| Relation | `PROJECT-TABLE` |
| Primary Key | `Project-ID` |

Each project record contains:

- `Project-ID`
- `Project-Name`
- `Assigned-To`
- `Assignment-Date`
- `Deadline`

## Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Configure your own JsonPowerDB connection token in `script.js` at the `JPDB_TOKEN` constant.
4. Open `index.html` in a browser, preferably using the VS Code Live Server extension.
5. Make sure you have an active internet connection so the external Bootstrap, jQuery, Google Fonts, and JsonPowerDB libraries can load.

## Important Security Note

Never commit a real JsonPowerDB connection token to a public repository. Use your own authorized token for local testing and keep it out of version control. A browser based application cannot keep a token secret from visitors; for a public production deployment, route database requests through a backend that stores the token securely.

## Project Structure

```text
Project-Management-System/
├── index.html
├── style.css
├── script.js
└── .gitignore
```

## Author

**Gagan Parmar**

---

This project was developed as a practical micro project while learning JsonPowerDB.
