const skillCategories = [
  {
    title: "Supply Chain & Retail Systems",
    group: "dev-db-ops",
    items: ["Warehouse Management System (WMS)", "Order Management System (OMS)", "Retail Merchandising System (RMS)"]
  },
  {
    title: "Middleware & Enterprise Integration",
    group: "middleware",
    items: ["Oracle Integration Cloud (OIC)", "Oracle Service Bus (OSB)", "Oracle SOA Suite", "BPEL", "Oracle Data Integrator (ODI)", "Oracle MFT", "WebLogic Server"]
  },
  {
    title: "APIs, Messaging & Data Formats",
    group: "middleware",
    items: ["REST APIs", "SOAP", "XML", "XSD", "XSLT", "WSDL", "JMS"]
  },
  {
    title: "Cloud Platforms",
    group: "cloud-auto",
    items: ["Azure API Management (APIM)", "Azure Logic Apps", "Azure Function Apps", "Microsoft Azure Fundamentals"]
  },
  {
    title: "Workload Automation & OS",
    group: "cloud-auto",
    items: ["Automic Automation Engine (UC4)", "Batch Job Scheduling", "Unix / Linux", "Shell Scripting"]
  },
  {
    title: "Databases & Querying",
    group: "dev-db-ops",
    items: ["Oracle SQL", "PL/SQL", "Oracle SQL Developer", "MySQL", "MongoDB"]
  },
  {
    title: "Production Support & Operations",
    group: "dev-db-ops",
    items: ["Incident Management (P1/P2)", "Root Cause Analysis (RCA)", "Application Monitoring", "Deployment & Cutover Validation", "SOP & Runbook Authoring"]
  },
  {
    title: "Application Development",
    group: "dev-db-ops",
    items: ["Java", "JavaScript (ES6+)", "React.js", "Node.js", "MERN Stack"]
  }
];

const skillsGrid = document.getElementById("skills-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const skillSearchInput = document.getElementById("skill-search");
const copyEmailBtn = document.getElementById("copy-email-btn");
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIconMoon = document.getElementById("theme-icon-moon");
const themeIconSun = document.getElementById("theme-icon-sun");
const themeLabel = document.getElementById("theme-label");
const toast = document.getElementById("toast");
const yearEl = document.getElementById("year");

let activeCategory = "all";
let searchQuery = "";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function renderSkills() {
  const query = searchQuery.trim().toLowerCase();

  const filtered = skillCategories
    .filter((cat) => activeCategory === "all" || cat.group === activeCategory)
    .map((cat) => {
      if (!query) return cat;
      const matchesTitle = cat.title.toLowerCase().includes(query);
      const matchedItems = matchesTitle
        ? cat.items
        : cat.items.filter((skill) => skill.toLowerCase().includes(query));
      return { ...cat, items: matchedItems };
    })
    .filter((cat) => cat.items.length > 0);

  if (filtered.length === 0) {
    skillsGrid.innerHTML = `<div class="empty-state">No skills matched "<strong>${searchQuery}</strong>". Try another keyword or reset the filter.</div>`;
    return;
  }

  skillsGrid.innerHTML = filtered
    .map(
      (cat) => `
      <div class="skill-card">
        <h3>${cat.title}</h3>
        <div class="skill-tags">
          ${cat.items.map((skill) => `<span class="skill-pill">${skill}</span>`).join("")}
        </div>
      </div>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderSkills();
  });
});

skillSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderSkills();
});

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email copied to clipboard!");
  } catch {
    showToast(`Email: ${email}`);
  }
});

// Theme Toggle
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeIconMoon.style.display = isDark ? "none" : "inline";
  themeIconSun.style.display = isDark ? "inline" : "none";
  themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  applyTheme(true);
}

themeToggleBtn.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

// Reveal sections on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Active nav link highlight
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((section) => {
    const top = section.offsetTop - 130;
    if (window.scrollY >= top) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
});

yearEl.textContent = new Date().getFullYear();
renderSkills();
