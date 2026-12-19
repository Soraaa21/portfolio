
// ========================================
// PROJECT INFORMATION
// ========================================

const projects = [
    {
        title: "Mobile Login & Dashboard",
        category: "Mobile",
        icon: "📱",
        image: "",
        description: "A mobile application featuring login, dashboard, profile, and logout navigation.",
        technologies: ["React Native", "JavaScript"],
        github: "",
        demo: ""
    },
    {
        title: "User Management System",
        category: "Web",
        icon: "💻",
        image: "",
        description: "A CRUD application for adding, viewing, updating, and deleting user records.",
        technologies: ["Next.js", "MySQL"],
        github: "",
        demo: ""
    },
    {
        title: "Secret Calculator",
        category: "Web",
        icon: "🧮",
        image: "",
        description: "A functional calculator with a hidden surprise triggered by a specific calculation.",
        technologies: ["HTML", "CSS", "PHP"],
        github: "",
        demo: ""
    },
    {
        title: "VLANet Management System",
        category: "Networking",
        icon: "🌐",
        image: "",
        description: "A network automation project for creating, viewing, updating, and deleting VLAN configurations.",
        technologies: ["Python", "YAML", "EVE-NG"],
        github: "https://github.com/Soraaa21/Networking_Project",
        demo: ""
    },
    {
        title: "Harvest House E-System",
        category: "Database",
        icon: "🗄️",
        image: "",
        description: "An academic database system exploring structured data and record management.",
        technologies: ["SQL", "Database Design"],
        github: "https://github.com/tsardkdkr/IM101-DavSam-Harvest-House?fbclid=IwY2xjawWTDllleHRuA2FlbQIxMABwZG9mBWJyaWQRMUpuTkpoSGVIYWpuNEw2YjVzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEf93Kd1xd6RYfx33cdxWK009auA1K-jAr_IVGr1bGnRNw9VqsAEAPqClTuoSg_aem_A09Z7O5PRSphYuoRQ0Gn6w",
        demo: ""
    },
    {
        title: "Motor Parts Inventory",
        category: "Desktop",
        icon: "⚙️",
        image: "",
        description: "A desktop application interface for managing motorcycle parts inventory.",
        technologies: ["Java", "Java Swing"],
        github: "",
        demo: ""
    },
    {
        title: "MotoRent System",
        category: "Desktop",
        icon: "🏍️",
        image: "",
        description: "A desktop application concept for managing motorcycle rentals.",
        technologies: ["Java", "Java Swing"],
        github: "",
        demo: ""
    },
    {
        title: "Traffic Light Simulation",
        category: "Hardware",
        icon: "🚦",
        image: "",
        description: "An Arduino-based traffic light simulation controlling two traffic lights at an intersection.",
        technologies: ["Arduino", "C++", "Tinkercad"],
        github: "",
        demo: ""
    }
];

// ========================================
// DISPLAY PROJECTS
// ========================================

const projectContainer = document.getElementById("projectContainer");

function displayProjects(category = "All") {

    projectContainer.innerHTML = "";

    const filteredProjects = projects.filter(function(project) {
        return category === "All" || project.category === category;
    });

    filteredProjects.forEach(function(project) {

        const projectIndex = projects.indexOf(project);

        const technologies = project.technologies.map(function(tech) {
            return `<span class="tag">${tech}</span>`;
        }).join("");

        const projectImage = project.image
            ? `<img src="${project.image}" alt="${project.title} screenshot">`
            : `<span aria-hidden="true">${project.icon}</span>`;

        const card = `
            <article class="project-card">

                <div class="project-image">
                    ${projectImage}
                </div>

                <div class="project-info">

                    <span class="project-category">
                        ${project.category} · Academic Project
                    </span>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="tags">
                        ${technologies}
                    </div>

                    <button
                        class="project-link"
                        onclick="openProject(${projectIndex})">
                        View Project Details
                    </button>

                </div>

            </article>
        `;

        projectContainer.innerHTML += card;
    });
}

// Show all projects when the website opens
displayProjects();

// ========================================
// PROJECT CATEGORY FILTER
// ========================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        displayProjects(category);
    });
});

// ========================================
// PROJECT DETAILS POPUP
// ========================================

const projectModal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");

function openProject(index) {

    const project = projects[index];

    const technologies = project.technologies.map(function(tech) {
        return `<span class="tag">${tech}</span>`;
    }).join("");

    const githubLink = project.github
        ? `<a href="${project.github}" target="_blank"
              rel="noopener noreferrer" class="btn primary">
              View Source Code
           </a>`
        : `<p>GitHub repository coming soon.</p>`;

    const demoLink = project.demo
        ? `<a href="${project.demo}" target="_blank"
              rel="noopener noreferrer" class="btn secondary">
              Live Demo
           </a>`
        : `<p>Live demo coming soon.</p>`;

    modalContent.innerHTML = `
        <p class="section-label">${project.category}</p>

        <h2>${project.title}</h2>

        <p>${project.description}</p>

        <h3>Technologies Used</h3>

        <div class="tags">${technologies}</div>

        <h3>Project Links</h3>

        ${githubLink}
        ${demoLink}
    `;

    projectModal.showModal();
}

closeModal.addEventListener("click", function() {
    projectModal.close();
});

projectModal.addEventListener("click", function(event) {
    if (event.target === projectModal) {
        projectModal.close();
    }
});

// ========================================
// DARK AND LIGHT MODE
// ========================================

const themeToggle = document.getElementById("themeToggle");

// Load the previously selected theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeToggle.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
        localStorage.setItem("portfolioTheme", "light");

    } else {

        themeToggle.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
        localStorage.setItem("portfolioTheme", "dark");

    }
});

// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after selecting a section
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });
});

// ========================================
// RESUME BUTTON
// ========================================

const resumeButton = document.getElementById("resumeButton");

resumeButton.addEventListener("click", function() {

    // Replace the alert after adding your resume PDF.
    alert("Resume coming soon!");

});

// ========================================
// CONTACT BUTTONS
// ========================================

const contactButtons = document.querySelectorAll("[data-contact]");
const contactMessage = document.getElementById("contactMessage");

contactButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const platform = button.dataset.contact;

        contactMessage.textContent =
            platform + " link coming soon.";

    });

});

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08
    });

    sections.forEach(function(section) {

        section.classList.add("reveal");
        observer.observe(section);

    });

}
