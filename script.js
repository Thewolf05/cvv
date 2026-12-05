const sections = document.querySelectorAll(".section");

function revealVisibleSections() {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
            section.classList.add("show");
        }
    });
}

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.05,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    sections.forEach(section => {
        observer.observe(section);
    });
} else {
    sections.forEach(section => {
        section.classList.add("show");
    });
}

window.addEventListener("load", revealVisibleSections);
window.addEventListener("scroll", revealVisibleSections, { passive: true });
revealVisibleSections();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".navbar")) {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

const discordBtn = document.querySelector(".discord-copy");
if (discordBtn) {
    discordBtn.addEventListener("click", async () => {
        const username = discordBtn.dataset.discord || "3abd0_elking";
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(username);
            }
            const originalText = discordBtn.textContent;
            discordBtn.textContent = `Copied: ${username} ✓`;
            setTimeout(() => {
                discordBtn.textContent = originalText;
            }, 1800);
        } catch (_err) {
            // Clipboard permission denied; username remains visible in button text.
        }
    });
}
