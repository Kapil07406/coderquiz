let currentQuiz = [

    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "Which tag creates a paragraph?",
        options: ["<p>", "<h1>", "<div>", "<br>"],
        answer: "<p>"
    },

    {
        question: "Which tag is used for a hyperlink?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        answer: "<a>"
    },

    {
        question: "Which tag inserts an image?",
        options: ["<img>", "<image>", "<pic>", "<src>"],
        answer: "<img>"
    },

    {
        question: "Which tag creates a line break?",
        options: ["<br>", "<p>", "<hr>", "<break>"],
        answer: "<br>"
    },

    {
        question: "Largest heading tag?",
        options: ["<h1>", "<h6>", "<head>", "<title>"],
        answer: "<h1>"
    },

    {
        question: "Which tag creates a table?",
        options: ["<table>", "<tr>", "<td>", "<tab>"],
        answer: "<table>"
    },

    {
        question: "Which tag is used for list items?",
        options: ["<li>", "<ul>", "<ol>", "<list>"],
        answer: "<li>"
    },

    {
        question: "Which tag contains page title?",
        options: ["<title>", "<head>", "<meta>", "<body>"],
        answer: "<title>"
    },

    {
        question: "HTML is used for?",
        options: ["Structure of webpage", "Styling webpage", "Database", "Server"],
        answer: "Structure of webpage"
    }

];


const cssQuestions = [

    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Creative Style System",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },

    {
        question: "Which CSS property changes text color?",
        options: [
            "color",
            "text-color",
            "font-color",
            "background-color"
        ],
        answer: "color"
    },

    {
        question: "Which property changes background color?",
        options: [
            "background-color",
            "color",
            "bgcolor",
            "background"
        ],
        answer: "background-color"
    },

    {
        question: "Which property is used to change font size?",
        options: [
            "font-size",
            "text-size",
            "size",
            "font-style"
        ],
        answer: "font-size"
    },

    {
        question: "Which property makes text bold?",
        options: [
            "font-weight",
            "text-bold",
            "font-style",
            "bold"
        ],
        answer: "font-weight"
    },

    {
        question: "Which property aligns text to the center?",
        options: [
            "text-align",
            "align-text",
            "text-center",
            "center"
        ],
        answer: "text-align"
    },

    {
        question: "Which value centers text using text-align?",
        options: [
            "center",
            "middle",
            "left",
            "right"
        ],
        answer: "center"
    },

    {
        question: "Which property adds space inside an element?",
        options: [
            "padding",
            "margin",
            "border",
            "spacing"
        ],
        answer: "padding"
    },

    {
        question: "Which property adds space outside an element?",
        options: [
            "margin",
            "padding",
            "border",
            "outline"
        ],
        answer: "margin"
    },

    {
        question: "Which property changes the font family?",
        options: [
            "font-family",
            "font-style",
            "font-type",
            "text-font"
        ],
        answer: "font-family"
    },

    {
        question: "Which property adds a border?",
        options: [
            "border",
            "outline",
            "margin",
            "padding"
        ],
        answer: "border"
    },

    {
        question: "Which property rounds corners?",
        options: [
            "border-radius",
            "corner-radius",
            "radius",
            "round-corner"
        ],
        answer: "border-radius"
    },

    {
        question: "Which property changes element width?",
        options: [
            "width",
            "size",
            "element-width",
            "length"
        ],
        answer: "width"
    },

    {
        question: "Which property changes element height?",
        options: [
            "height",
            "size",
            "length",
            "element-height"
        ],
        answer: "height"
    },

    {
        question: "Which CSS selector selects all elements?",
        options: [
            "*",
            ".",
            "#",
            "all"
        ],
        answer: "*"
    },

    {
        question: "Which selector selects an id?",
        options: [
            "#",
            ".",
            "*",
            "@"
        ],
        answer: "#"
    },

    {
        question: "Which selector selects a class?",
        options: [
            ".",
            "#",
            "*",
            "&"
        ],
        answer: "."
    },

    {
        question: "Which property is used for Flexbox?",
        options: [
            "display",
            "position",
            "float",
            "align"
        ],
        answer: "display"
    },

    {
        question: "Which value enables Flexbox?",
        options: [
            "flex",
            "block",
            "inline",
            "grid"
        ],
        answer: "flex"
    },

    {
        question: "CSS is used for?",
        options: [
            "Styling webpages",
            "Creating databases",
            "Server programming",
            "Operating systems"
        ],
        answer: "Styling webpages"
    }

];


const jsQuestions = [

    {
        question: "What is JavaScript?",
        options: [
            "A Programming Language",
            "A Database",
            "An Operating System",
            "A Browser"
        ],
        answer: "A Programming Language"
    },

    {
        question: "Which keyword is used to declare a variable?",
        options: [
            "let",
            "input",
            "print",
            "show"
        ],
        answer: "let"
    },

    {
        question: "Which symbol is used for single-line comments?",
        options: [
            "//",
            "/*",
            "#",
            "<!--"
        ],
        answer: "//"
    },

    {
        question: "Which function displays output in the browser?",
        options: [
            "document.write()",
            "scanf()",
            "print()",
            "cout"
        ],
        answer: "document.write()"
    },

    {
        question: "Which function displays a popup message?",
        options: [
            "alert()",
            "prompt()",
            "confirm()",
            "message()"
        ],
        answer: "alert()"
    },

    {
        question: "Which function takes input from the user?",
        options: [
            "prompt()",
            "alert()",
            "write()",
            "input()"
        ],
        answer: "prompt()"
    },

    {
        question: "Which operator is used for addition?",
        options: [
            "+",
            "-",
            "*",
            "/"
        ],
        answer: "+"
    },

    {
        question: "Which operator is used for multiplication?",
        options: [
            "*",
            "+",
            "-",
            "/"
        ],
        answer: "*"
    },

    {
        question: "Which keyword declares a constant variable?",
        options: [
            "const",
            "let",
            "var",
            "constant"
        ],
        answer: "const"
    },

    {
        question: "Which keyword is used to create a function?",
        options: [
            "function",
            "fun",
            "def",
            "method"
        ],
        answer: "function"
    },

    {
        question: "How do you call a function named test?",
        options: [
            "test()",
            "call test",
            "run test",
            "function test"
        ],
        answer: "test()"
    },

    {
        question: "Which statement is used for decision making?",
        options: [
            "if",
            "for",
            "while",
            "switch"
        ],
        answer: "if"
    },

    {
        question: "Which loop repeats a block multiple times?",
        options: [
            "for",
            "if",
            "alert",
            "prompt"
        ],
        answer: "for"
    },

    {
        question: "Which event occurs when a button is clicked?",
        options: [
            "onclick",
            "onhover",
            "onchange",
            "onload"
        ],
        answer: "onclick"
    },

    {
        question: "Which method writes to the browser console?",
        options: [
            "console.log()",
            "document.write()",
            "alert()",
            "prompt()"
        ],
        answer: "console.log()"
    },

    {
        question: "Which object represents the webpage?",
        options: [
            "document",
            "window",
            "screen",
            "browser"
        ],
        answer: "document"
    },

    {
        question: "Which method selects an element by id?",
        options: [
            "getElementById()",
            "query()",
            "selectId()",
            "findId()"
        ],
        answer: "getElementById()"
    },

    {
        question: "Which keyword is used to stop a loop?",
        options: [
            "break",
            "exit",
            "stop",
            "return"
        ],
        answer: "break"
    },

    {
        question: "Which data type stores true or false?",
        options: [
            "Boolean",
            "String",
            "Number",
            "Array"
        ],
        answer: "Boolean"
    },

    {
        question: "JavaScript is mainly used for?",
        options: [
            "Making webpages interactive",
            "Creating databases",
            "Managing hardware",
            "Creating operating systems"
        ],
        answer: "Making webpages interactive"
    }

];

const pythonQuestions = [

    {
        question: "Python is a?",
        options: [
            "Programming Language",
            "Database",
            "Operating System",
            "Web Browser"
        ],
        answer: "Programming Language"
    },

    {
        question: "Who developed Python?",
        options: [
            "Guido van Rossum",
            "James Gosling",
            "Dennis Ritchie",
            "Bill Gates"
        ],
        answer: "Guido van Rossum"
    },

    {
        question: "Which function is used to display output in Python?",
        options: [
            "print()",
            "display()",
            "show()",
            "output()"
        ],
        answer: "print()"
    },

    {
        question: "Which function is used to take input from the user?",
        options: [
            "input()",
            "scanf()",
            "cin",
            "read()"
        ],
        answer: "input()"
    },

    {
        question: "Which symbol is used for comments in Python?",
        options: [
            "#",
            "//",
            "/*",
            "<!--"
        ],
        answer: "#"
    },

    {
        question: "Which keyword is used to create a function?",
        options: [
            "def",
            "function",
            "fun",
            "create"
        ],
        answer: "def"
    },

    {
        question: "Which data type stores whole numbers?",
        options: [
            "int",
            "str",
            "float",
            "list"
        ],
        answer: "int"
    },

    {
        question: "Which data type stores decimal numbers?",
        options: [
            "float",
            "int",
            "str",
            "bool"
        ],
        answer: "float"
    },

    {
        question: "Which data type stores text?",
        options: [
            "str",
            "int",
            "float",
            "list"
        ],
        answer: "str"
    },

    {
        question: "Which operator is used for addition?",
        options: [
            "+",
            "-",
            "*",
            "/"
        ],
        answer: "+"
    },

    {
        question: "Which keyword is used for decision making?",
        options: [
            "if",
            "for",
            "while",
            "loop"
        ],
        answer: "if"
    },

    {
        question: "Which loop is used to repeat a block of code?",
        options: [
            "for",
            "print",
            "input",
            "if"
        ],
        answer: "for"
    },

    {
        question: "Which keyword is used for an alternative condition?",
        options: [
            "else",
            "while",
            "break",
            "pass"
        ],
        answer: "else"
    },

    {
        question: "Which keyword stops a loop?",
        options: [
            "break",
            "stop",
            "exit",
            "end"
        ],
        answer: "break"
    },

    {
        question: "Which keyword skips the current iteration?",
        options: [
            "continue",
            "break",
            "pass",
            "skip"
        ],
        answer: "continue"
    },

    {
        question: "Which data type stores True or False values?",
        options: [
            "bool",
            "str",
            "int",
            "float"
        ],
        answer: "bool"
    },

    {
        question: "Which bracket is used for lists?",
        options: [
            "[]",
            "{}",
            "()",
            "<>"
        ],
        answer: "[]"
    },

    {
        question: "Which bracket is used for tuples?",
        options: [
            "()",
            "[]",
            "{}",
            "<>"
        ],
        answer: "()"
    },

    {
        question: "Which method converts a string into an integer?",
        options: [
            "int()",
            "str()",
            "float()",
            "bool()"
        ],
        answer: "int()"
    },

    {
        question: "Python is famous because it is?",
        options: [
            "Easy to Learn",
            "Very Difficult",
            "Only for Games",
            "Only for Databases"
        ],
        answer: "Easy to Learn"
    }

];

const bootstrapQuestions = [

    {
        question: "What is Bootstrap?",
        options: [
            "A CSS Framework",
            "A Database",
            "A Programming Language",
            "An Operating System"
        ],
        answer: "A CSS Framework"
    },

    {
        question: "Who developed Bootstrap?",
        options: [
            "Twitter",
            "Google",
            "Microsoft",
            "Facebook"
        ],
        answer: "Twitter"
    },

    {
        question: "Which class creates a responsive container?",
        options: [
            "container",
            "row",
            "col",
            "wrapper"
        ],
        answer: "container"
    },

    {
        question: "Which class creates a full-width container?",
        options: [
            "container-fluid",
            "container",
            "fluid-container",
            "row-fluid"
        ],
        answer: "container-fluid"
    },

    {
        question: "Which Bootstrap class creates a row?",
        options: [
            "row",
            "container",
            "col",
            "grid"
        ],
        answer: "row"
    },

    {
        question: "Which class is used for columns?",
        options: [
            "col",
            "row",
            "container",
            "grid"
        ],
        answer: "col"
    },

    {
        question: "Bootstrap uses how many columns in its grid system?",
        options: [
            "12",
            "10",
            "8",
            "16"
        ],
        answer: "12"
    },

    {
        question: "Which class creates a primary button?",
        options: [
            "btn-primary",
            "primary-btn",
            "button-primary",
            "btn-blue"
        ],
        answer: "btn-primary"
    },

    {
        question: "Which class is required for all Bootstrap buttons?",
        options: [
            "btn",
            "button",
            "btn-style",
            "btn-group"
        ],
        answer: "btn"
    },

    {
        question: "Which class creates a success button?",
        options: [
            "btn-success",
            "btn-green",
            "success-btn",
            "btn-ok"
        ],
        answer: "btn-success"
    },

    {
        question: "Which class creates a danger button?",
        options: [
            "btn-danger",
            "btn-red",
            "danger-btn",
            "btn-error"
        ],
        answer: "btn-danger"
    },

    {
        question: "Which class centers text?",
        options: [
            "text-center",
            "center-text",
            "text-middle",
            "align-center"
        ],
        answer: "text-center"
    },

    {
        question: "Which class makes text bold?",
        options: [
            "fw-bold",
            "text-bold",
            "font-bold",
            "bold"
        ],
        answer: "fw-bold"
    },

    {
        question: "Which class creates a navigation bar?",
        options: [
            "navbar",
            "nav",
            "menu",
            "navigation"
        ],
        answer: "navbar"
    },

    {
        question: "Which class creates a card component?",
        options: [
            "card",
            "panel",
            "box",
            "card-box"
        ],
        answer: "card"
    },

    {
        question: "Which class creates a Bootstrap alert?",
        options: [
            "alert",
            "message",
            "warning",
            "popup"
        ],
        answer: "alert"
    },

    {
        question: "Which class creates a Bootstrap table?",
        options: [
            "table",
            "table-bootstrap",
            "bootstrap-table",
            "tbl"
        ],
        answer: "table"
    },

    {
        question: "Which class makes an image responsive?",
        options: [
            "img-fluid",
            "img-responsive",
            "responsive-img",
            "fluid-image"
        ],
        answer: "img-fluid"
    },

    {
        question: "Which class adds margin on all sides?",
        options: [
            "m-3",
            "p-3",
            "margin-3",
            "mg-3"
        ],
        answer: "m-3"
    },

    {
        question: "Bootstrap is mainly used for?",
        options: [
            "Responsive Web Design",
            "Database Management",
            "Server Programming",
            "Game Development"
        ],
        answer: "Responsive Web Design"
    }

];
let currentQuestion = 0;
let score = 0;
let studentName = "";
let selectedAnswer = "";

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const questionBox = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option-btn");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);

function startQuiz() {

    studentName = document.getElementById("studentName").value;
    let subject = document.getElementById("subject").value;

    if (studentName === "") {
        alert("Please enter your name");
        return;
    }

    if (subject === "") {
        alert("Please select a subject");
        return;
    }

    if (subject === "html") {
        currentQuiz = htmlQuestions;
    }
    else if (subject === "css") {
        currentQuiz = cssQuestions;
    }
    else if (subject === "javascript") {
        currentQuiz = jsQuestions;
    }
    else if (subject === "python") {
        currentQuiz = pythonQuestions;
    }
    else if (subject === "bootstrap") {
        currentQuiz = bootstrapQuestions;
    }

    currentQuestion = 0;
    score = 0;

    document.getElementById("home-page").style.display = "none";
    document.getElementById("quiz-box").style.display = "block";

    loadQuestion();
}

function loadQuestion() {

    let q = currentQuiz[currentQuestion];

    questionBox.innerText =
        (currentQuestion + 1) + ". " + q.question;

    optionButtons.forEach((btn, index) => {
        btn.innerText = q.options[index];
        btn.disabled = false;
        btn.classList.remove("correct");
        btn.classList.remove("wrong");
    });

    selectedAnswer = "";
}
function checkAnswer(button) {

    selectedAnswer = button.innerText;

    let correctAnswer =
        currentQuiz[currentQuestion].answer;

    optionButtons.forEach(btn => {
        btn.disabled = true;

        if (btn.innerText === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (selectedAnswer !== correctAnswer) {
        button.classList.add("wrong");
    }
    else {
        score++;
    }
}

function nextQuestion() {

    if (selectedAnswer === "") {
        alert("Please select an answer");
        return;
    }

    currentQuestion++;

    if (currentQuestion < currentQuiz.length) {
        loadQuestion();
    }
    else {
        showResult();
    }
}

function showResult() {

    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result-box").style.display = "block";

    document.getElementById("studentResult").innerText =
        "Student: " + studentName;

    document.getElementById("score").innerText =
        "Score: " + score + " / " + currentQuiz.length;
}