// Create a footer element
const body = document.querySelector("body");
const newFooter = document.createElement("footer");
body.appendChild(newFooter);

// Get the current year
const today = new Date();
const thisYear = today.getFullYear();

// Select the footer
const footer = document.querySelector("footer");

// Create the copyright paragraph
const copyright = document.createElement("p");

// Add copyright text
copyright.innerHTML = `© ${thisYear} Denzil Phillips`;

// Add the paragraph to the footer
footer.appendChild(copyright);

// Create an array of technical skills
const skills = [
    "JavaScript",
    "HTML",
    "CSS",
    "GitHub",
    "Git",
    "UX Research",
    "Accessibility",
    "Data Analysis"
];

// Select the Skills section
const skillsSection = document.getElementById("Skills");

// Select the unordered list inside the Skills section
const skillsList = skillsSection.querySelector("ul");

// Loop through the skills array
for (let i = 0; i < skills.length; i++) {
    // Create a new list item
    const skill = document.createElement("li");

    // Add the skill name
    skill.innerText = skills[i];

    // Append the skill to the list
    skillsList.appendChild(skill);
}


// ========================================
// Lesson 8: Message Form and Functionality
// ========================================

// Select the message form
const messageForm = document.querySelector(
    'form[name="leave_message"]'
);

// Handle the form submission
messageForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Retrieve the form values
    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;

    // Log the values to the console
    console.log(usersName, usersEmail, usersMessage);

    // Select the Messages section
    const messageSection = document.getElementById("messages");

    // Select the unordered list
    const messageList = messageSection.querySelector("ul");

    // Create a new list item
    const newMessage = document.createElement("li");

    // Create the message structure
    newMessage.innerHTML = `<a></a> <span></span>`;

    // Add the name and clickable email link
    const messageLink = newMessage.querySelector("a");
    messageLink.textContent = usersName;
    messageLink.href = `mailto:${usersEmail}`;

    // Display the user's message
    const messageText = newMessage.querySelector("span");
    messageText.textContent = usersMessage;

    // Create the remove button
    const removeButton = document.createElement("button");

    // Set the button text and type
    removeButton.innerText = "remove";
    removeButton.type = "button";

    // Handle the remove button click
    removeButton.addEventListener("click", function (event) {

        // Find the parent list item
        const entry = event.target.parentNode;

        // Remove the message
        entry.remove();
    });

    // Append the remove button to the message
    newMessage.appendChild(removeButton);

    // Append the message to the list
    messageList.appendChild(newMessage);

    // Clear the form fields
    messageForm.reset();
});

/* ========================================
   Lesson 9: Fetch GitHub Repositories
   ======================================== */

// Fetch repositories from the GitHub API
fetch("https://api.github.com/users/dphillips28/repos")

    // Convert the response to JSON
    .then(function (response) {

        if (!response.ok) {
            throw new Error("Unable to retrieve GitHub repositories.");
        }

        return response.json();
    })

    // Handle the repository data
    .then(function (data) {

        const repositories = data;

        // Display repositories in the console
        console.log(repositories);

        // Select the Projects section
        const projectSection = document.getElementById("Projects");

        // Select the unordered list
        const projectList = projectSection.querySelector("ul");

        // Loop through the repositories
        for (let i = 0; i < repositories.length; i++) {

            // Create a new list item
            const project = document.createElement("li");

            // Display the repository name
            project.innerText = repositories[i].name;

            // Append the project to the list
            projectList.appendChild(project);
        }
    })

    // Handle errors
    .catch(function (error) {

        console.error("Error fetching repositories:", error);

        const projectSection = document.getElementById("Projects");
        const projectList = projectSection.querySelector("ul");

        const errorMessage = document.createElement("li");

        errorMessage.innerText =
            "Unable to load GitHub repositories. Please try again later.";

        projectList.appendChild(errorMessage);
    });