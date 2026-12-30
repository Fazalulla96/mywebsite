// Typed role animation
const roles = [
  "DevOps Engineer",
  "SRE Specialist",
  "Automation Architect",
  "AI Ops Builder",
  "Cloud Native Engineer",
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById("typed-role");
const caret = document.querySelector(".caret");

function type() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 40 : 90;
  if (!isDeleting && charIndex === current.length) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 500;
  }
  setTimeout(type, speed);
}

type();

// Terminal animation
const terminalLines = [
  "$ kubectl get pods -n production --watch",
  "NAME                          READY   STATUS    RESTARTS   AGE",
  "web-api-7d4b8c9f6-2xk9m       1/1     Running   0          3h12m",
  "web-api-7d4b8c9f6-7h6p2       1/1     Running   0          3h12m",
  "worker-queue-5f8c9b4d-xz9q1   1/1     Running   0          2h45m",
  "monitor-agent-ai-6c7d9f4b     1/1     Running   0          4h03m",
  "",
  "$ terraform apply -auto-approve",
  "Apply complete! Resources: 23 added, 0 changed, 0 destroyed.",
  "",
  "$ ai-agent deploy --auto-remediate --watch",
  "[AI Agent] Scanning cluster health... OK",
  "[AI Agent] Checking SLO compliance... 99.97% ✓",
  "[AI Agent] Auto-scaling web-api: 2 -> 4 replicas",
  "[AI Agent] Creating PR for cost optimization... done",
];

const terminal = document.getElementById("terminal");
let lineIndex = 0;

function appendTerminalLine() {
  if (lineIndex < terminalLines.length) {
    const line = document.createElement("div");
    line.textContent = terminalLines[lineIndex];
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
    lineIndex++;
    setTimeout(appendTerminalLine, Math.random() * 600 + 200);
  } else {
    setTimeout(resetTerminal, 4000);
  }
}

function resetTerminal() {
  terminal.innerHTML = "";
  lineIndex = 0;
  setTimeout(appendTerminalLine, 800);
}

appendTerminalLine();

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => observer.observe(el));

// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", !expanded);
  navLinks.classList.toggle("open");
});

// Close mobile nav on link click
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});