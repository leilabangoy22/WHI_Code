const EMAILJS_PUBLIC_KEY = "iXx2FZJc4ckQLFkRW";
const EMAILJS_SERVICE_ID = "service_3hrzc1w";
const EMAILJS_TEMPLATE_ID = "template_61q5pka";

// Initialize EmailJS
if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("active");

        const isOpen = mainNav.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Footer Year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Project Gallery
const projectGrid = document.getElementById("projectGrid");

const projects = [
    {
        title: "Kitchen Renovation",
        category: "kitchen",
        image: "whi-pic1"
    },
    {
        title: "Modern Kitchen",
        category: "kitchen",
        image: "whi-pic2"
    },
    {
        title: "Bathroom Renovation",
        category: "bathroom",
        image: "whi-pic3"
    },
    {
        title: "Modern Bathroom",
        category: "bathroom",
        image: "whi-pic4"
    },
    {
        title: "Basement Finishing",
        category: "basement",
        image: "whi-pic5"
    },
    {
        title: "Finished Basement",
        category: "basement",
        image: "whi-pic6"
    },
    {
        title: "Home Renovation",
        category: "renovation",
        image: "whi-pic7"
    },
    {
        title: "Interior Renovation",
        category: "renovation",
        image: "whi-pic8"
    },
    {
        title: "Flooring Project",
        category: "flooring",
        image: "whi-pic9"
    },
    {
        title: "Interior Finishing",
        category: "renovation",
        image: "whi-pic10"
    },
    {
        title: "Home Improvement",
        category: "renovation",
        image: "whi-pic11"
    },
    {
        title: "Foundation Work",
        category: "construction",
        image: "whi-pic12"
    },
    {
        title: "Construction Project",
        category: "construction",
        image: "whi-pic13"
    },
    {
        title: "Home Addition",
        category: "renovation",
        image: "whi-pic14"
    },
    {
        title: "Completed Renovation",
        category: "renovation",
        image: "whi-pic15"
    }
];

// Generate possible image paths.
// Supports files such as:
// images/whi-pic1.jpg
// images/whi pic1.jpg
// whi-pic1.jpg
// whi pic1.jpg
function getImageCandidates(imageName) {
    const number = imageName.replace("whi-pic", "");
    const names = [
        `whi-pic${number}`,
        `whi pic${number}`,
        `whi_pic${number}`
    ];

    const extensions = ["jpg", "jpeg", "png", "webp"];
    const paths = [];

    names.forEach((name) => {
        extensions.forEach((extension) => {
            paths.push(`images/${name}.${extension}`);
            paths.push(`${name}.${extension}`);
        });
    });

    return paths;
}

function createProjectCard(project, index) {
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.category = project.category;

    const image = document.createElement("img");
    image.src = getImageCandidates(project.image)[0];
    image.alt = project.title;
    image.loading = "lazy";

    const candidates = getImageCandidates(project.image);
    let candidateIndex = 0;

    image.addEventListener("error", () => {
        candidateIndex++;

        if (candidateIndex < candidates.length) {
            image.src = candidates[candidateIndex];
        } else {
            image.onerror = null;
            image.alt = `${project.title} image unavailable`;
            image.style.display = "none";
            card.classList.add("image-unavailable");
        }
    });

    const info = document.createElement("div");
    info.className = "project-info";

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const category = document.createElement("p");
    category.className = "project-category";
    category.textContent = project.category.replace(/^\w/, (letter) =>
        letter.toUpperCase()
    );

    info.appendChild(heading);
    info.appendChild(category);

    card.appendChild(image);
    card.appendChild(info);

    card.addEventListener("click", () => {
        openLightbox(index);
    });

    card.style.cursor = "pointer";

    return card;
}

function renderProjects(filter = "all") {
    if (!projectGrid) {
        return;
    }

    projectGrid.innerHTML = "";

    projects.forEach((project, index) => {
        if (filter !== "all" && project.category !== filter) {
            return;
        }

        const card = createProjectCard(project, index);
        projectGrid.appendChild(card);
    });
}

renderProjects();

// Gallery Filters
const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const filter = button.dataset.filter || "all";
        renderProjects(filter);
    });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCount = document.getElementById("lightboxCount");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentProjectIndex = 0;

function openLightbox(index) {
    if (!lightbox || !lightboxImage) {
        return;
    }

    currentProjectIndex = index;
    updateLightbox();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    if (!lightbox) {
        return;
    }

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function updateLightbox() {
    if (!lightboxImage || !projects.length) {
        return;
    }

    const project = projects[currentProjectIndex];
    const candidates = getImageCandidates(project.image);

    lightboxImage.onerror = null;
    lightboxImage.src = candidates[0];
    lightboxImage.alt = project.title;

    let candidateIndex = 0;

    lightboxImage.onerror = () => {
        candidateIndex++;

        if (candidateIndex < candidates.length) {
            lightboxImage.src = candidates[candidateIndex];
        } else {
            lightboxImage.onerror = null;
        }
    };

    if (lightboxTitle) {
        lightboxTitle.textContent = project.title;
    }

    if (lightboxCount) {
        lightboxCount.textContent =
            `${currentProjectIndex + 1} / ${projects.length}`;
    }
}

function showPreviousProject() {
    currentProjectIndex =
        (currentProjectIndex - 1 + projects.length) % projects.length;

    updateLightbox();
}

function showNextProject() {
    currentProjectIndex =
        (currentProjectIndex + 1) % projects.length;

    updateLightbox();
}

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", showPreviousProject);
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", showNextProject);
}

if (lightbox) {
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (!lightbox || !lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowLeft") {
        showPreviousProject();
    }

    if (event.key === "ArrowRight") {
        showNextProject();
    }
});

// Quote Request Form - EmailJS
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function showFormStatus(message, type) {
    if (!formStatus) {
        return;
    }

    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.setAttribute("role", "status");
}

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (typeof emailjs === "undefined") {
            showFormStatus(
                "Email service could not load. Please refresh the page and try again.",
                "error"
            );
            return;
        }

        if (
            !EMAILJS_PUBLIC_KEY ||
            !EMAILJS_SERVICE_ID ||
            !EMAILJS_TEMPLATE_ID ||
            EMAILJS_TEMPLATE_ID === "YOUR_ACTUAL_TEMPLATE_ID"
        ) {
            showFormStatus(
                "Email service is not configured yet. Please check your EmailJS settings.",
                "error"
            );
            return;
        }

        const name = document.getElementById("name")?.value.trim() || "";
        const phone = document.getElementById("phone")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const service = document.getElementById("service")?.value || "";
        const message =
            document.getElementById("message")?.value.trim() || "";

        if (!name || !phone || !service) {
            showFormStatus(
                "Please fill in your name, phone number, and requested service.",
                "error"
            );
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        const originalButtonText = submitButton
            ? (submitButton.tagName === "INPUT"
                ? submitButton.value
                : submitButton.textContent)
            : "";

        if (submitButton) {
            submitButton.disabled = true;

            if (submitButton.tagName === "INPUT") {
                submitButton.value = "Sending...";
            } else {
                submitButton.textContent = "Sending...";
            }
        }

        showFormStatus(
            "Sending your quote request. Please wait...",
            "sending"
        );

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name: name,
                    phone: phone,
                    email: email || "Not provided",
                    service: service,
                    message: message || "Not provided"
                }
            );

            showFormStatus(
                "Your quote request has been sent successfully! We will contact you soon.",
                "success"
            );

            contactForm.reset();
        } catch (error) {
            console.error("EmailJS error:", error);

            showFormStatus(
                "We could not send your request. Please try again later or contact us by phone.",
                "error"
            );
        } finally {
            if (submitButton) {
                submitButton.disabled = false;

                if (submitButton.tagName === "INPUT") {
                    submitButton.value = originalButtonText;
                } else {
                    submitButton.textContent = originalButtonText;
                }
            }
        }
    });
}
