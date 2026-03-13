function toggleDetails(card) {
    const details = card.querySelector('.details');
    details.style.display = details.style.display === 'none' ? 'block' : 'none';
}
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault(); // prevent default form submission

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }

    // Simple email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Thank you, " + name + "! Your message has been sent.");
    document.getElementById("contactForm").reset();
});

document.getElementById("darkToggle").addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    // Change button text/icon
    if (document.body.classList.contains("dark-mode")) {
        this.textContent = "☀️ Light Mode";
    } else {
        this.textContent = "🌙 Dark Mode";
    }
});


// Glow Effect
document.getElementById("darkToggle").addEventListener("click", function () {
    this.classList.add("glow");
    setTimeout(() => this.classList.remove("glow"), 500);
});

const themeSwitcher = document.getElementById("themeSelect");

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "default";
document.body.className = savedTheme;
themeSwitcher.value = savedTheme;

themeSwitcher.addEventListener("change", function () {
    document.body.className = this.value;
    localStorage.setItem("theme", this.value);
});

// all animations

const animatedSections = document.querySelectorAll('.fade-in, .slide-left, .slide-right, .zoom-in');
const projectSection = document.getElementById("projects");
const projectCards = projectSection ? projectSection.querySelectorAll(".project") : [];
const skillsSection = document.getElementById("skills");
const skillBars = skillsSection ? skillsSection.querySelectorAll(".skill-bar-fill") : [];
let hasAnimatedProjects = false;
let hasAnimatedSkills = false;

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        if (entry.target.id === "projects" && !hasAnimatedProjects) {
            hasAnimatedProjects = true;

            setTimeout(() => {
                projectCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add("project-visible");
                    }, index * 180);
                });
            }, 450);
        }

        if (entry.target.id === "skills" && !hasAnimatedSkills) {
            hasAnimatedSkills = true;

            skillBars.forEach((bar, index) => {
                const level = bar.getAttribute("data-level");

                setTimeout(() => {
                    bar.style.width = level + "%";
                    bar.setAttribute("aria-valuenow", level);
                }, index * 90);
            });
        }

        observer.unobserve(entry.target);
    });
}, appearOptions);

animatedSections.forEach(section => {
    appearOnScroll.observe(section);
});


// filter buttons
const filterButtons = document.querySelectorAll('#filters button');
const projects = document.querySelectorAll('.project');
const filterHideDuration = 250;

function showProject(project) {
    clearTimeout(project.filterTimer);
    project.classList.remove('hidden-layout');

    requestAnimationFrame(() => {
        project.classList.remove('hide');
        project.classList.add('project-visible');
    });
}

function hideProject(project) {
    clearTimeout(project.filterTimer);
    project.classList.add('hide');

    project.filterTimer = setTimeout(() => {
        if (project.classList.contains('hide')) {
            project.classList.add('hidden-layout');
        }
    }, filterHideDuration);
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');

        projects.forEach(project => {
            if (filter === 'all' || project.getAttribute('data-category') === filter) {
                showProject(project);
            } else {
                hideProject(project);
            }
        });
    });
});



const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

const options = {
    threshold: 0.6 // section is considered active when 60% visible
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href").substring(1) === entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, options);

sections.forEach(section => {
    observer.observe(section);
});


const backToTopBtn = document.getElementById("backToTop");

// Show button when scrolled down
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

// Smooth scroll to top
backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.getElementById("progressBar").style.width = scrollPercent + "%";
});