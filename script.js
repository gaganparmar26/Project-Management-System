
"use strict";

/* =====================================
   PROJECTFLOW 360
   JsonPowerDB Configuration
===================================== */

// Token ko ignored config.local.js file se read kiya jata hai.
// Real token kabhi is file ya GitHub repository mein add na karein.
const JPDB_TOKEN = window.JPDB_TOKEN || "";

const DB_NAME = "COLLEGE-DB";
const REL_NAME = "PROJECT-TABLE";

const API_BASE_URL = "https://api.login2explore.com:5577";
const IML_ENDPOINT = "/api/iml";
const IRL_ENDPOINT = "/api/irl";


/* =====================================
   DOM ELEMENTS
===================================== */

const projectId = document.getElementById("projectId");
const projectName = document.getElementById("projectName");
const assignedTo = document.getElementById("assignedTo");
const assignmentDate = document.getElementById("assignmentDate");
const deadline = document.getElementById("deadline");

const saveBtn = document.getElementById("saveBtn");
const updateBtn = document.getElementById("updateBtn");
const resetBtn = document.getElementById("resetBtn");

const formMessage = document.getElementById("formMessage");
const projectTableBody = document.getElementById("projectTableBody");

const totalProjects = document.getElementById("totalProjects");
const assignedProjects = document.getElementById("assignedProjects");
const upcomingProjects = document.getElementById("upcomingProjects");

let currentRecordNumber = null;
let projectCount = 0;


/* =====================================
   COMMON FUNCTIONS
===================================== */

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "form-message " + type;
}

function clearMessage() {
    formMessage.textContent = "";
    formMessage.className = "form-message";
}

function getResponse(response) {
    if (typeof response === "string") {
        try {
            return JSON.parse(response);
        } catch (error) {
            throw new Error("Invalid server response.");
        }
    }

    return response;
}

function checkConfiguration() {
    if (
        !JPDB_TOKEN ||
        JPDB_TOKEN === "YOUR_CONNECTION_TOKEN"
    ) {
        showMessage(
            "JPDB token missing. Create config.local.js from config.local.example.js and add your authorized token locally.",
            "error"
        );
        return false;
    }

    if (
        typeof createPUTRequest !== "function" ||
        typeof createFIND_ALL_RECORDSRequest !== "function" ||
        typeof createGETALLRecordRequest !== "function" ||
        typeof executeCommandAtGivenBaseUrl !== "function"
    ) {
        showMessage(
            "JPDB library not loaded. Check your internet connection and script URL.",
            "error"
        );
        return false;
    }

    return true;
}


/* =====================================
   FORM CONTROL
===================================== */

function setInitialState() {
    document.getElementById("projectFormElement").reset();

    projectId.disabled = false;

    projectName.disabled = true;
    assignedTo.disabled = true;
    assignmentDate.disabled = true;
    deadline.disabled = true;

    saveBtn.disabled = true;
    updateBtn.disabled = true;
    resetBtn.disabled = true;

    currentRecordNumber = null;

    clearMessage();

    projectId.focus();
}

function enableNewProjectMode() {
    projectName.disabled = false;
    assignedTo.disabled = false;
    assignmentDate.disabled = false;
    deadline.disabled = false;

    saveBtn.disabled = false;
    updateBtn.disabled = true;
    resetBtn.disabled = false;

    projectName.focus();
}

function enableExistingProjectMode(record) {
    projectName.value = record["Project-Name"] || "";
    assignedTo.value = record["Assigned-To"] || "";
    assignmentDate.value = record["Assignment-Date"] || "";
    deadline.value = record["Deadline"] || "";

    projectId.disabled = true;

    projectName.disabled = false;
    assignedTo.disabled = false;
    assignmentDate.disabled = false;
    deadline.disabled = false;

    saveBtn.disabled = true;
    updateBtn.disabled = false;
    resetBtn.disabled = false;

    projectName.focus();
}


/* =====================================
   DATABASE REQUEST
====

/* =====================================
   DATABASE REQUEST
===================================== */

function executeJPDBRequest(request, endpoint) {
    try {
        jQuery.ajaxSetup({ async: false });

        const result = executeCommandAtGivenBaseUrl(
            request,
            API_BASE_URL,
            endpoint
        );

        console.log("JPDB API Result:", result);
window.lastJPDBResponse = result;
        return result;

    } catch (error) {
        console.error("JPDB API Error:", error);

        showMessage(
            "Unable to communicate with JsonPowerDB.",
            "error"
        );

        return null;

    } finally {
        jQuery.ajaxSetup({ async: true });
    }
}



/* =====================================
   CHECK PROJECT ID
===================================== */

/* =====================================
   CHECK PROJECT ID
===================================== */


/* =====================================
   CHECK PROJECT ID
===================================== */

function checkProjectId() {

    clearMessage();

    const id = projectId.value.trim();

    if (!id) {
        showMessage("Please enter Project ID.", "error");
        projectId.focus();
        return;
    }

    if (!checkConfiguration()) {
        return;
    }

    projectId.disabled = true;

    try {

        const request = createFIND_ALL_RECORDSRequest(
            JPDB_TOKEN,
            DB_NAME,
            REL_NAME,
            JSON.stringify({
                "Project-ID": id
            }),
            true,
            true
        );

        const response = executeJPDBRequest(
            request,
            IRL_ENDPOINT
        );

        console.log("JPDB lookup response:", response);

        if (!response) {
            projectId.disabled = false;

            showMessage(
                "Unable to communicate with JsonPowerDB.",
                "error"
            );

            return;
        }

        // HANDLE NEW PROJECT ID
        if (
            response.status === 400 &&
            response.message === "DATA NOT FOUND" &&
            Array.isArray(response.data) &&
            response.data.length === 0
        ) {

            currentRecordNumber = null;

            projectId.disabled = false;

            enableNewProjectMode();

            showMessage(
                "New Project ID available. Enter project details.",
                "success"
            );

            return;
        }

        // HANDLE OTHER API ERRORS
        if (response.status !== 200) {

            projectId.disabled = false;

            showMessage(
                response.message || "JPDB lookup failed.",
                "error"
            );

            return;
        }

        const records = response.data;

        if (!Array.isArray(records)) {

            projectId.disabled = false;

            showMessage(
                "Unexpected database response format.",
                "error"
            );

            return;
        }

        // FIND MATCHING PROJECT
        const matchingRecords = records.filter(item => {

            const record = item.record || item;

            return String(record["Project-ID"]) === id;

        });

        // HANDLE DUPLICATE PROJECT IDs
        if (matchingRecords.length > 1) {

            currentRecordNumber = null;

            projectId.disabled = false;

            showMessage(
                "Duplicate Project IDs found. Remove duplicate records from JPDB before updating.",
                "error"
            );

            return;
        }

        // HANDLE EXISTING PROJECT
        if (matchingRecords.length === 1) {

            const result = matchingRecords[0];

            const record = result.record || result;

            currentRecordNumber =
                result.rec_no ??
                result.recNo ??
                null;

            enableExistingProjectMode(record);

            showMessage(
                "Existing project found.",
                "success"
            );

            return;
        }

        // HANDLE NEW PROJECT
        currentRecordNumber = null;

        projectId.disabled = false;

        enableNewProjectMode();

        showMessage(
            "New Project ID available. Enter project details.",
            "success"
        );

    } catch (error) {

        console.error("Project lookup error:", error);

        projectId.disabled = false;

        showMessage(
            "Unable to retrieve project details.",
            "error"
        );
    }
}



/* =====================================
   FORM VALIDATION
===================================== */

function validateForm() {

    const name = projectName.value.trim();
    const assigned = assignedTo.value.trim();
    const startDate = assignmentDate.value;
    const dueDate = deadline.value;

    if (!projectId.value.trim()) {
        showMessage("Project ID is required.", "error");
        return false;
    }

    if (!name || !assigned || !startDate || !dueDate) {
        showMessage("Please fill in all required fields.", "error");
        return false;
    }

    if (dueDate < startDate) {
        showMessage(
            "Deadline cannot be earlier than Assignment Date.",
            "error"
        );
        return false;
    }

    return true;
}


/* =====================================
   GET FORM DATA
===================================== */

function getProjectData() {

    return {
        "Project-ID": projectId.value.trim(),
        "Project-Name": projectName.value.trim(),
        "Assigned-To": assignedTo.value.trim(),
        "Assignment-Date": assignmentDate.value,
        "Deadline": deadline.value
    };
}


/* =====================================
   SAVE NEW PROJECT
===================================== */

function saveProject() {

    clearMessage();

    if (!validateForm() || !checkConfiguration()) {
        return;
    }

    const projectData = getProjectData();

    // Convert project data into JSON string before creating request
    const request = createPUTRequest(
        JPDB_TOKEN,
        JSON.stringify(projectData),
        DB_NAME,
        REL_NAME
    );

    const response = executeJPDBRequest(
        request,
        IML_ENDPOINT
    );

    console.log("JPDB Save Response:", response);

    if (response && response.status === 200) {

        addProjectToTable(projectData);

        showMessage(
            "Project saved successfully in JsonPowerDB.",
            "success"
        );

        setTimeout(setInitialState, 1200);

    } else if (response) {

        showMessage(
            response.message || "Project could not be saved.",
            "error"
        );

    } else {

        showMessage(
            "Unable to communicate with JsonPowerDB. Please try again.",
            "error"
        );
    }
}


/* =====================================
   UPDATE EXISTING PROJECT
===================================== */

function updateProject() {

    clearMessage();

    if (!validateForm() || !checkConfiguration()) {
        return;
    }

    if (currentRecordNumber === null) {

        showMessage(
            "Record number missing. Please check Project ID again.",
            "error"
        );

        return;
    }

    const projectData = getProjectData();

    const request = JSON.stringify({
        token: JPDB_TOKEN,
        cmd: "UPDATE",
        dbName: DB_NAME,
        rel: REL_NAME,
        jsonStr: {
            [currentRecordNumber]: projectData
        }
    });

    const response = executeJPDBRequest(
        request,
        IML_ENDPOINT
    );

    console.log("JPDB Update Response:", response);

    if (response && response.status === 200) {

        showMessage(
            "Project updated successfully in JsonPowerDB.",
            "success"
        );

        setTimeout(setInitialState, 1200);

    } else {

        showMessage(
            response?.message ||
            "Project could not be updated.",
            "error"
        );
    }
}


/* =====================================
   PROJECT TABLE
===================================== */

function addProjectToTable(project) {

    projectCount++;

    const row = document.createElement("tr");

    [
        project["Project-ID"],
        project["Project-Name"],
        project["Assigned-To"],
        project["Assignment-Date"],
        project["Deadline"]
    ].forEach(value => {

        const cell = document.createElement("td");
        cell.textContent = value || "";

        row.appendChild(cell);
    });

    if (projectTableBody.querySelector(".empty-state")) {
        projectTableBody.innerHTML = "";
    }

    projectTableBody.appendChild(row);

    totalProjects.textContent = projectCount;
    assignedProjects.textContent = projectCount;
}


/* =====================================
   EVENT LISTENERS
===================================== */

projectId.addEventListener("change", checkProjectId);

projectId.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        checkProjectId();
    }

});

saveBtn.addEventListener("click", saveProject);

updateBtn.addEventListener("click", updateProject);

resetBtn.addEventListener("click", setInitialState);


/* =====================================
   LOAD PROJECTS FROM JPDB
===================================== */

function loadProjectsFromDatabase() {

    try {

        const request = createGETALLRecordRequest(
            JPDB_TOKEN,
            DB_NAME,
            REL_NAME,
            1,
            100,
            true,
            true
        );

        const response = executeJPDBRequest(
            request,
            IRL_ENDPOINT
        );

        console.log("All Projects Response:", response);

        if (!response || response.status !== 200) {

            console.error(
                "Unable to load projects:",
                response
            );

            return;
        }

        let result = response.data;

        if (typeof result === "string") {
            result = JSON.parse(result);
        }

        const records = Array.isArray(result)
            ? result
            : result.json_records || [];

        // Clear previous table data

        projectTableBody.innerHTML = "";

        projectCount = 0;

        totalProjects.textContent = "0";
        assignedProjects.textContent = "0";
        upcomingProjects.textContent = "0";

        // Handle empty database

        if (records.length === 0) {

            projectTableBody.innerHTML =
                '<tr><td colspan="5" class="empty-state">No projects found.</td></tr>';

            return;
        }

        // Load each project only once

        const validProjects = records
            .map(item => item.record || item)
            .filter(project => project["Project-ID"]);

        validProjects.forEach(project => {
            addProjectToTable(project);
        });

        // Calculate upcoming deadlines

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const upcomingCount = validProjects.filter(project => {

            if (!project["Deadline"]) {
                return false;
            }

            const deadlineDate = new Date(
                project["Deadline"] + "T00:00:00"
            );

            return (
                !isNaN(deadlineDate.getTime()) &&
                deadlineDate >= today
            );

        }).length;

        upcomingProjects.textContent = upcomingCount;

        console.log(
            "Projects loaded:",
            projectCount
        );

        console.log(
            "Upcoming deadlines:",
            upcomingCount
        );

    } catch (error) {

        console.error(
            "Project loading error:",
            error
        );

    }

}


/* =====================================
   INITIALIZATION
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    setInitialState();

    loadProjectsFromDatabase();

    console.log("ProjectFlow initialized.");

});
