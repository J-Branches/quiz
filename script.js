
document.addEventListener("DOMContentLoaded", function () {
    // Get the current page filename
    let currentPage = window.location.pathname.split("/").pop();

    // Select all navbar links
    let navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(link => {
        // Check if the link's href matches the current page
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
    loadStoredName();
});

function checkEnter(event) {
    if (event.key === "Enter") {
        storeName(); // Call the storeName function when Enter is pressed
    }
}

function showDiv() {
    let main = document.getElementById("main");
    if (main) {
        main.style.display = "block"; 
    } else {
        console.error("Element with id 'main' not found!");
    }
}

function newStudent() {
    
}
function callaskName() {
    
    let container = document.getElementById("askNameContainer");
    let overlay = document.getElementById("overlay");
    let main = document.getElementById("main");
    let nameInput = document.getElementById("nameInput"); 
    let errorMessage = document.getElementById("errorMessage");

    nameInput.value = "";
    errorMessage.innerText = "";

    container.style.display = "block";
    overlay.style.display = "block";
    main.style.display = "none";   
   
   nameInput.focus();
}

function storeName() {

    let nameInput = document.getElementById("nameInput").value.trim();
    let errorMessage = document.getElementById("errorMessage");
    let nameDisplay = document.getElementById("name");
    let overlay = document.getElementById("overlay"); 
    let container = document.getElementById("askNameContainer");
    

    if (nameInput === "") {
        // Show the error message if input is empty
        errorMessage.innerText = "Please enter your name!";
    } else {

        localStorage.setItem("username", nameInput);

        // Hide the input container and display a welcome message
        overlay.style.display = "none";
        container.style.display = "none"; 

        nameDisplay.innerText = nameInput;
        showDiv();
    }
}

function loadStoredName() {
    let storedName = localStorage.getItem("username"); // Retrieve stored name
    let nameDisplay = document.getElementById("name");
    let container = document.getElementById("askNameContainer");
    let main = document.getElementById("main");

    if (storedName) {
        // If a name is saved, display it and show the main content
        nameDisplay.innerText = storedName;
        container.style.display = "none";
        main.style.display = "block";
    } else {
        // If no name is saved, show the input form
        container.style.display = "block";
        main.style.display = "none";
    }
}

function displayOverlay() {
    let overlay = document.getElementById("overlay");
    let storedName = localStorage.getItem("username");
    if (storedName){
        overlay.style.display = "none";
    } else {
        overlay.style.display = "block";
    }
    
}

/////////////////////////////////////////////////////////////////
// Redirect to quiz.html when "Click here to start" is clicked
function startQuiz() {
    window.location.href = "quiz.html";
}

// Clear stored name and restart the quiz when "Exit" is clicked
function exitQuiz() {
    localStorage.removeItem("quizScore");
    localStorage.removeItem("username");
    localStorage.setItem("newStudent", "true");
    window.location.href = "mainpage.html";
}

// ========================== QUIZ LOGIC ==========================

// Store correct answers
const correctAnswers = {
    q1: "B", q2: "B", q3: "B", q4: "A", q5: "D",
    q6: "C", q7: "B", q8: "B", q9: "A", q10: "B"
};

// Function to submit the quiz and calculate score
function submitQuiz() {
    let score = 0;
    let userName = localStorage.getItem("username") || "Unnamed";

    for (let q in correctAnswers) {
        let selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === correctAnswers[q]) {
            score++;
        }
    }

    console.log("Final calculated score:", score); // Debugging log

    // Save the score properly
    localStorage.setItem("quizScore", String(score)); // Ensure it is stored as a string
    
    // Save highscores list
    let highscores = JSON.parse(localStorage.getItem("highscores")) || [];
    highscores.push({ name: userName, score: score });
    highscores.sort((a, b) => b.score - a.score);
    localStorage.setItem("highscores", JSON.stringify(highscores));

    // Show score display before redirecting
    let scoreDisplay = document.getElementById("scoreDisplay");
    if (scoreDisplay) {
        scoreDisplay.innerText = `${userName} scored ${score} out of 10!`;
        scoreDisplay.style.display = "block"; // Ensure it's visible
    }

    // Verify the saved score
    console.log("Stored quizScore in localStorage:", localStorage.getItem("quizScore"));

     // Delay redirect slightly to ensure score is visible
     
        window.location.href = "scores.html";
    
}

/////////////////////////////////////////////////////////////////


///QUIZ////////////////////

let currentQuestion = 1;
const totalQuestions = 10;

function nextQuestion() {
    // Hide current question
    document.getElementById(`question-${currentQuestion}`).classList.remove("active");

    // Move to the next question if there is one
    if (currentQuestion < totalQuestions) {
        currentQuestion++;
        document.getElementById(`question-${currentQuestion}`).classList.add("active");
    }
}

function prevQuestion() {

    let currentElement = document.getElementById(`question-${currentQuestion}`);
    if (!currentElement) return; // If current question doesn't exist, exit

    // Hide current question
    currentElement.classList.remove("active");

    // Move to the next question if there is one
    if (currentQuestion > 1) {
        currentQuestion--; // Decrease current question number
    }

    // Show the new current question
    let newElement = document.getElementById(`question-${currentQuestion}`);
    if (newElement) {
        newElement.classList.add("active");
    }
}

/////////////SCORES////////////

document.addEventListener("DOMContentLoaded", function () {
    let userName = localStorage.getItem("username") || "Unnamed";  
    let score = localStorage.getItem("quizScore");
    let scoreDisplay = document.getElementById("scoreDisplay");

    console.log("Retrieved score from localStorage:", score); // Debugging log

    // Ensure score is correctly retrieved and displayed
    if (score === null) {
        score = "0"; // Default to 0 instead of N/A
    }

    // Always show scoreDisplay for students who just finished the quiz
    if (scoreDisplay) {
        scoreDisplay.innerText = `${userName} scored ${score} out of 10!`;
        scoreDisplay.style.display = "block"; // Ensure visibility
    }

    // Remove "newStudent" flag AFTER displaying the score
    if (localStorage.getItem("newStudent") === "true") {
        localStorage.removeItem("newStudent"); // Remove flag after use
        console.log("New student detected, but score will still be displayed.");
    }
});




function viewHighscores() {
    let highscores = JSON.parse(localStorage.getItem("highscores")) || [];
    let highscoreList = document.getElementById("highscoreList");
    let highscoreContainer = document.querySelector(".highscore-container");

    if (!highscoreContainer) {
        console.error("Highscore container not found.");
        return;
    }

    if (highscoreContainer.style.display === "block") {
        highscoreContainer.style.display = "none";
        return;
    }

    highscoreList.innerHTML = ""; // Clear previous scores

    highscores.forEach((entry, index) => {
        let listItem = document.createElement("li");

        // Name span (left aligned)
        let nameSpan = document.createElement("span");
        nameSpan.textContent = `${index + 1}. ${entry.name}`;
        nameSpan.classList.add("name"); // Apply left alignment class

        // Score span (right aligned)
        let scoreSpan = document.createElement("span");
        scoreSpan.textContent = `${entry.score}`;
        scoreSpan.classList.add("score"); // Apply right alignment class

        // Append both spans to list item
        listItem.appendChild(nameSpan);
        listItem.appendChild(scoreSpan);
        highscoreList.appendChild(listItem);
    });

    highscoreContainer.style.display = "block";
}


/////////////////////
document.addEventListener("DOMContentLoaded", function () {
    let restartButton = document.getElementById("restartQuiz");
    
    if (restartButton) {
        restartButton.addEventListener("click", function () {
            console.log("Retry Quiz button clicked!"); // Debugging log
            
            // Clear the stored score and any selected answers
           // localStorage.removeItem("quizScore");

            // Optional: If you want to clear previous answers too
            //localStorage.removeItem("highscores");

            // Redirect to restart quiz
            window.location.href = "quiz.html";
        });
    }
});

function clearHighscores() {
    if (confirm("Are you sure you want to clear all highscores?")) {
        localStorage.removeItem("highscores"); // Remove highscores from storage
        document.getElementById("highscoreList").innerHTML = ""; // Clear displayed list
        
        // Hide the button when no scores are left
        document.getElementById("clearHighscores").style.display = "none"; 
        
        console.log("Highscores cleared!");
    }
}

// Ensure the button is hidden if there are no highscores
document.addEventListener("DOMContentLoaded", function () {
    let highscores = JSON.parse(localStorage.getItem("highscores")) || [];
    let clearButton = document.getElementById("clearHighscores");

    if (highscores.length === 0) {
        clearButton.style.display = "none"; // Hide if no scores
    } else {
        clearButton.style.display = "block"; // Show if scores exist
    }
});
