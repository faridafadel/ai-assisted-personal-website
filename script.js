const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const modeToggle = document.getElementById("modeToggle");
const quickBio = document.getElementById("quickBio");
const showBioBtn = document.getElementById("showBioBtn");
const skillsList = document.getElementById("skillsList");
const addSkillBtn = document.getElementById("addSkill");
const contactForm = document.getElementById("contactForm");
const typingText = document.getElementById("typingText");

const projects = [
    {
        title: "Student Analytics Dashboard",
        description: "Interactive dashboard prototype for visualizing student retention and academic trends.",
        tags: ["Power BI", "Data", "UX"]
    },
    {
        title: "Career Fair Event Hub",
        description: "Landing page and signup experience for university career events with filtering and reminders.",
        tags: ["JavaScript", "HTML/CSS", "Operations"]
    },
    {
        title: "MySQL Practice Database",
        description: "Designed relational schema with ERD and sample queries for business reporting.",
        tags: ["MySQL", "SQL", "Systems"]
    }
];

async function getQuote() {
    quoteText.textContent = "Fetching inspiration...";
    quoteAuthor.textContent = "";

    const fallbackQuotes = [
        { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
        { content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
        { content: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
        { content: "Identify your problems, but give your power and energy to solutions.", author: "Tony Robbins" }
    ];

    try {
        const response = await fetch(
            "https://api.allorigins.win/get?url=" + encodeURIComponent("https://zenquotes.io/api/random")
        );
        if (!response.ok) throw new Error("API response was not ok");

        const wrapper = await response.json();
        const data = JSON.parse(wrapper.contents);

        if (data && data[0]) {
            quoteText.textContent = `"${data[0].q}"`;
            quoteAuthor.textContent = `- ${data[0].a}`;
            return;
        }
        throw new Error("API data format unexpected");
    } catch (error) {
        const randomIndex = Math.floor(Math.random() * fallbackQuotes.length);
        const backupQuote = fallbackQuotes[randomIndex];
        quoteText.textContent = `"${backupQuote.content}"`;
        quoteAuthor.textContent = `- ${backupQuote.author} (Offline Mode)`;
        console.warn("Quote API failed, fallback used.", error);
    }
}

function renderProjects() {
    const container = document.getElementById("projectsGrid");
    container.innerHTML = "";

    projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card";
        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">
                ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
        `;
        container.appendChild(card);
    });
}

function animateSkillBars() {
    document.querySelectorAll(".skill-fill").forEach((fill) => {
        const level = fill.dataset.level || "70";
        fill.style.width = `${level}%`;
    });
}

function animateCounters() {
    document.querySelectorAll(".highlight-number").forEach((counter) => {
        const target = Number(counter.dataset.target);
        let value = 0;
        const step = Math.max(1, Math.ceil(target / 40));

        const interval = setInterval(() => {
            value += step;
            if (value >= target) {
                value = target;
                clearInterval(interval);
            }
            counter.textContent = value;
        }, 30);
    });
}

function setupSkillFilters() {
    const chips = document.querySelectorAll("#skillFilters .chip");
    const skills = document.querySelectorAll("#skillsList .skill-bar-item");

    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            chips.forEach((btn) => btn.classList.remove("active"));
            chip.classList.add("active");

            const filter = chip.dataset.filter;
            skills.forEach((skill) => {
                const category = skill.dataset.category || "dev";
                const shouldShow = filter === "all" || category === filter;
                skill.classList.toggle("hidden-skill", !shouldShow);
            });
        });
    });
}

function setupExperienceToggles() {
    document.querySelectorAll(".exp-item").forEach((item) => {
        const toggle = item.querySelector(".details-toggle");
        item.classList.add("collapsed");
        toggle.addEventListener("click", () => {
            item.classList.toggle("collapsed");
            toggle.textContent = item.classList.contains("collapsed") ? "Show details" : "Hide details";
        });
    });
}

function setupRevealOnScroll() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.2 }
    );

    document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
}

function startTypingEffect() {
    const text = "Data-driven problem solver blending business and technology.";
    let index = 0;
    const timer = setInterval(() => {
        typingText.textContent = text.slice(0, index);
        index += 1;
        if (index > text.length) clearInterval(timer);
    }, 35);
}

modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

showBioBtn.addEventListener("click", () => {
    quickBio.classList.toggle("hidden");
    showBioBtn.textContent = quickBio.classList.contains("hidden") ? "Show Quick Bio" : "Hide Quick Bio";
});

addSkillBtn.addEventListener("click", () => {
    const input = document.getElementById("newSkill");
    const value = input.value.trim();
    if (!value) return;

    const skill = document.createElement("article");
    skill.className = "skill-bar-item";
    skill.dataset.category = "dev";
    skill.innerHTML = `
        <div class="skill-top">
            <span>${value}</span><span>70%</span>
        </div>
        <div class="skill-track"><span class="skill-fill" data-level="70"></span></div>
    `;
    skillsList.appendChild(skill);
    animateSkillBars();
    input.value = "";
});

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("formMessage");
    msg.textContent = "Message sent successfully!";
    msg.style.color = "green";
    contactForm.reset();
});

window.addEventListener("DOMContentLoaded", () => {
    getQuote();
    renderProjects();
    animateCounters();
    animateSkillBars();
    setupSkillFilters();
    setupExperienceToggles();
    setupRevealOnScroll();
    startTypingEffect();
});

newQuoteBtn.addEventListener("click", getQuote);