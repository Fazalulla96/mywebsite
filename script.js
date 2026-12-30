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

// Scroll reveal with safe fallback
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

// Safe fallback: ensure no reveal items are stuck invisible after 1.5s
setTimeout(() => {
  revealElements.forEach(el => {
    if (!el.classList.contains("active")) {
      el.classList.add("active");
    }
  });
}, 1500);

// Work Filters
const filterBtns = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const filter = btn.getAttribute("data-filter");
    workCards.forEach(card => {
      const category = card.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        card.style.display = "block";
        setTimeout(() => card.classList.add("active"), 50);
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Case-Study Modal / Drawer
const modalBackdrop = document.getElementById("modal-backdrop");
const modalDialog = document.querySelector(".modal-dialog");
const modalCloseBtn = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
let lastFocusedElement = null;

document.querySelectorAll(".details-trigger").forEach(trigger => {
  trigger.addEventListener("click", (e) => {
    const card = e.target.closest(".work-card");
    if (!card) return;

    lastFocusedElement = document.activeElement;
    const title = card.getAttribute("data-title") || card.querySelector("h3").textContent;
    const problem = card.getAttribute("data-problem") || "Details coming soon.";
    const approach = card.getAttribute("data-approach") || "Architecture details coming soon.";
    const impact = card.getAttribute("data-impact") || "Measurable impact details coming soon.";
    const tradeoffs = card.getAttribute("data-tradeoffs") || "Tradeoffs and risk mitigation strategies coming soon.";

    modalTitle.textContent = title;
    modalBody.innerHTML = `
      <div class="case-section">
        <h4>Problem</h4>
        <p>${problem}</p>
      </div>
      <div class="case-section">
        <h4>Architecture / Approach</h4>
        <p>${approach}</p>
      </div>
      <div class="case-section">
        <h4>Measurable Impact</h4>
        <p>${impact}</p>
      </div>
      <div class="case-section">
        <h4>Tradeoffs &amp; Risks</h4>
        <p>${tradeoffs}</p>
      </div>
    `;

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    modalDialog.focus();
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

modalCloseBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    closeModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
    closeModal();
  }
});

// Copy email button with feedback
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyFeedback = document.getElementById("copy-feedback");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = "fazalulla96@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = "Email address copied to clipboard!";
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy email";
        copyFeedback.textContent = "";
      }, 3000);
    } catch (err) {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        copyFeedback.textContent = "Email address copied to clipboard!";
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy email";
          copyFeedback.textContent = "";
        }, 3000);
      } catch (e) {
        copyFeedback.textContent = "Failed to copy email.";
      }
      document.body.removeChild(textarea);
    }
  });
}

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