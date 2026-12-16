const POLICY_DATA = {
  priority: {
    badge: "Priority + Aging",
    latency: "90%+",
    cpu: "24.6%",
    workers: "2 / 2",
    queue: [
      { name: "Code Editor (Foreground)", sub: "Immediate dispatch • Priority 3", prio: "HIGH", cls: "prio-high" },
      { name: "Browser / Video Call", sub: "Interactive thread • Priority 2", prio: "NORMAL", cls: "prio-normal" },
      { name: "Batch Indexer", sub: "Aging prevents starvation • Priority 1", prio: "LOW", cls: "prio-low" }
    ]
  },
  sjf: {
    badge: "Shortest Job First",
    latency: "84%",
    cpu: "21.8%",
    workers: "2 / 2",
    queue: [
      { name: "Quick UI Telemetry Check", sub: "Est. 18 ms • Runs first", prio: "FAST", cls: "prio-high" },
      { name: "Checksum Validation", sub: "Est. 65 ms • Queued next", prio: "MEDIUM", cls: "prio-normal" },
      { name: "Matrix Convolve Job", sub: "Est. 1.2 s • Bounded worker", prio: "HEAVY", cls: "prio-low" }
    ]
  },
  adaptive: {
    badge: "Adaptive Concurrency",
    latency: "88%",
    cpu: "19.2%",
    workers: "1 / 4",
    queue: [
      { name: "Active User Window", sub: "Protected CPU headroom", prio: "HIGH", cls: "prio-high" },
      { name: "Worker Pool Throttled", sub: "Throttled under RAM pressure", prio: "GUARDED", cls: "prio-normal" },
      { name: "Background Sync", sub: "Deferred safely until idle", prio: "PAUSED", cls: "prio-low" }
    ]
  }
};

function renderPolicy(policyKey) {
  const data = POLICY_DATA[policyKey] || POLICY_DATA.priority;
  const badge = document.getElementById("previewPolicyBadge");
  const latency = document.getElementById("metricLatency");
  const cpu = document.getElementById("metricCpu");
  const workers = document.getElementById("metricWorkers");
  const list = document.getElementById("previewQueueList");
  if (!badge || !list) return;

  badge.textContent = data.badge;
  latency.textContent = data.latency;
  cpu.textContent = data.cpu;
  workers.textContent = data.workers;

  list.innerHTML = data.queue
    .map(
      (item) => `
      <div class="queue-item">
        <div>
          <div class="queue-name">${item.name}</div>
          <div class="queue-sub">${item.sub}</div>
        </div>
        <span class="prio-badge ${item.cls}">${item.prio}</span>
      </div>`
    )
    .join("");
}

document.querySelectorAll(".policy-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".policy-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPolicy(btn.dataset.policy);
  });
});

// OS Install tab switch
const OS_INSTRUCTIONS = {
  windows: {
    step2: "Extract LUMO_PC_App.zip to any folder on your PC.",
    step3: "Double-click INSTALL_AND_RUN_LUMO.bat to create a local virtual environment, install dependencies, add a Desktop shortcut, and launch LUMO.",
    cmd: "INSTALL_AND_RUN_LUMO.bat"
  },
  unix: {
    step2: "Unzip LUMO_PC_App.zip into your preferred directory.",
    step3: "Run the shell installer from Terminal to install Flask & psutil inside .venv and open LUMO in your browser.",
    cmd: "chmod +x install_and_run_lumo.sh && ./install_and_run_lumo.sh"
  }
};

document.querySelectorAll(".os-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".os-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const info = OS_INSTRUCTIONS[tab.dataset.os] || OS_INSTRUCTIONS.windows;
    document.getElementById("installStep2Text").textContent = info.step2;
    document.getElementById("installStep3Text").textContent = info.step3;
    document.getElementById("installCommandText").textContent = info.cmd;
  });
});

// Copy command button
const copyBtn = document.getElementById("copyCommandBtn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const cmd = document.getElementById("installCommandText")?.textContent || "";
    try {
      await navigator.clipboard.writeText(cmd);
      copyBtn.textContent = "Copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1600);
    } catch {
      copyBtn.textContent = "Select manually";
    }
  });
}

// FAQ accordion
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".faq-item");
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
    if (!isOpen) item.classList.add("open");
  });
});

// Mobile menu toggle
const menuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Initialize default preview
renderPolicy("priority");
