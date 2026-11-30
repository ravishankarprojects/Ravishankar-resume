const skillCategories = [
  {
    title: "Middleware",
    group: "middleware",
    items: ["Oracle SOA", "OIC", "OSB", "ODI", "MFT"]
  },
  {
    title: "Integration",
    group: "middleware",
    items: ["REST", "SOAP", "XML", "XSLT", "WSDL", "JMS"]
  },
  {
    title: "Cloud",
    group: "cloud-auto",
    items: ["Azure APIM", "Logic Apps","Function Apps","Azure Fundamentals"]
  },
  {
    title: "Automation",
    group: "cloud-auto",
    items: ["Automic (UC4)", "Unix", "Shell Scripting"]
  },
  {
    title: "Development",
    group: "dev-db-ops",
    items: ["JavaScript", "React.js", "MERN Stack","Frontend Development"]
  },
  {
    title: "Database",
    group: "dev-db-ops",
    items: ["SQL", "PL/SQL", "MySQL", "MongoDB"]
  },
  {
    title: "Support",
    group: "dev-db-ops",
    items: ["Application Monitoring", "Incident Management", "RCA", "Migration & Deployment Support"]
  }
];

const skillsGrid = document.getElementById("skills-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const copyEmailBtn = document.getElementById("copy-email-btn");
const printBtn = document.getElementById("print-btn");
const toast = document.getElementById("toast");
const yearEl = document.getElementById("year");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function renderSkills(category = "all") {
  const filtered =
    category === "all"
      ? skillCategories
      : skillCategories.filter((item) => item.group === category);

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
    renderSkills(btn.dataset.category);
  });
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

printBtn.addEventListener("click", () => {
  window.print();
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
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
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