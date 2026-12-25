
const menuItems = document.querySelectorAll(".sidebar li");

const pageTitle = document.getElementById("page-title");
const pageContent = document.getElementById("page-content");

// Website Pages

const pages = {

    dashboard: {
        title: "Student Dashboard",
        content: `
            <div class="welcome">
                <h1>Welcome to CampusConnect! 👋</h1>
                <p>Your complete college academic information portal.</p>
            </div>

            <h2>Explore Your Academic Portal</h2>

            <div class="cards">
                <div class="card">
                    <h3>🏫 College Information</h3>
                    <p>Explore college details, departments and faculty.</p>
                </div>

                <div class="card">
                    <h3>📝 Assessments</h3>
                    <p>Check assignments and assessment details.</p>
                </div>

                <div class="card">
                    <h3>📚 Previous Year Papers</h3>
                    <p>Access previous year question papers.</p>
                </div>

                <div class="card">
                    <h3>📖 Study Materials</h3>
                    <p>Find notes and study resources.</p>
                </div>
            </div>
        `
    },

    college: {
        title: "College Information",
        content: `
            <div class="content-section">
                <h2>About Our College</h2>
                <p class="section-description">
                    Welcome to our college information portal.
                </p>

                <div class="cards">
                    <div class="card">
                        <h3>🏫 About College</h3>
                        <p>College history, vision and mission.</p>
                    </div>

                    <div class="card">
                        <h3>🎓 Courses</h3>
                        <p>BCA, BBA, B.Com and other courses.</p>
                    </div>

                    <div class="card">
                        <h3>📚 Departments</h3>
                        <p>Explore academic departments.</p>
                    </div>

                    <div class="card">
                        <h3>👨‍🏫 Faculty</h3>
                        <p>Information about teachers and faculty.</p>
                    </div>

                    <div class="card">
                        <h3>💻 Facilities</h3>
                        <p>Library, computer labs and sports.</p>
                    </div>

                    <div class="card">
                        <h3>📞 Contact</h3>
                        <p>College address and contact details.</p>
                    </div>
                </div>
            </div>
        `
    },

    assessments: {
        title: "Student Assessments",
        content: `
            <div class="content-section">
                <h2>My Assessments</h2>
                <p class="section-description">
                    Check your assignments and assessment details.
                </p>

                <div class="cards">

                    <div class="card">
                        <h3>Web Development</h3>
                        <p>Assignment: HTML and CSS Project</p>
                        <p>Last Date: 30 January 2027</p>
                        <span class="status pending">Pending</span>
                    </div>

                    <div class="card">
                        <h3>Computer Networks</h3>
                        <p>Assignment: Network Fundamentals</p>
                        <p>Last Date: 15 January 2027</p>
                        <span class="status completed">Completed</span>
                    </div>

                    <div class="card">
                        <h3>Database Management</h3>
                        <p>Assignment: SQL Queries</p>
                        <p>Last Date: 25 January 2027</p>
                        <span class="status pending">Pending</span>
                    </div>

                </div>
            </div>
        `
    },

    papers: {
        title: "Previous Year Papers",
        content: `
            <div class="content-section">

                <h2>Previous Year Question Papers</h2>
                <p class="section-description">
                    Find and download your previous year papers.
                </p>

                <div class="filter-box">

                    <div>
                        <label>Course</label>
                        <select id="course">
                            <option value="">Select Course</option>
                            <option value="BCA">BCA</option>
                            <option value="BBA">BBA</option>
                            <option value="BCom">B.Com</option>
                        </select>
                    </div>

                    <div>
                        <label>Semester</label>
                        <select id="semester">
                            <option value="">Select Semester</option>
                            <option value="1">Semester 1</option>
                            <option value="2">Semester 2</option>
                            <option value="3">Semester 3</option>
                            <option value="4">Semester 4</option>
                            <option value="5">Semester 5</option>
                            <option value="6">Semester 6</option>
                        </select>
                    </div>

                    <button onclick="searchPapers()">Search Papers</button>

                </div>
                <div>
    <label>Subject</label>
    <select id="subject">
        <option value="">All Subjects</option>
        <option value="Computer Fundamentals">Computer Fundamentals</option>
        <option value="Mathematics">Mathematics</option>
        <option value="DBMS">DBMS</option>
    </select>
</div>

                <div id="paper-results">
                    <p>Select course and semester to find papers.</p>
                </div>

            </div>
        `
    },

    materials: {
        title: "Study Materials",
        content: `
            <div class="content-section">

                <h2>Study Materials</h2>
                <input
    type="text"
    id="materialSearch"
    class="search-box"
    placeholder="Search study materials..."
    oninput="filterMaterials()"
>
                <p class="section-description">
                    Access your subject-wise learning resources.
                </p>

                <div class="cards">

                    <div class="card">
                        <h3>HTML Notes</h3>
                        <p>Learn HTML basics and web structure.</p>
                        <span class="material-tag">Web Development</span>
                    </div>

                    <div class="card">
                        <h3>CSS Notes</h3>
                        <p>Learn styling and responsive design.</p>
                        <span class="material-tag">Web Development</span>
                    </div>

                    <div class="card">
                        <h3>JavaScript Notes</h3>
                        <p>Learn programming and DOM concepts.</p>
                        <span class="material-tag">Programming</span>
                    </div>

                    <div class="card">
                        <h3>DBMS Notes</h3>
                        <p>Learn database concepts and SQL.</p>
                        <span class="material-tag">Database</span>
                    </div>

                </div>
            </div>
        `
    },

    notices: {
        title: "College Notices",
        content: `
            <div class="content-section">

                <h2>Latest Announcements</h2>

                <div class="notice-item">
                    <h3>📢 Examination Notice</h3>
                    <p>Semester examination schedule will be announced soon.</p>
                    <small>25 December 2026</small>
                </div>

                <div class="notice-item">
                    <h3>📢 Assignment Notice</h3>
                    <p>Students should submit assignments before the deadline.</p>
                    <small>20 December 2026</small>
                </div>

                <div class="notice-item">
                    <h3>📢 Holiday Notice</h3>
                    <p>Check the academic calendar for holiday updates.</p>
                    <small>15 December 2026</small>
                </div>

            </div>
        `
    }

};

// Navigation Function

function showPage(pageName) {

    if (!pages[pageName]) return;

    pageTitle.textContent = pages[pageName].title;
    pageContent.innerHTML = pages[pageName].content;

    menuItems.forEach(function(item) {

        item.classList.remove("active");

        if (item.dataset.page === pageName) {
            item.classList.add("active");
        }

    });
}

// Sidebar Click Events

menuItems.forEach(function(item) {

    item.addEventListener("click", function() {

        showPage(item.dataset.page);

    });

});

// Previous Year Paper Search
function searchPapers() {

    const course = document.getElementById("course").value;
    const semester = document.getElementById("semester").value;
    const subject = document.getElementById("subject").value;

    const results = document.getElementById("paper-results");

    if (!course || !semester) {
        results.innerHTML = "<p>Please select course and semester.</p>";
        return;
    }

    const papers = [
        {subject: "Computer Fundamentals", year: 2025},
        {subject: "Mathematics", year: 2024},
        {subject: "DBMS", year: 2023}
    ];

    const filtered = papers.filter(paper =>
        !subject || paper.subject === subject
    );
if (filtered.length === 0) {
    results.innerHTML = `
        <div class="empty-message">
            <h3>📂 No Papers Found</h3>
            <p>Try selecting another subject or semester.</p>
        </div>
    `;
    return;
}
    
    

    results.innerHTML = filtered.map(paper => `
        <div class="paper-card">
            <h3>${course} - Semester ${semester}</h3>
            <p>Subject: ${paper.subject}</p>
            <p>Year: ${paper.year}</p>
            <span>PDF coming soon</span>
        </div>
    `).join("");
}

    

// Load Dashboard

showPage("dashboard");
function searchContent() {

    const searchInput = document
        .getElementById("globalSearch")
        .value.toLowerCase();

    const cards = document.querySelectorAll(
        "#page-content .card"
    );

    let found = 0;

    cards.forEach(function(card) {

        const content = card.innerText.toLowerCase();

        if (content.includes(searchInput)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    if (searchInput === "") {
        cards.forEach(card => card.style.display = "block");
    }

}
console.log("CampusConnect loaded successfully!");
function filterMaterials() {

    const input = document
        .getElementById("materialSearch")
        .value.toLowerCase();

    const cards = document.querySelectorAll(
        "#page-content .card"
    );

    cards.forEach(card => {
        card.style.display =
            card.innerText.toLowerCase().includes(input)
            ? "block"
            : "none";
    });
}
// Dark Mode Toggle

function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("darkModeBtn");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Dark Mode";
    }

}

        
