/* NovaEstate CRE ERP — App Logic */

(function () {
  "use strict";

  // ---------- Navigation ----------
  const navItems = document.querySelectorAll(".nav-item[data-section]");
  const sections = document.querySelectorAll(".section");
  const pageTitle = document.getElementById("pageTitle");
  const pageSubtitle = document.getElementById("pageSubtitle");

  const titles = {
    dashboard: ["Dashboard", "Commercial Real Estate command center"],
    properties: ["Properties", "Manage your commercial portfolio"],
    bookings: ["Bookings", "All booking requests and leases"],
    calendar: ["Booking Calendar", "Schedule viewings, leases & sales"],
    orders: ["Orders", "Contracts, fit-outs and related orders"],
    analytics: ["Booking Analytics", "Performance insights & trends"],
    sales: ["Sales Overview", "Revenue, deals and pipeline"],
    finance: ["Payment & Finance", "Cash, receivables and transactions"],
    ai: ["AI Agent", "Nova AI — your CRE assistant"],
  };

  function showSection(id) {
    sections.forEach((s) => s.classList.remove("active"));
    navItems.forEach((n) => n.classList.remove("active"));
    const section = document.getElementById("section-" + id);
    if (section) section.classList.add("active");
    const nav = document.querySelector(`.nav-item[data-section="${id}"]`);
    if (nav) nav.classList.add("active");
    if (titles[id]) {
      pageTitle.textContent = titles[id][0];
      pageSubtitle.textContent = titles[id][1];
    }
    if (id === "calendar") renderCalendar();
  }

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      showSection(item.dataset.section);
    });
  });

  document.querySelectorAll("[data-section]").forEach((el) => {
    if (!el.classList.contains("nav-item")) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showSection(el.dataset.section);
      });
    }
  });

  // ---------- Sidebar toggle (mobile) ----------
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // ---------- Modal ----------
  const modal = document.getElementById("bookingModal");
  const newBookingBtn = document.getElementById("newBookingBtn");
  const closeModal = document.getElementById("closeModal");
  const cancelModal = document.getElementById("cancelModal");

  function openModal() {
    modal.classList.add("open");
  }
  function closeModalFn() {
    modal.classList.remove("open");
  }

  if (newBookingBtn) newBookingBtn.addEventListener("click", openModal);
  if (closeModal) closeModal.addEventListener("click", closeModalFn);
  if (cancelModal) cancelModal.addEventListener("click", closeModalFn);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModalFn();
  });

  // ---------- Calendar ----------
  let calYear = 2026;
  let calMonth = 10; // 0-indexed → November

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const sampleEvents = {
    "2026-11-3": [{ title: "Viewing · Apex", type: "viewing" }],
    "2026-11-5": [{ title: "Lease · Harbor", type: "confirmed" }],
    "2026-11-10": [{ title: "Sale · Westgate", type: "sale" }],
    "2026-11-12": [{ title: "Viewing · Metro", type: "viewing" }],
    "2026-11-15": [{ title: "Lease · Skyline", type: "pending" }],
    "2026-11-18": [{ title: "Closing · Peak", type: "sale" }],
    "2026-11-20": [{ title: "Tour · Riverfront", type: "viewing" }],
    "2026-11-24": [{ title: "Lease · Apex", type: "confirmed" }],
    "2026-11-25": [{ title: "Sale · Summit", type: "sale" }],
    "2026-11-26": [{ title: "Viewing · Bright", type: "viewing" }],
    "2026-11-27": [{ title: "Pending · Nova", type: "pending" }],
    "2026-11-28": [{ title: "Lease · Horizon", type: "confirmed" }],
    "2026-11-29": [
      { title: "Viewing · Metro", type: "viewing" },
      { title: "Neg · Skyline", type: "pending" },
    ],
  };

  function renderCalendar() {
    const grid = document.getElementById("calendarGrid");
    const label = document.getElementById("calendarMonth");
    if (!grid || !label) return;

    label.textContent = `${monthNames[calMonth]} ${calYear}`;

    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const daysInPrev = new Date(calYear, calMonth, 0).getDate();

    const today = new Date();
    const isCurrentMonth =
      today.getFullYear() === calYear && today.getMonth() === calMonth;

    let html = "";
    const dayHeaders = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    dayHeaders.forEach((d) => {
      html += `<div class="cal-day-header">${d}</div>`;
    });

    // Prev month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      html += `<div class="cal-day other"><span class="cal-day-num">${daysInPrev - i}</span></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${d}`;
      const isToday = isCurrentMonth && d === today.getDate();
      const events = sampleEvents[key] || [];
      let eventsHtml = events
        .map((ev) => `<div class="cal-event ${ev.type}">${ev.title}</div>`)
        .join("");
      html += `<div class="cal-day${isToday ? " today" : ""}">
        <span class="cal-day-num">${d}</span>
        ${eventsHtml}
      </div>`;
    }

    // Next month padding
    const totalCells = firstDay + daysInMonth;
    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 1; i <= remaining; i++) {
      html += `<div class="cal-day other"><span class="cal-day-num">${i}</span></div>`;
    }

    grid.innerHTML = html;
  }

  const prevMonth = document.getElementById("prevMonth");
  const nextMonth = document.getElementById("nextMonth");
  if (prevMonth) {
    prevMonth.addEventListener("click", () => {
      calMonth--;
      if (calMonth < 0) {
        calMonth = 11;
        calYear--;
      }
      renderCalendar();
    });
  }
  if (nextMonth) {
    nextMonth.addEventListener("click", () => {
      calMonth++;
      if (calMonth > 11) {
        calMonth = 0;
        calYear++;
      }
      renderCalendar();
    });
  }

  // ---------- AI Chat ----------
  const chatMessages = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");
  const sendChat = document.getElementById("sendChat");
  const aiQuicks = document.querySelectorAll(".ai-quick");

  const aiResponses = {
    default:
      "I've analyzed your portfolio data. Based on current bookings and occupancy trends, I recommend focusing on the 3 industrial units with below-average occupancy this quarter. Would you like a detailed report?",
    summary:
      "This month you've recorded 86 bookings: 42 confirmed, 18 pending, 15 site viewings, and 6 cancelled. Revenue MTD is $2.84M (+15% vs last month). Top property: Skyline Tower. Conversion rate is holding at 64%.",
    occupancy:
      "Properties with lower occupancy: Harbor Business Park (78%), Riverfront Mall (81%), and Metro Plaza (85%). I suggest targeted campaigns or flexible lease terms for Harbor units B2–B4.",
    pricing:
      "For Skyline Tower Floor 12: comparable deals closed at $38–45/sqft. Given 92% building occupancy and strong demand in the Financial District, I recommend listing at $43–44/sqft with a 3-year term incentive.",
    overdue:
      "There are 5 overdue invoices totaling $186K. Largest: INV-7740 ($72K, 18 days overdue — Apex tenant). I can draft reminder emails or escalate to collections if you'd like.",
    forecast:
      "Next quarter revenue forecast: $8.1–8.6M based on pipeline of 23 deals ($9.2M) and historical conversion. Lease renewals contribute ~$4.2M; new sales pipeline is the main upside driver.",
  };

  function addMessage(text, isUser) {
    const msg = document.createElement("div");
    msg.className = "msg " + (isUser ? "user" : "bot");
    msg.innerHTML = `
      <div class="msg-avatar">${isUser ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>'}</div>
      <div class="msg-bubble"><p>${text}</p></div>
    `;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getAIResponse(input) {
    const lower = input.toLowerCase();
    if (lower.includes("summar") || lower.includes("month")) return aiResponses.summary;
    if (lower.includes("occup") || lower.includes("low")) return aiResponses.occupancy;
    if (lower.includes("pric") || lower.includes("skyline")) return aiResponses.pricing;
    if (lower.includes("overdue") || lower.includes("invoice")) return aiResponses.overdue;
    if (lower.includes("forecast") || lower.includes("revenue") || lower.includes("quarter"))
      return aiResponses.forecast;
    return aiResponses.default;
  }

  function sendMessage(text) {
    if (!text.trim()) return;
    addMessage(text, true);
    chatInput.value = "";
    setTimeout(() => {
      addMessage(getAIResponse(text), false);
    }, 600 + Math.random() * 400);
  }

  if (sendChat) {
    sendChat.addEventListener("click", () => sendMessage(chatInput.value));
  }
  if (chatInput) {
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") sendMessage(chatInput.value);
    });
  }
  aiQuicks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const prompt = btn.dataset.prompt || btn.textContent.trim();
      sendMessage(prompt);
    });
  });

  // ---------- Filter chips (visual only) ----------
  document.querySelectorAll(".filters .chip").forEach((chip) => {
    chip.addEventListener("click", function () {
      const parent = this.closest(".filters");
      parent.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Init
  renderCalendar();
})();
