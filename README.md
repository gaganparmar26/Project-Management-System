# Project Management System

## Description

Project Management System is a browser based micro project developed using HTML, CSS, JavaScript, Bootstrap, and JsonPowerDB (JPDB). It provides a workspace to create project records, retrieve an existing project using its Project ID, update project information, and view project assignments and deadlines.

The application uses the JsonPowerDB database `COLLEGE-DB` and relation `PROJECT-TABLE`. The primary key is `Project-ID`.

## Scope of Functionalities

- Create and save new project records.
- Retrieve an existing project by Project ID.
- Update the details of an existing project.
- Validate required form fields and date order.
- Detect duplicate Project IDs during lookup.
- Display project records and dashboard counts.

Each project record contains `Project-ID`, `Project-Name`, `Assigned-To`, `Assignment-Date`, and `Deadline`.

## Benefits of Using JsonPowerDB

In this project, JsonPowerDB provides the following practical benefits:

- **Direct JSON based data operations:** Project details are sent and received as JSON data.
- **Simple JavaScript integration:** The JPDB common JavaScript library is used to create database requests from the web page.
- **Quick CRUD implementation:** The application can create, retrieve, and update project records through JPDB requests.
- **Less application side database setup:** The micro project communicates with the configured JPDB database through its API instead of implementing its own database layer.

## Technology Stack

- HTML5 and CSS3
- JavaScript
- Bootstrap 5.3.3 and Bootstrap Icons
- jQuery 3.7.1
- JsonPowerDB and the JPDB common JavaScript library

## Database Configuration

| Setting | Value |
|---|---|
| Database | `COLLEGE-DB` |
| Relation | `PROJECT-TABLE` |
| Primary Key | `Project-ID` |

## Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Copy `config.local.example.js` and rename the copy to `config.local.js`.
4. In `config.local.js`, set `window.JPDB_TOKEN` to your own authorized JsonPowerDB connection token.
5. Open `index.html` using VS Code Live Server.

Keep `config.local.js` private. It is intentionally excluded by `.gitignore` and must not be committed.

## Security and Deployment Note

GitHub Pages can host the static interface, but it does not receive the ignored `config.local.js` file. Database requests therefore will not work on a GitHub Pages deployment with this local only configuration.

A token used by browser JavaScript is visible to visitors. For a public deployment with working database operations, route requests through a backend API that stores the token securely. Never add a real connection token to this public repository.

## Release History

### Version 1.0.0 — Initial GitHub code publication

- Published the Project Management System source code to the GitHub `main` branch.
- Added JsonPowerDB integration for creating, retrieving, and updating project records.
- Added project form validation and dashboard project listing.
- Added README documentation and a safe local configuration example.

## Project Structure

```text
Project-Management-System/
├── index.html
├── style.css
├── script.js
├── config.local.example.js
├── README.md
└── .gitignore
```

## Author

**Gagan Parmar**
