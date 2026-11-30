document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. CURRENT DATE
    // =====================================

    const currentDate = document.getElementById("currentDate");

    if (currentDate) {
        const today = new Date();

        currentDate.textContent = today.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }


    // =====================================
    // 2. MOBILE SIDEBAR
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("active");
        });

        document.addEventListener("click", function (event) {
            if (
                sidebar.classList.contains("active") &&
                !sidebar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                sidebar.classList.remove("active");
            }
        });

        sidebar.querySelectorAll(".nav-link").forEach(function (link) {
            link.addEventListener("click", function () {
                sidebar.classList.remove("active");
            });
        });
    }


    // =====================================
    // 3. THEME SELECTOR
    // =====================================

    const themeSelect = document.getElementById("themeSelect");

    function applyTheme(theme) {
        const prefersDark = window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;

        const darkMode = theme === "dark" ||
            (theme === "system" && prefersDark);

        document.body.classList.toggle("dark", darkMode);
    }

    if (themeSelect) {
        const savedTheme = localStorage.getItem("dementiaCareTheme") || "light";

        themeSelect.value = savedTheme;
        applyTheme(savedTheme);

        themeSelect.addEventListener("change", function () {
            const selectedTheme = themeSelect.value;

            localStorage.setItem("dementiaCareTheme", selectedTheme);
            applyTheme(selectedTheme);
        });

        // Update theme when system appearance changes.
        if (window.matchMedia) {
            const systemTheme = window.matchMedia(
                "(prefers-color-scheme: dark)"
            );

            systemTheme.addEventListener("change", function () {
                const selectedTheme =
                    localStorage.getItem("dementiaCareTheme") || "light";

                if (selectedTheme === "system") {
                    applyTheme("system");
                }
            });
        }
    }


    // =====================================
    // 4. DAILY ACTIVITIES
    // =====================================

    const activityList = document.getElementById("activityList");
    const addActivityBtn = document.getElementById("addActivity");

    const activityCount = document.getElementById("activityCount");
    const activityProgress = document.getElementById("activityProgress");

    function updateActivityProgress() {
        if (!activityList) return;

        const buttons = activityList.querySelectorAll(".complete-btn");
        const completed = activityList.querySelectorAll(
            ".complete-btn.done"
        ).length;

        const total = buttons.length;

        if (activityCount) {
            activityCount.textContent = `${completed}/${total}`;
        }

        if (activityProgress) {
            const percentage = total > 0
                ? (completed / total) * 100
                : 0;

            activityProgress.style.width = percentage + "%";
        }
    }

    if (activityList) {
        activityList.addEventListener("click", function (event) {
            const button = event.target.closest(".complete-btn");

            if (!button) return;

            button.classList.toggle("done");

            if (button.classList.contains("done")) {
                button.textContent = "Completed";
            } else {
                button.textContent = "Complete";
            }

            updateActivityProgress();
        });
    }

    if (addActivityBtn && activityList) {
        addActivityBtn.addEventListener("click", function () {
            const activityName = prompt("Enter activity name:");

            if (!activityName || !activityName.trim()) return;

            const activityTime = prompt("Enter activity time:");

            if (!activityTime || !activityTime.trim()) return;

            const activityItem = document.createElement("div");
            activityItem.className = "activity-item";

            const icon = document.createElement("div");
            icon.className = "activity-icon blue";
            icon.textContent = "★";

            const info = document.createElement("div");
            info.className = "activity-info";

            const title = document.createElement("strong");
            title.textContent = activityName.trim();

            const time = document.createElement("span");
            time.textContent = activityTime.trim();

            const button = document.createElement("button");
            button.className = "complete-btn";
            button.type = "button";
            button.textContent = "Complete";

            info.appendChild(title);
            info.appendChild(time);

            activityItem.appendChild(icon);
            activityItem.appendChild(info);
            activityItem.appendChild(button);

            activityList.appendChild(activityItem);

            updateActivityProgress();
        });
    }

    updateActivityProgress();


    // =====================================
    // 5. MEDICATION REMINDERS
    // =====================================

    const medicationList = document.getElementById("medicationList");

    const medicationCount = document.getElementById("medicationCount");
    const medicationProgress = document.getElementById(
        "medicationProgress"
    );

    function updateMedicationProgress() {
        if (!medicationList) return;

        const buttons = medicationList.querySelectorAll(".taken-btn");

        const completed = medicationList.querySelectorAll(
            ".taken-btn.done"
        ).length;

        const total = buttons.length;

        if (medicationCount) {
            medicationCount.textContent = `${completed}/${total}`;
        }

        if (medicationProgress) {
            const percentage = total > 0
                ? (completed / total) * 100
                : 0;

            medicationProgress.style.width = percentage + "%";
        }
    }

    if (medicationList) {
        medicationList.addEventListener("click", function (event) {
            const button = event.target.closest(".taken-btn");

            if (!button) return;

            if (button.classList.contains("done")) {
                button.classList.remove("done");
                button.textContent = "Mark Taken";
            } else {
                button.classList.add("done");
                button.textContent = "Taken ✓";
            }

            updateMedicationProgress();
        });
    }

    updateMedicationProgress();


    // =====================================
    // 6. ADD APPOINTMENT
    // =====================================

    const addAppointmentBtn = document.getElementById("addAppointment");

    const appointmentsSection = document.getElementById("appointments");

    if (addAppointmentBtn && appointmentsSection) {
        addAppointmentBtn.addEventListener("click", function () {
            const appointmentName = prompt(
                "Enter appointment name:"
            );

            if (!appointmentName || !appointmentName.trim()) return;

            const appointmentDate = prompt(
                "Enter appointment date (DD):"
            );

            if (!appointmentDate || !appointmentDate.trim()) return;

            const appointmentMonth = prompt(
                "Enter month (e.g. NOV):"
            );

            if (!appointmentMonth || !appointmentMonth.trim()) return;

            const appointmentTime = prompt(
                "Enter appointment time and location:"
            );

            if (!appointmentTime || !appointmentTime.trim()) return;

            const appointmentItem = document.createElement("div");
            appointmentItem.className = "appointment-item";

            const dateBox = document.createElement("div");
            dateBox.className = "appointment-date";

            const day = document.createElement("strong");
            day.textContent = appointmentDate.trim();

            const month = document.createElement("span");
            month.textContent = appointmentMonth.trim().toUpperCase();

            dateBox.appendChild(day);
            dateBox.appendChild(month);

            const info = document.createElement("div");
            info.className = "appointment-info";

            const title = document.createElement("strong");
            title.textContent = appointmentName.trim();

            const details = document.createElement("span");
            details.textContent = appointmentTime.trim();

            info.appendChild(title);
            info.appendChild(details);

            appointmentItem.appendChild(dateBox);
            appointmentItem.appendChild(info);

            appointmentsSection.appendChild(appointmentItem);
        });
    }


    // =====================================
    // 7. MEMORY JOURNAL
    // =====================================

    const journalEntry = document.getElementById("journalEntry");
    const saveJournalBtn = document.getElementById("saveJournal");

    const journalStatus = document.getElementById("journalStatus");
    const journalEntries = document.getElementById("journalEntries");

    function loadJournalEntries() {
        if (!journalEntries) return;

        const savedEntries = JSON.parse(
            localStorage.getItem("dementiaCareJournal") || "[]"
        );

        journalEntries.innerHTML = "";

        savedEntries.forEach(function (entry) {
            displayJournalEntry(entry);
        });
    }

    function displayJournalEntry(entry) {
        if (!journalEntries) return;

        const entryBox = document.createElement("div");
        entryBox.className = "journal-entry";

        const date = document.createElement("small");
        date.textContent = entry.date;

        const text = document.createElement("p");
        text.textContent = entry.text;

        entryBox.appendChild(date);
        entryBox.appendChild(text);

        journalEntries.prepend(entryBox);
    }

    if (saveJournalBtn && journalEntry) {
        saveJournalBtn.addEventListener("click", function () {
            const text = journalEntry.value.trim();

            if (!text) {
                alert("Please write something before saving.");
                return;
            }

            const savedEntries = JSON.parse(
                localStorage.getItem("dementiaCareJournal") || "[]"
            );

            const newEntry = {
                text: text,
                date: new Date().toLocaleString()
            };

            savedEntries.unshift(newEntry);

            localStorage.setItem(
                "dementiaCareJournal",
                JSON.stringify(savedEntries)
            );

            displayJournalEntry(newEntry);

            journalEntry.value = "";

            if (journalStatus) {
                journalStatus.textContent = "Entry saved successfully ✓";
            }
        });
    }

    loadJournalEntries();


    // =====================================
    // 8. WEEKLY PROGRESS CHART
    // =====================================

    const chartCanvas = document.getElementById("progressChart");

    if (chartCanvas && typeof Chart !== "undefined") {
        const savedChart = localStorage.getItem(
            "dementiaCareWeeklyProgress"
        );

        const chartData = savedChart
            ? JSON.parse(savedChart)
            : [2, 3, 2, 4, 3, 4, 3];

        new Chart(chartCanvas, {
            type: "line",

            data: {
                labels: [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri",
                    "Sat",
                    "Sun"
                ],

                datasets: [{
                    label: "Completed Activities",
                    data: chartData,
                    borderColor: "#20a69a",
                    backgroundColor: "rgba(32, 166, 154, 0.12)",
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: "#20a69a"
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }


    // =====================================
    // 9. LOGOUT CONFIRMATION POPUP
    // =====================================

    const logoutBtn = document.getElementById("logoutBtn");
    const logoutModal = document.getElementById("logoutModal");

    const cancelLogout = document.getElementById("cancelLogout");
    const confirmLogout = document.getElementById("confirmLogout");

    function openLogoutModal(event) {
        event.preventDefault();

        if (!logoutModal) {
            const shouldLogout = confirm(
                "Are you sure you want to log out?"
            );

            if (shouldLogout) {
                window.location.href = "login.html";
            }

            return;
        }

        logoutModal.classList.add("show");
        logoutModal.setAttribute("aria-hidden", "false");

        if (cancelLogout) {
            cancelLogout.focus();
        }
    }

    function closeLogoutModal() {
        if (!logoutModal) return;

        logoutModal.classList.remove("show");
        logoutModal.setAttribute("aria-hidden", "true");

        if (logoutBtn) {
            logoutBtn.focus();
        }
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", openLogoutModal);
    }

    if (cancelLogout) {
        cancelLogout.addEventListener("click", closeLogoutModal);
    }

    if (confirmLogout) {
        confirmLogout.addEventListener("click", function () {
            window.location.href = "login.html";
        });
    }

    if (logoutModal) {
        logoutModal.addEventListener("click", function (event) {
            if (event.target === logoutModal) {
                closeLogoutModal();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            logoutModal &&
            logoutModal.classList.contains("show")
        ) {
            closeLogoutModal();
        }
    });


    // =====================================
    // 10. NOTIFICATION BUTTON
    // =====================================

    const notificationBtn = document.querySelector(".icon-button");

    if (notificationBtn) {
        notificationBtn.addEventListener("click", function () {
            alert("You are all caught up!");
        });
    }

});