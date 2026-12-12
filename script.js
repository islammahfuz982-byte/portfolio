let lenisInstance = null;

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Lenis Luxury Smooth Inertia Scroll
    if (typeof Lenis !== "undefined") {
        lenisInstance = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true
        });

        function raf(time) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    // 2. Initialize GSAP + ScrollTrigger Luxury Section Reveals
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".hero-anim", {
            y: 30,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out"
        });

        gsap.utils.toArray(".scroll-section").forEach((sec) => {
            gsap.from(sec, {
                y: 45,
                opacity: 0,
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sec,
                    start: "top 82%",
                    once: true
                }
            });
        });
    }

    // 3. Typed.js Live Typing
    if (typeof Typed !== "undefined") {
        new Typed("#typed", {
            strings: [
                "Responsive Full-Stack Web Apps.",
                "Normalized MySQL Databases.",
                "University Notice & EdTech Portals.",
                "Smart Retail & IoT Architectures."
            ],
            typeSpeed: 48,
            backSpeed: 28,
            backDelay: 1700,
            loop: true
        });
    }

    // 4. Card Mouse-Tracking Spotlight Border Effect
    document.querySelectorAll(".spotlight-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
            card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        });
    });

    // 5. Scroll Progress Bar, Active Nav Pill & Back-to-Top
    const scrollBar = document.getElementById("scrollBar");
    const backBtn = document.getElementById("backToTop");
    const sections = document.querySelectorAll("section[id]");
    const navPills = document.querySelectorAll(".nav-pill");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollBar && docHeight > 0) {
            scrollBar.style.width = `${(scrollTop / docHeight) * 100}%`;
        }
        if (backBtn) {
            if (scrollTop > 450) {
                backBtn.classList.remove("hidden");
                backBtn.classList.add("flex");
            } else {
                backBtn.classList.add("hidden");
                backBtn.classList.remove("flex");
            }
        }

        let currentId = "";
        sections.forEach((sec) => {
            if (scrollTop >= sec.offsetTop - 180) {
                currentId = sec.getAttribute("id");
            }
        });
        navPills.forEach((pill) => {
            pill.classList.toggle("active", pill.getAttribute("href") === `#${currentId}`);
        });
    });

    // 6. Ambient Cursor Glow
    const glow = document.getElementById("cursorGlow");
    window.addEventListener("mousemove", (e) => {
        if (glow && document.documentElement.classList.contains("dark")) {
            glow.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(56, 189, 248, 0.08), transparent 80%)`;
        }
    });

    // 7. Keyboard Shortcuts (Ctrl+K & Escape)
    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            openModal("searchModal");
            setTimeout(() => document.getElementById("quickSearchInput")?.focus(), 100);
        }
        if (e.key === "Escape") {
            closeDrawer();
            document.querySelectorAll(".custom-modal.is-open").forEach(m => m.classList.remove("is-open"));
        }
    });
});

function scrollToTop() {
    if (lenisInstance) {
        lenisInstance.scrollTo(0);
    } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

// Mobile Drawer Controls
function openDrawer() {
    document.getElementById("drawerBackdrop")?.classList.remove("hidden");
    document.getElementById("sideDrawer")?.classList.remove("translate-x-full");
}

function closeDrawer() {
    document.getElementById("drawerBackdrop")?.classList.add("hidden");
    document.getElementById("sideDrawer")?.classList.add("translate-x-full");
}

// Toast Notification
function showToast(msg) {
    const toast = document.getElementById("toastBox");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 2800);
}

// Interactive SQL Sandbox
function runQuery(type) {
    const codeLine = document.getElementById("sqlCodeLine");
    const out = document.getElementById("sqlOutput");
    if (!codeLine || !out) return;

    if (type === "skills") {
        codeLine.textContent = "SELECT core_focus, favorite_db FROM developer_profile WHERE name = 'Kazi Mahfuz Islam';";
        out.innerHTML = "&rarr; [ Full-Stack Web Engineering ] | [ MySQL 3NF Relational Design &amp; Query Optimization ]";
    } else {
        codeLine.textContent = "SELECT community_role, languages_spoken FROM beyond_classroom WHERE status = 'Active';";
        out.innerHTML = "&rarr; [ Student Visa Consultancy, STEM Junior Mentor &amp; Blood Donor ] | [ Bangla, English, Hindi, Urdu, German ]";
    }
    showToast("MySQL query executed in 0.001s!");
}

// Interactive CLI Terminal Commands
function runTermCommand(e) {
    e.preventDefault();
    const input = document.getElementById("termInput");
    const output = document.getElementById("termOutput");
    const cmd = input.value.trim().toLowerCase();
    if (!cmd) return;

    const line = document.createElement("p");
    line.innerHTML = `<span class="text-emerald-400">$ ${cmd}</span>`;
    output.appendChild(line);

    const res = document.createElement("p");
    res.className = "text-slate-300 pl-3";

    if (cmd === "help") {
        res.innerHTML = "Available commands: <span class='text-sky-400'>skills</span>, <span class='text-sky-400'>projects</span>, <span class='text-sky-400'>languages</span>, <span class='text-sky-400'>contact</span>, <span class='text-sky-400'>clear</span>";
    } else if (cmd === "skills") {
        res.textContent = "Core Stack: MySQL (DBMS), C/C++, Python, HTML5, CSS3, Tailwind, JavaScript, Arduino IoT.";
    } else if (cmd === "projects") {
        res.textContent = "1. ShopSense & ShopGuard | 2. Forklift UWB Safety | 3. Student DBMS | 4. EasyPrep | 5. Campus Notice Portal | 6. FixPlusBD | 7. Scientific Calculator";
    } else if (cmd === "languages") {
        res.textContent = "Spoken Languages: Bangla (Native), English (Fluent), Hindi (Fluent), Urdu (Conversational), German (Elementary).";
    } else if (cmd === "contact") {
        res.textContent = "Email: islammahfuz982@gmail.com | WhatsApp: +880 1590-009362 | Location: Cumilla, Bangladesh";
    } else if (cmd === "clear") {
        output.innerHTML = "";
        input.value = "";
        return;
    } else {
        res.innerHTML = `Command not found: '${cmd}'. Type <span class='text-sky-400'>help</span> for available commands.`;
    }

    output.appendChild(res);
    output.scrollTop = output.scrollHeight;
    input.value = "";
}

// Theme Toggle
function toggleTheme() {
    const html = document.documentElement;
    const icon = document.getElementById("themeIcon");
    if (html.classList.contains("dark")) {
        html.classList.remove("dark");
        icon.className = "fas fa-moon text-slate-700";
        document.getElementById("cursorGlow").style.background = "none";
        showToast("Switched to Light Mode");
    } else {
        html.classList.add("dark");
        icon.className = "fas fa-sun text-amber-400";
        showToast("Switched to Midnight Dark Mode");
    }
}

// Filters
function filterSkills(cat, btn) {
    document.querySelectorAll(".skill-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".skill-card").forEach(card => {
        card.style.display = (cat === "all" || card.getAttribute("data-scat") === cat) ? "block" : "none";
    });
}

function filterProjects(category, btn) {
    document.querySelectorAll(".filter-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".proj-item").forEach(card => {
        card.style.display = (category === "all" || card.getAttribute("data-cat") === category) ? "flex" : "none";
    });
}

function filterImpact(pillar, btn) {
    document.querySelectorAll(".impact-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".impact-card").forEach(card => {
        card.style.display = (pillar === "all" || card.getAttribute("data-imp") === pillar) ? "block" : "none";
    });
}

function filterQuickLinks() {
    const q = document.getElementById("quickSearchInput").value.toLowerCase();
    document.querySelectorAll("#quickLinksList button").forEach(btn => {
        btn.style.display = btn.textContent.toLowerCase().includes(q) ? "flex" : "none";
    });
}

// Modals
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("is-open");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("is-open");
}

function closeBg(event, id) {
    if (event.target.id === id) closeModal(id);
}

function openCert(imgSrc, title, desc) {
    document.getElementById("certZoomImg").src = imgSrc;
    document.getElementById("certZoomTitle").textContent = title;
    document.getElementById("certZoomDesc").textContent = desc;
    openModal("certLightbox");
}

function copyEmail() {
    const email = document.getElementById("emailText").innerText;
    navigator.clipboard.writeText(email);
    showToast("Copied email: " + email);
}

function handleContact(event) {
    event.preventDefault();
    const name = document.getElementById("senderName").value;
    document.getElementById("formFeedback").textContent = `Thank you, ${name}! Your message has been received.`;
    showToast("Message sent successfully!");
    event.target.reset();
}