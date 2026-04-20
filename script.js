document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. LOGIN LOGIC (Simulated Frontend Authentication)
    // ==========================================
    const loginForm = document.getElementById("loginForm");
    
    if (loginForm) {
        // If already logged in, skip to dashboard
        if (localStorage.getItem("loggedInUser")) {
            window.location.href = "dashboard.html";
        }

        loginForm.addEventListener("submit", function(event) {
            event.preventDefault(); 
            
            const usnInput = document.getElementById("usn").value.trim().toUpperCase();
            const passwordInput = document.getElementById("password").value;
            const errorMsg = document.getElementById("error-msg");

            // Simulate server thinking time
            errorMsg.innerText = "Authenticating...";
            errorMsg.style.color = "blue";

            setTimeout(() => {
                // Hardcoded secure validation (Simulating Database check)
                if (usnInput === "3PD22CS040" && passwordInput === "19062004") {
                    
                    // Create secure session
                    const sessionData = { usn: usnInput, name: "Madhusudhan" };
                    localStorage.setItem("loggedInUser", JSON.stringify(sessionData));
                    
                    // Redirect to dashboard
                    window.location.href = "dashboard.html"; 
                } else {
                    errorMsg.style.color = "red";
                    errorMsg.innerText = "❌ Incorrect password or USN.";
                }
            }, 800); // 800ms delay to make it look realistic
        });
    }

    // ==========================================
    // 2. DASHBOARD LOGIC
    // ==========================================
    const dashboardContainer = document.querySelector(".dashboard-container");
    
    if (dashboardContainer) {
        // Security check: Kick user out if not logged in
        const sessionString = localStorage.getItem("loggedInUser");
        if (!sessionString) {
            window.location.href = "index.html"; 
            return; 
        }

        // Welcome the user
        const currentUser = JSON.parse(sessionString);
        document.getElementById("student-name").innerText = `Welcome, ${currentUser.name}`;

        // Handle Logout
        document.getElementById("logout-btn").addEventListener("click", () => {
            localStorage.removeItem("loggedInUser"); 
            window.location.href = "index.html"; 
        });

        // Populate Table Data dynamically
        const tableBody = document.getElementById("application-table-body");
        const drivesContainer = document.getElementById("drives-container");

        function addRowToTable(company, role, date, status, badgeClass) {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${company}</td>
                <td>${role}</td>
                <td>${date}</td>
                <td><span class="badge ${badgeClass}">${status}</span></td>
            `;
            tableBody.appendChild(row);
        }

        // Load dummy data
        addRowToTable("TCS", "Java Developer", "12-Apr-2026", "Pending", "pending");
        addRowToTable("Infosys", "Full Stack Intern", "10-Apr-2026", "Under Review", "review");

        // Load Available Drives
        const drives = [
            { company: "Wipro", role: "Backend Trainee" },
            { company: "Accenture", role: "UI Developer" }
        ];

        drives.forEach(drive => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h4>${drive.company}</h4>
                <p>${drive.role}</p>
                <button class="btn-apply" data-company="${drive.company}" data-role="${drive.role}">Apply Now</button>
            `;
            drivesContainer.appendChild(card);
        });

        // Make "Apply" buttons interactive
        document.querySelectorAll(".btn-apply").forEach(button => {
            button.addEventListener("click", function() {
                const comp = this.getAttribute("data-company");
                const r = this.getAttribute("data-role");
                const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
                
                // Add to table instantly
                addRowToTable(comp, r, today, "Applied Just Now", "selected");
                
                // Change button state
                this.innerText = "Applied";
                this.disabled = true;
            });
        });
    }
});