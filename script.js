const STORAGE_KEY = "restaurantLoyaltyDataV2";
const OWNER_SESSION_KEY = "restaurantOwnerSessionV1";
const DEFAULT_OWNER_PASSWORD = "1234";
const DEFAULT_HOTEL_NAME = "Restaurant Loyalty Billing System";
const DISCOUNT_THRESHOLDS = [100, 200, 300, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000];
const WEEKLY_BILL_THRESHOLDS = [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000];
const FIXED_CREDIT_THRESHOLDS = [200, 500, 750, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000];

const ownerForm = document.getElementById("owner-form");
const ownerPhoneInput = document.getElementById("owner-phone");
const menuItemSelect = document.getElementById("menu-item-select");
const menuItemQty = document.getElementById("menu-item-qty");
const addItemBtn = document.getElementById("add-item-btn");
const billItemsBody = document.getElementById("bill-items-body");
const billTotal = document.getElementById("bill-total");
const ownerMessage = document.getElementById("owner-message");
const ownerLoginForm = document.getElementById("owner-login-form");
const ownerPasswordInput = document.getElementById("owner-password");
const ownerAuthMessage = document.getElementById("owner-auth-message");
const ownerLogoutBtn = document.getElementById("owner-logout-btn");
const ownerAuthCard = document.getElementById("owner-auth-card");
const landingPage = document.getElementById("landing-page");
const appShell = document.getElementById("app-shell");
const enterAppBtn = document.getElementById("enter-app-btn");
const welcomeHotelName = document.getElementById("welcome-hotel-name");
const welcomeHotelNameApp = document.getElementById("welcome-hotel-name-app");
const appHeaderTitle = document.querySelector(".app-header h1");

const ownerVisits = document.getElementById("owner-visits");
const ownerSpent = document.getElementById("owner-spent");
const ownerPoints = document.getElementById("owner-points");
const ownerCredits = document.getElementById("owner-credits");
const ownerReward = document.getElementById("owner-reward");
const ownerHistory = document.getElementById("owner-history");

const todayRevenue = document.getElementById("today-revenue");
const todayBills = document.getElementById("today-bills");

const settingsForm = document.getElementById("settings-form");
const hotelNameInput = document.getElementById("hotel-name-input");
const discountSettings = document.getElementById("discount-settings");
const weeklyThresholdSettings = document.getElementById("weekly-threshold-settings");
const fixedCreditSettings = document.getElementById("fixed-credit-settings");
const menuVegBtn = document.getElementById("menu-veg-btn");
const menuNonVegBtn = document.getElementById("menu-nonveg-btn");
const menuSectionNameInput = document.getElementById("menu-section-name-input");
const addMenuSectionBtn = document.getElementById("add-menu-section-btn");
const selectedMenuSection = document.getElementById("selected-menu-section");
const menuItemNameInput = document.getElementById("menu-item-name-input");
const menuItemPriceInput = document.getElementById("menu-item-price-input");
const addMenuItemSimpleBtn = document.getElementById("add-menu-item-simple-btn");
const menuStructureView = document.getElementById("menu-structure-view");
const menuEditorMessage = document.getElementById("menu-editor-message");
const creditThreeDaysInput = document.getElementById("credit-three-days");
const creditWeekInput = document.getElementById("credit-week");
const creditTenthDayInput = document.getElementById("credit-tenth-day");
const foodFirstVisitInput = document.getElementById("food-first-visit");
const foodThirdWeekInput = document.getElementById("food-third-week");
const foodTenthMonthInput = document.getElementById("food-tenth-month");
const foodTwentiethFiveMonthsInput = document.getElementById("food-twentieth-five-months");
const settingsMessage = document.getElementById("settings-message");
const resetSettingsBtn = document.getElementById("reset-settings-btn");
const clearDataBtn = document.getElementById("clear-data-btn");
const ownerPasswordForm = document.getElementById("owner-password-form");
const currentOwnerPasswordInput = document.getElementById("current-owner-password");
const newOwnerPasswordInput = document.getElementById("new-owner-password");
const confirmOwnerPasswordInput = document.getElementById("confirm-owner-password");
const ownerPasswordMessage = document.getElementById("owner-password-message");

const customerLoginForm = document.getElementById("customer-login-form");
const customerPhoneInput = document.getElementById("customer-phone");
const customerMessage = document.getElementById("customer-message");
const customerDashboard = document.getElementById("customer-dashboard");
const custPoints = document.getElementById("cust-points");
const custCredits = document.getElementById("cust-credits");
const custVisits = document.getElementById("cust-visits");
const custSpent = document.getElementById("cust-spent");
const custRewardStatus = document.getElementById("cust-reward-status");
const rewardProgressBar = document.getElementById("reward-progress-bar");
const custProgressText = document.getElementById("cust-progress-text");
const customerOffersProgress = document.getElementById("customer-offers-progress");
const orderHistory = document.getElementById("order-history");
const customerRulesView = document.getElementById("customer-rules-view");

const celebrationPopup = document.getElementById("celebration-popup");

let currentCustomerPhone = "";
let isOwnerAuthenticated = sessionStorage.getItem(OWNER_SESSION_KEY) === "true";
let currentBillItems = [];
let selectedMenuCategory = "veg";
let selectedSectionName = "";

function createDefaultSettings() {
  const discounts = {};
  DISCOUNT_THRESHOLDS.forEach((threshold) => {
    const defaultDiscount = Math.min(Math.floor(threshold / 10), 50);
    discounts[threshold] = defaultDiscount;
  });

  const weeklyBillCredits = {};
  WEEKLY_BILL_THRESHOLDS.forEach((threshold) => {
    weeklyBillCredits[threshold] = 5;
  });

  const fixedCredits = {};
  FIXED_CREDIT_THRESHOLDS.forEach((threshold) => {
    fixedCredits[threshold] = 2;
  });

  const menu = {
    veg: {
      Meals: [{ id: "m1", name: "Full Meals", price: 120 }],
      Chapathi: [{ id: "m2", name: "Chapathi", price: 20 }]
    },
    nonVeg: {
      Curry: [{ id: "m3", name: "Chicken Curry", price: 220 }]
    }
  };

  return {
    hotelName: DEFAULT_HOTEL_NAME,
    menu,
    discounts,
    ownerPassword: DEFAULT_OWNER_PASSWORD,
    visitFoodRewards: {
      firstVisit: "",
      thirdWeek: "",
      tenthMonth: "",
      twentiethFiveMonths: ""
    },
    visitCredits: {
      threeDays: 15,
      sevenDays: 40,
      tenthDay: 20
    },
    weeklyBillCredits,
    fixedCredits
  };
}

function ensureDataShape(data) {
  if (!data || typeof data !== "object") {
    return { customers: {}, settings: createDefaultSettings() };
  }
  if (!data.customers || typeof data.customers !== "object") {
    data.customers = {};
  }
  if (!data.settings || typeof data.settings !== "object") {
    data.settings = createDefaultSettings();
  }

  const defaults = createDefaultSettings();
  data.settings.hotelName = (data.settings.hotelName || DEFAULT_HOTEL_NAME).trim() || DEFAULT_HOTEL_NAME;
  data.settings.discounts = { ...defaults.discounts, ...(data.settings.discounts || {}) };
  data.settings.ownerPassword = data.settings.ownerPassword || DEFAULT_OWNER_PASSWORD;
  data.settings.menu = data.settings.menu && typeof data.settings.menu === "object"
    ? data.settings.menu
    : defaults.menu;
  data.settings.menu.veg = data.settings.menu.veg && typeof data.settings.menu.veg === "object"
    ? data.settings.menu.veg
    : {};
  data.settings.menu.nonVeg = data.settings.menu.nonVeg && typeof data.settings.menu.nonVeg === "object"
    ? data.settings.menu.nonVeg
    : {};
  data.settings.visitFoodRewards = { ...defaults.visitFoodRewards, ...(data.settings.visitFoodRewards || {}) };
  data.settings.visitCredits = { ...defaults.visitCredits, ...(data.settings.visitCredits || {}) };
  data.settings.weeklyBillCredits = { ...defaults.weeklyBillCredits, ...(data.settings.weeklyBillCredits || {}) };
  data.settings.fixedCredits = { ...defaults.fixedCredits, ...(data.settings.fixedCredits || {}) };
  return data;
}

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return ensureDataShape({});
  }
  try {
    return ensureDataShape(JSON.parse(raw));
  } catch (error) {
    return ensureDataShape({});
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ensureDataShape(data)));
}

function normalizePhone(phone) {
  return String(phone).replace(/\D/g, "");
}

function isValidPhone(phone) {
  return /^\d{10}$/.test(phone);
}

function isValidAmount(amount) {
  return Number.isFinite(amount) && amount > 0;
}

function getNumberInputValue(id) {
  const element = document.getElementById(id);
  if (!element) return 0;
  const value = Number(element.value);
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function formatCurrency(value) {
  return `₹${value.toFixed(2)}`;
}

function getNowMeta() {
  const now = new Date();
  return {
    day: now.toLocaleDateString("en-IN", { weekday: "long" }),
    date: now.toLocaleDateString("en-IN"),
    time: now.toLocaleTimeString("en-IN"),
    isoDate: now.toISOString().slice(0, 10),
    dayOfMonth: now.getDate(),
    weekKey: getWeekKey(now)
  };
}

function getWeekKey(dateObj) {
  const date = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function buildSettingsUI() {
  discountSettings.innerHTML = "";
  weeklyThresholdSettings.innerHTML = "";
  fixedCreditSettings.innerHTML = "";

  DISCOUNT_THRESHOLDS.forEach((threshold) => {
    const id = `discount-${threshold}`;
    discountSettings.insertAdjacentHTML(
      "beforeend",
      `<div class="setting-item"><label for="${id}">Above ${threshold} points (% discount)</label><input type="number" id="${id}" min="0" max="100" step="1" /></div>`
    );
  });

  WEEKLY_BILL_THRESHOLDS.forEach((threshold) => {
    const id = `weekly-credit-${threshold}`;
    weeklyThresholdSettings.insertAdjacentHTML(
      "beforeend",
      `<div class="setting-item"><label for="${id}">Bill ₹${threshold}+ twice a week credit</label><input type="number" id="${id}" min="0" step="1" /></div>`
    );
  });

  FIXED_CREDIT_THRESHOLDS.forEach((threshold) => {
    const id = `fixed-credit-${threshold}`;
    fixedCreditSettings.insertAdjacentHTML(
      "beforeend",
      `<div class="setting-item"><label for="${id}">Bill ₹${threshold}+ fixed credit</label><input type="number" id="${id}" min="0" step="1" /></div>`
    );
  });
}

function fillSettingsValues() {
  const data = loadData();
  const settings = data.settings;
  hotelNameInput.value = settings.hotelName || DEFAULT_HOTEL_NAME;
  DISCOUNT_THRESHOLDS.forEach((threshold) => {
    document.getElementById(`discount-${threshold}`).value = settings.discounts[threshold];
  });
  WEEKLY_BILL_THRESHOLDS.forEach((threshold) => {
    document.getElementById(`weekly-credit-${threshold}`).value = settings.weeklyBillCredits[threshold];
  });
  FIXED_CREDIT_THRESHOLDS.forEach((threshold) => {
    document.getElementById(`fixed-credit-${threshold}`).value = settings.fixedCredits[threshold];
  });
  creditThreeDaysInput.value = settings.visitCredits.threeDays;
  creditWeekInput.value = settings.visitCredits.sevenDays;
  creditTenthDayInput.value = settings.visitCredits.tenthDay;
  foodFirstVisitInput.value = settings.visitFoodRewards.firstVisit || "";
  foodThirdWeekInput.value = settings.visitFoodRewards.thirdWeek || "";
  foodTenthMonthInput.value = settings.visitFoodRewards.tenthMonth || "";
  foodTwentiethFiveMonthsInput.value = settings.visitFoodRewards.twentiethFiveMonths || "";
}

function getMenuItems() {
  const menu = loadData().settings.menu || { veg: {}, nonVeg: {} };
  const flat = [];
  Object.keys(menu.veg || {}).forEach((sectionName) => {
    (menu.veg[sectionName] || []).forEach((item) => {
      flat.push({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        type: "Veg",
        category: sectionName
      });
    });
  });
  Object.keys(menu.nonVeg || {}).forEach((sectionName) => {
    (menu.nonVeg[sectionName] || []).forEach((item) => {
      flat.push({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        type: "Non-Veg",
        category: sectionName
      });
    });
  });
  return flat;
}

function getMenuStructure() {
  const settings = loadData().settings;
  return settings.menu || { veg: {}, nonVeg: {} };
}

function setMenuCategory(category) {
  selectedMenuCategory = category;
  selectedSectionName = "";
  menuVegBtn.classList.toggle("primary-btn", category === "veg");
  menuVegBtn.classList.toggle("secondary-btn", category !== "veg");
  menuNonVegBtn.classList.toggle("primary-btn", category === "nonVeg");
  menuNonVegBtn.classList.toggle("secondary-btn", category !== "nonVeg");
  selectedMenuSection.textContent = "None selected";
}

function renderMenuSelect() {
  const menuItems = getMenuItems();
  menuItemSelect.innerHTML = '<option value="">Select item</option>';

  if (!menuItems.length) {
    menuItemSelect.disabled = true;
    addItemBtn.disabled = true;
    setMessage(ownerMessage, "Menu not available. Add menu items in Owner Settings.", "error");
    return;
  }

  menuItemSelect.disabled = false;
  addItemBtn.disabled = false;
  const groups = {};
  menuItems.forEach((item) => {
    const key = `${item.type} / ${item.category}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  });

  Object.keys(groups).forEach((groupName) => {
    const optGroup = document.createElement("optgroup");
    optGroup.label = groupName;
    groups[groupName].forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = `${item.name} - ₹${Number(item.price).toFixed(2)}`;
      optGroup.appendChild(option);
    });
    menuItemSelect.appendChild(optGroup);
  });
}

function getCurrentBillTotal() {
  return currentBillItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function renderBillItemsTable() {
  billItemsBody.innerHTML = "";

  if (!currentBillItems.length) {
    billItemsBody.innerHTML = "<tr><td colspan='5'>No items added yet.</td></tr>";
  } else {
    currentBillItems.forEach((item, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.name}</td>
        <td><input class="table-qty-input" type="number" min="1" step="1" value="${item.quantity}" data-index="${index}" /></td>
        <td>${formatCurrency(item.price)}</td>
        <td>${formatCurrency(item.price * item.quantity)}</td>
        <td><button type="button" class="table-remove-btn" data-remove-index="${index}">Remove</button></td>
      `;
      billItemsBody.appendChild(row);
    });
  }

  billTotal.textContent = `Total Amount: ${formatCurrency(getCurrentBillTotal())}`;
}

function renderMenuSettingsList() {
  const menu = getMenuStructure();
  const categoryKey = selectedMenuCategory;
  const categoryLabel = categoryKey === "veg" ? "VEG MENU" : "NON-VEG MENU";
  const sections = menu[categoryKey] || {};

  menuStructureView.innerHTML = `<p><strong>=== ${categoryLabel} ===</strong></p>`;
  const sectionNames = Object.keys(sections);
  if (!sectionNames.length) {
    selectedSectionName = "";
    selectedMenuSection.textContent = "None selected";
    menuStructureView.innerHTML += "<p>No sections created yet.</p>";
    return;
  }
  if (!selectedSectionName || !sections[selectedSectionName]) {
    selectedSectionName = sectionNames[0];
  }
  selectedMenuSection.textContent = selectedSectionName;

  sectionNames.forEach((sectionName) => {
    const sectionBox = document.createElement("div");
    sectionBox.className = "menu-section-box";
    if (sectionName === selectedSectionName) {
      sectionBox.classList.add("menu-section-box-selected");
    }
    sectionBox.setAttribute("data-select-section", `${categoryKey}|${sectionName}`);
    sectionBox.innerHTML = `<div class="menu-section-title">[ ${sectionName} ] <button type="button" class="table-remove-btn" data-remove-section="${categoryKey}|${sectionName}">Delete Section</button></div>`;

    const items = sections[sectionName] || [];
    if (!items.length) {
      const p = document.createElement("p");
      p.textContent = "No items in this section.";
      sectionBox.appendChild(p);
    } else {
      const ul = document.createElement("ul");
      ul.className = "history-list";
      items.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.name} -> ${formatCurrency(Number(item.price))}
          <button type="button" class="table-remove-btn" data-remove-item="${categoryKey}|${sectionName}|${item.id}">Delete</button>`;
        ul.appendChild(li);
      });
      sectionBox.appendChild(ul);
    }
    menuStructureView.appendChild(sectionBox);
  });
}

function updateHotelNameUI() {
  const hotelName = loadData().settings.hotelName || DEFAULT_HOTEL_NAME;
  welcomeHotelName.textContent = hotelName;
  welcomeHotelNameApp.textContent = hotelName;
  appHeaderTitle.textContent = hotelName;
}

function openApp() {
  landingPage.classList.add("hidden");
  appShell.classList.remove("hidden");
}

function resetOwnerView() {
  currentCustomerPhone = "";
  customerDashboard.classList.add("hidden");
  setMessage(customerMessage, "", "");
  updateOwnerSnapshot(null);
  updateTodaySummary();
}

function getCurrentDiscount(points, settings) {
  let bestThreshold = null;
  DISCOUNT_THRESHOLDS.forEach((threshold) => {
    if (points >= threshold) bestThreshold = threshold;
  });
  if (!bestThreshold) return 0;
  return Number(settings.discounts[bestThreshold]) || 0;
}

function getNextDiscountTier(points, settings) {
  for (const threshold of DISCOUNT_THRESHOLDS) {
    if (points < threshold) {
      return { threshold, discount: Number(settings.discounts[threshold]) || 0 };
    }
  }
  return null;
}

function getRewardMessage(points, credits, settings) {
  const current = getCurrentDiscount(points, settings);
  const next = getNextDiscountTier(points, settings);
  if (current === 0 && next) {
    return `No discount unlocked yet. Earn ${next.threshold - points} more points for ${next.discount}% discount. Credits: ${credits}.`;
  }
  if (next) {
    return `Current discount: ${current}%. Only ${next.threshold - points} more points for ${next.discount}% discount. Credits: ${credits}.`;
  }
  return `Top discount unlocked: ${current}%. Credits: ${credits}.`;
}

function getDynamicRewardMessage(points, settings) {
  const current = getCurrentDiscount(points, settings);
  const next = getNextDiscountTier(points, settings);
  if (next) {
    return `🔥 Only ${next.threshold - points} points more to unlock ${next.discount}% discount!`;
  }
  return `🏆 You are at top tier with ${current}% discount unlocked!`;
}

function updateOwnerSnapshot(customer) {
  const settings = loadData().settings;
  if (!customer) {
    ownerVisits.textContent = "0";
    ownerSpent.textContent = formatCurrency(0);
    ownerPoints.textContent = "0";
    ownerCredits.textContent = "0";
    ownerReward.textContent = "No customer selected yet.";
    ownerHistory.innerHTML = "<li>Enter customer phone number to view history.</li>";
    return;
  }
  ownerVisits.textContent = String(customer.visits);
  ownerSpent.textContent = formatCurrency(customer.totalSpent);
  ownerPoints.textContent = String(customer.points);
  ownerCredits.textContent = String(customer.credits || 0);
  ownerReward.textContent = getRewardMessage(customer.points, customer.credits || 0, settings);
}

function renderOrderList(targetElement, customer) {
  targetElement.innerHTML = "";
  const orders = [...(customer.orders || [])].reverse();
  if (orders.length === 0) {
    targetElement.innerHTML = "<li>No orders yet.</li>";
    return;
  }

  orders.forEach((order) => {
    const li = document.createElement("li");
    const baseAmount = Number(order.baseAmount ?? order.amount ?? 0);
    const discountPercent = Number(order.discountPercent ?? 0);
    const discountAmount = Number(order.discountAmount ?? 0);
    const payableAmount = Number(order.payableAmount ?? baseAmount);
    const creditsEarned = Number(order.creditsEarned ?? 0);
    const complimentaryText = (order.complimentaryRewards || []).length
      ? ` | Complimentary: ${(order.complimentaryRewards || []).join(", ")}`
      : "";
    const itemsText = (order.items || []).length
      ? ` | Items: ${(order.items || []).map((it) => `${it.name} x${it.quantity}`).join(", ")}`
      : "";
    const dayText = order.day ? `${order.day}, ` : "";
    li.textContent = `${formatCurrency(baseAmount)} - ${discountPercent}% (${formatCurrency(discountAmount)}) = ${formatCurrency(payableAmount)} | Credits +${creditsEarned}${complimentaryText}${itemsText} | ${dayText}${order.date} at ${order.time}`;
    targetElement.appendChild(li);
  });
}

function loadOwnerCustomerByPhone() {
  if (!isOwnerAuthenticated) return;
  const phone = normalizePhone(ownerPhoneInput.value);

  if (!phone) {
    updateOwnerSnapshot(null);
    return;
  }

  if (!isValidPhone(phone)) {
    setMessage(ownerMessage, "Phone number must be exactly 10 digits for lookup.", "error");
    updateOwnerSnapshot(null);
    return;
  }

  const data = loadData();
  const customer = data.customers[phone];
  if (!customer) {
    updateOwnerSnapshot(null);
    ownerHistory.innerHTML = "<li>No customer history found for this number.</li>";
    return;
  }

  setMessage(ownerMessage, "Customer history loaded.", "success");
  updateOwnerSnapshot(customer);
  renderOrderList(ownerHistory, customer);
}

function updateTodaySummary() {
  const data = loadData();
  const today = new Date().toISOString().slice(0, 10);
  let revenue = 0;
  let billsCount = 0;
  Object.values(data.customers).forEach((customer) => {
    (customer.orders || []).forEach((order) => {
      if (order.isoDate === today) {
        revenue += Number(order.payableAmount ?? order.amount ?? 0);
        billsCount += 1;
      }
    });
  });
  todayRevenue.textContent = formatCurrency(revenue);
  todayBills.textContent = String(billsCount);
}

function setMessage(element, text, type) {
  element.textContent = text;
  element.classList.remove("success", "error");
  if (type) element.classList.add(type);
}

function requireOwnerAccess(messageElement) {
  if (isOwnerAuthenticated) return true;
  const targetElement = messageElement || ownerAuthMessage;
  setMessage(targetElement, "Owner login required.", "error");
  return false;
}

function updateOwnerAuthUI() {
  const ownerOnlyTabs = document.querySelectorAll("[data-owner-only='true']");
  ownerOnlyTabs.forEach((tab) => {
    tab.classList.toggle("locked", !isOwnerAuthenticated);
    tab.classList.toggle("hidden", !isOwnerAuthenticated);
  });
  ownerAuthCard.classList.toggle("hidden", isOwnerAuthenticated);
  ownerLogoutBtn.classList.toggle("hidden", !isOwnerAuthenticated);
  if (isOwnerAuthenticated) {
    setMessage(ownerAuthMessage, "Owner logged in.", "success");
  } else {
    setMessage(ownerAuthMessage, "", "");
    document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((tab) => tab.classList.remove("active"));
  }
}

function showCelebration(message) {
  celebrationPopup.textContent = message || "🎉 Congrats! You unlocked a reward!";
  celebrationPopup.classList.remove("hidden");
  setTimeout(() => celebrationPopup.classList.add("hidden"), 2300);
}

function getUniqueVisitDates(customer) {
  const dates = new Set((customer.orders || []).map((o) => o.isoDate));
  return Array.from(dates).sort();
}

function hasConsecutiveDates(sortedDates, requiredDays) {
  if (sortedDates.length < requiredDays) return false;
  const lastDates = sortedDates.slice(-requiredDays);
  for (let i = 1; i < lastDates.length; i += 1) {
    const prev = new Date(`${lastDates[i - 1]}T00:00:00`);
    const curr = new Date(`${lastDates[i]}T00:00:00`);
    const diffDays = (curr - prev) / 86400000;
    if (diffDays !== 1) return false;
  }
  return true;
}

function calculateCredits(customer, amount, nowMeta, settings) {
  let credits = 0;
  const notes = [];

  let fixedCredit = 0;
  FIXED_CREDIT_THRESHOLDS.forEach((threshold) => {
    if (amount >= threshold) fixedCredit = Number(settings.fixedCredits[threshold]) || fixedCredit;
  });
  if (fixedCredit > 0) {
    credits += fixedCredit;
    notes.push(`Fixed bill slab credit +${fixedCredit}`);
  }

  customer.weeklyAwards = customer.weeklyAwards || {};
  WEEKLY_BILL_THRESHOLDS.forEach((threshold) => {
    if (amount < threshold) return;
    const countForThreshold = (customer.orders || []).filter(
      (order) => order.weekKey === nowMeta.weekKey && order.amount >= threshold
    ).length;
    const awardKey = `${nowMeta.weekKey}-${threshold}`;
    if (countForThreshold >= 2 && !customer.weeklyAwards[awardKey]) {
      const weeklyCredit = Number(settings.weeklyBillCredits[threshold]) || 0;
      if (weeklyCredit > 0) {
        credits += weeklyCredit;
        notes.push(`Twice-a-week ₹${threshold}+ credit +${weeklyCredit}`);
      }
      customer.weeklyAwards[awardKey] = true;
    }
  });

  customer.visitAwards = customer.visitAwards || {};
  const visitDates = getUniqueVisitDates(customer);
  if (hasConsecutiveDates(visitDates, 3)) {
    const key = `3day-${nowMeta.isoDate}`;
    if (!customer.visitAwards[key]) {
      const c = Number(settings.visitCredits.threeDays) || 0;
      if (c > 0) {
        credits += c;
        notes.push(`Continuous 3 days credit +${c}`);
      }
      customer.visitAwards[key] = true;
    }
  }
  if (hasConsecutiveDates(visitDates, 7)) {
    const key = `7day-${nowMeta.isoDate}`;
    if (!customer.visitAwards[key]) {
      const c = Number(settings.visitCredits.sevenDays) || 0;
      if (c > 0) {
        credits += c;
        notes.push(`Continuous 7 days credit +${c}`);
      }
      customer.visitAwards[key] = true;
    }
  }
  if (nowMeta.dayOfMonth === 10) {
    const key = `10th-${nowMeta.isoDate.slice(0, 7)}`;
    if (!customer.visitAwards[key]) {
      const c = Number(settings.visitCredits.tenthDay) || 0;
      if (c > 0) {
        credits += c;
        notes.push(`10th day bonus credit +${c}`);
      }
      customer.visitAwards[key] = true;
    }
  }
  return { credits, notes };
}

function calculateComplimentaryRewards(customer, nowMeta, settings) {
  const rewards = [];
  const rules = settings.visitFoodRewards || {};
  const orders = customer.orders || [];

  if (customer.visits === 1 && rules.firstVisit) {
    rewards.push(`1st Visit: ${rules.firstVisit}`);
  }

  const weeklyVisitCount = orders.filter((order) => order.weekKey === nowMeta.weekKey).length;
  if (weeklyVisitCount === 3 && rules.thirdWeek) {
    rewards.push(`3rd Visit in Week: ${rules.thirdWeek}`);
  }

  const currentMonth = nowMeta.isoDate.slice(0, 7);
  const monthlyVisitCount = orders.filter((order) => order.isoDate.slice(0, 7) === currentMonth).length;
  if (monthlyVisitCount === 10 && rules.tenthMonth) {
    rewards.push(`10th Visit in Month: ${rules.tenthMonth}`);
  }

  const currentDate = new Date(`${nowMeta.isoDate}T00:00:00`);
  const fiveMonthBack = new Date(currentDate);
  fiveMonthBack.setMonth(fiveMonthBack.getMonth() - 5);
  const fiveMonthVisitCount = orders.filter((order) => {
    const orderDate = new Date(`${order.isoDate}T00:00:00`);
    return orderDate >= fiveMonthBack && orderDate <= currentDate;
  }).length;
  if (fiveMonthVisitCount === 20 && rules.twentiethFiveMonths) {
    rewards.push(`20th Visit in 5 Months: ${rules.twentiethFiveMonths}`);
  }

  return rewards;
}

function getCustomerOfferProgress(customer, settings) {
  const progress = [];
  const foodRules = settings.visitFoodRewards || {};
  const totalVisits = customer.visits || 0;

  const weeklyVisitCount = (customer.orders || []).filter((order) => order.weekKey === getNowMeta().weekKey).length;
  const monthKey = getNowMeta().isoDate.slice(0, 7);
  const monthVisitCount = (customer.orders || []).filter((order) => order.isoDate.slice(0, 7) === monthKey).length;
  const nowDate = new Date(`${getNowMeta().isoDate}T00:00:00`);
  const fiveMonthBack = new Date(nowDate);
  fiveMonthBack.setMonth(fiveMonthBack.getMonth() - 5);
  const fiveMonthVisitCount = (customer.orders || []).filter((order) => {
    const orderDate = new Date(`${order.isoDate}T00:00:00`);
    return orderDate >= fiveMonthBack && orderDate <= nowDate;
  }).length;

  if (foodRules.firstVisit) {
    const remaining = Math.max(0, 1 - totalVisits);
    progress.push(remaining === 0
      ? `✅ 1st Visit Complimentary Unlocked: ${foodRules.firstVisit}`
      : `Visit ${remaining} more time for 1st Visit Complimentary: ${foodRules.firstVisit}`);
  }
  if (foodRules.thirdWeek) {
    const remaining = Math.max(0, 3 - weeklyVisitCount);
    progress.push(remaining === 0
      ? `✅ 3rd Visit in Week Complimentary Unlocked: ${foodRules.thirdWeek}`
      : `Visit ${remaining} more time this week for Complimentary: ${foodRules.thirdWeek}`);
  }
  if (foodRules.tenthMonth) {
    const remaining = Math.max(0, 10 - monthVisitCount);
    progress.push(remaining === 0
      ? `✅ 10th Visit in Month Complimentary Unlocked: ${foodRules.tenthMonth}`
      : `Visit ${remaining} more time this month for Complimentary: ${foodRules.tenthMonth}`);
  }
  if (foodRules.twentiethFiveMonths) {
    const remaining = Math.max(0, 20 - fiveMonthVisitCount);
    progress.push(remaining === 0
      ? `✅ 20th Visit in 5 Months Complimentary Unlocked: ${foodRules.twentiethFiveMonths}`
      : `Visit ${remaining} more time in 5 months for Complimentary: ${foodRules.twentiethFiveMonths}`);
  }

  return progress;
}

function renderCustomerRulesView(settings) {
  const fixedLines = FIXED_CREDIT_THRESHOLDS.map((t) => `- ₹${t}+ -> Credits ${settings.fixedCredits[t] || 0}`).join("<br>");
  const discountLines = DISCOUNT_THRESHOLDS.map((t) => `- ${t} points -> ${settings.discounts[t] || 0}% discount`).join("<br>");
  const visitingCreditsLines = [
    `- Continuous 3 days: ${settings.visitCredits.threeDays || 0} credits`,
    `- Continuous 7 days: ${settings.visitCredits.sevenDays || 0} credits`,
    `- 10th day of month: ${settings.visitCredits.tenthDay || 0} credits`
  ].join("<br>");
  const weeklySpentLines = WEEKLY_BILL_THRESHOLDS.map((t) => `- Bill ₹${t}+ twice in week -> ${settings.weeklyBillCredits[t] || 0} credits`).join("<br>");
  const foodLines = [
    `- 1st Visit: ${settings.visitFoodRewards.firstVisit || "Not set"}`,
    `- 3rd Visit in Week: ${settings.visitFoodRewards.thirdWeek || "Not set"}`,
    `- 10th Visit in Month: ${settings.visitFoodRewards.tenthMonth || "Not set"}`,
    `- 20th Visit in 5 Months: ${settings.visitFoodRewards.twentiethFiveMonths || "Not set"}`
  ].join("<br>");

  const menu = settings.menu || { veg: {}, nonVeg: {} };
  const renderMenuBlock = (title, sections) => {
    const names = Object.keys(sections || {});
    if (!names.length) return `<strong>${title}</strong><br>- No sections`;
    const lines = names.map((section) => {
      const items = (sections[section] || []).map((i) => `${i.name} (₹${Number(i.price).toFixed(2)})`).join(", ") || "No items";
      return `- ${section}: ${items}`;
    }).join("<br>");
    return `<strong>${title}</strong><br>${lines}`;
  };

  customerRulesView.innerHTML = `
    <p><strong>CREDITS FOR AMOUNT</strong><br>${fixedLines}</p>
    <p><strong>DISCOUNT MANAGEMENT</strong><br>${discountLines}</p>
    <p><strong>VISITING CREDITS MANAGEMENT</strong><br>${visitingCreditsLines}</p>
    <p><strong>WEEKLY SPENT CREDITS MANAGEMENT</strong><br>${weeklySpentLines}</p>
    <p><strong>MENU MANAGEMENT</strong><br>${renderMenuBlock("VEG", menu.veg)}<br><br>${renderMenuBlock("NON-VEG", menu.nonVeg)}</p>
    <p><strong>FOOD FOR VISITING</strong><br>${foodLines}</p>
  `;
}

function renderCustomerDashboard(phone) {
  const data = loadData();
  const customer = data.customers[phone];
  if (!customer) {
    customerDashboard.classList.add("hidden");
    return;
  }
  custPoints.textContent = String(customer.points);
  custCredits.textContent = String(customer.credits || 0);
  custVisits.textContent = String(customer.visits);
  custSpent.textContent = formatCurrency(customer.totalSpent);
  custRewardStatus.textContent = getDynamicRewardMessage(customer.points, data.settings);

  const next = getNextDiscountTier(customer.points, data.settings);
  let progress = 100;
  let text = "You reached maximum discount tier!";
  if (next) {
    const lowerThreshold = [...DISCOUNT_THRESHOLDS].reverse().find((threshold) => threshold < next.threshold) || 0;
    progress = ((customer.points - lowerThreshold) / (next.threshold - lowerThreshold)) * 100;
    progress = Math.max(0, Math.min(100, progress));
    text = `${next.threshold - customer.points} points needed for ${next.discount}% discount`;
  }
  rewardProgressBar.style.width = `${progress}%`;
  custProgressText.textContent = text;

  customerOffersProgress.innerHTML = "";
  const offerProgress = getCustomerOfferProgress(customer, data.settings);
  offerProgress.forEach((message) => {
    const li = document.createElement("li");
    li.textContent = message;
    customerOffersProgress.appendChild(li);
  });

  renderOrderList(orderHistory, customer);
  renderCustomerRulesView(data.settings);
  customerDashboard.classList.remove("hidden");
}

function addVisit(phone, amount, items) {
  const data = loadData();
  if (!data.customers[phone]) {
    data.customers[phone] = {
      phone,
      visits: 0,
      points: 0,
      credits: 0,
      totalSpent: 0,
      orders: [],
      visitAwards: {},
      weeklyAwards: {}
    };
  }
  const customer = data.customers[phone];
  customer.credits = customer.credits || 0;
  customer.visitAwards = customer.visitAwards || {};
  customer.weeklyAwards = customer.weeklyAwards || {};

  // Apply discount based on points before this bill.
  const billDiscountPercent = getCurrentDiscount(customer.points, data.settings);
  const discountAmount = Number(((amount * billDiscountPercent) / 100).toFixed(2));
  const payableAmount = Number((amount - discountAmount).toFixed(2));
  const beforeDiscount = billDiscountPercent;
  const earnedPoints = Math.floor(amount / 10);
  const now = getNowMeta();

  customer.visits += 1;
  customer.totalSpent += payableAmount;
  customer.points += earnedPoints;
  customer.orders.push({
    amount,
    baseAmount: amount,
    discountPercent: billDiscountPercent,
    discountAmount,
    payableAmount,
    day: now.day,
    date: now.date,
    time: now.time,
    isoDate: now.isoDate,
    weekKey: now.weekKey,
    creditsEarned: 0,
    complimentaryRewards: [],
    items: items || []
  });

  const creditResult = calculateCredits(customer, amount, now, data.settings);
  customer.credits += creditResult.credits;
  customer.orders[customer.orders.length - 1].creditsEarned = creditResult.credits;
  const complimentaryRewards = calculateComplimentaryRewards(customer, now, data.settings);
  customer.orders[customer.orders.length - 1].complimentaryRewards = complimentaryRewards;

  const afterDiscount = getCurrentDiscount(customer.points, data.settings);
  saveData(data);
  updateOwnerSnapshot(customer);
  updateTodaySummary();

  if (afterDiscount > beforeDiscount) {
    showCelebration(`🎉 Congrats! New discount unlocked: ${afterDiscount}%`);
  } else if (creditResult.credits > 0) {
    showCelebration(`🎉 Congrats! You earned ${creditResult.credits} credits`);
  }

  if (currentCustomerPhone === phone) {
    renderCustomerDashboard(phone);
  }

  return { customer, creditNotes: creditResult.notes, earnedPoints, complimentaryRewards };
}

ownerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!requireOwnerAccess(ownerMessage)) return;
  const phone = normalizePhone(ownerPhoneInput.value);
  const amount = getCurrentBillTotal();

  if (!phone) {
    setMessage(ownerMessage, "Please enter customer phone number.", "error");
    return;
  }
  if (!isValidPhone(phone)) {
    setMessage(ownerMessage, "Phone number must be exactly 10 digits.", "error");
    return;
  }
  if (!currentBillItems.length) {
    setMessage(ownerMessage, "Please add menu items before saving bill.", "error");
    return;
  }
  if (!isValidAmount(amount)) {
    setMessage(ownerMessage, "Total bill must be greater than 0.", "error");
    return;
  }

  const itemsForOrder = currentBillItems.map((item) => ({
    id: item.id,
    name: item.name,
    type: item.type,
    category: item.category,
    quantity: item.quantity,
    price: item.price,
    total: Number((item.price * item.quantity).toFixed(2))
  }));

  const result = addVisit(phone, amount, itemsForOrder);
  const notesText = result.creditNotes.length ? ` ${result.creditNotes.join(", ")}.` : "";
  const complimentaryText = result.complimentaryRewards.length
    ? ` Complimentary: ${result.complimentaryRewards.join(", ")}.`
    : "";
  const latestOrder = result.customer.orders[result.customer.orders.length - 1];
  setMessage(
    ownerMessage,
    `Visit added. Bill ${formatCurrency(latestOrder.baseAmount)} - ${latestOrder.discountPercent}% (${formatCurrency(latestOrder.discountAmount)}) = ${formatCurrency(latestOrder.payableAmount)}. Points +${result.earnedPoints}, Credits +${latestOrder.creditsEarned}.${notesText}${complimentaryText}`,
    "success"
  );
  ownerPhoneInput.value = phone;
  currentBillItems = [];
  renderBillItemsTable();
  renderOrderList(ownerHistory, result.customer);
});

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!requireOwnerAccess(settingsMessage)) return;
  const data = loadData();
  const newSettings = createDefaultSettings();
  const hotelName = hotelNameInput.value.trim();
  if (!hotelName) {
    setMessage(settingsMessage, "Please enter hotel name.", "error");
    return;
  }

  DISCOUNT_THRESHOLDS.forEach((threshold) => {
    newSettings.discounts[threshold] = getNumberInputValue(`discount-${threshold}`);
  });
  WEEKLY_BILL_THRESHOLDS.forEach((threshold) => {
    newSettings.weeklyBillCredits[threshold] = getNumberInputValue(`weekly-credit-${threshold}`);
  });
  FIXED_CREDIT_THRESHOLDS.forEach((threshold) => {
    newSettings.fixedCredits[threshold] = getNumberInputValue(`fixed-credit-${threshold}`);
  });
  newSettings.visitCredits.threeDays = getNumberInputValue("credit-three-days");
  newSettings.visitCredits.sevenDays = getNumberInputValue("credit-week");
  newSettings.visitCredits.tenthDay = getNumberInputValue("credit-tenth-day");
  newSettings.visitFoodRewards.firstVisit = foodFirstVisitInput.value.trim();
  newSettings.visitFoodRewards.thirdWeek = foodThirdWeekInput.value.trim();
  newSettings.visitFoodRewards.tenthMonth = foodTenthMonthInput.value.trim();
  newSettings.visitFoodRewards.twentiethFiveMonths = foodTwentiethFiveMonthsInput.value.trim();
  newSettings.ownerPassword = data.settings.ownerPassword || DEFAULT_OWNER_PASSWORD;
  newSettings.menu = data.settings.menu || { veg: {}, nonVeg: {} };
  newSettings.hotelName = hotelName;

  data.settings = newSettings;
  saveData(data);
  renderMenuSelect();
  renderMenuSettingsList();
  updateHotelNameUI();
  setMessage(settingsMessage, "Settings saved successfully. New visits will use these rules.", "success");
  if (currentCustomerPhone) renderCustomerDashboard(currentCustomerPhone);
});

ownerPasswordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!requireOwnerAccess(ownerPasswordMessage)) return;

  const currentPassword = currentOwnerPasswordInput.value.trim();
  const newPassword = newOwnerPasswordInput.value.trim();
  const confirmPassword = confirmOwnerPasswordInput.value.trim();

  if (!currentPassword || !newPassword || !confirmPassword) {
    setMessage(ownerPasswordMessage, "Please fill all password fields.", "error");
    return;
  }

  const data = loadData();
  const savedPassword = data.settings.ownerPassword || DEFAULT_OWNER_PASSWORD;
  if (currentPassword !== savedPassword) {
    setMessage(ownerPasswordMessage, "Current password is incorrect.", "error");
    return;
  }

  if (newPassword.length < 4) {
    setMessage(ownerPasswordMessage, "New password must be at least 4 characters.", "error");
    return;
  }

  if (newPassword !== confirmPassword) {
    setMessage(ownerPasswordMessage, "New password and confirm password do not match.", "error");
    return;
  }

  data.settings.ownerPassword = newPassword;
  saveData(data);
  currentOwnerPasswordInput.value = "";
  newOwnerPasswordInput.value = "";
  confirmOwnerPasswordInput.value = "";
  setMessage(ownerPasswordMessage, "Owner password updated successfully.", "success");
});

resetSettingsBtn.addEventListener("click", () => {
  if (!requireOwnerAccess(settingsMessage)) return;
  const confirmed = window.confirm("Reset all owner discount and credit settings to default values?");
  if (!confirmed) return;

  const data = loadData();
  data.settings = createDefaultSettings();
  saveData(data);
  fillSettingsValues();
  renderMenuSelect();
  renderMenuSettingsList();
  currentBillItems = [];
  renderBillItemsTable();
  updateHotelNameUI();
  setMessage(settingsMessage, "Settings reset to default values.", "success");

  if (currentCustomerPhone) {
    renderCustomerDashboard(currentCustomerPhone);
  }
});

clearDataBtn.addEventListener("click", () => {
  if (!requireOwnerAccess(settingsMessage)) return;
  const confirmed = window.confirm("Clear all customer data and settings? This action cannot be undone.");
  if (!confirmed) return;

  const enteredPassword = window.prompt("Enter owner password to confirm clear all data:");
  if (enteredPassword === null) {
    setMessage(settingsMessage, "Clear data cancelled.", "error");
    return;
  }
  const ownerPassword = loadData().settings.ownerPassword || DEFAULT_OWNER_PASSWORD;
  if (enteredPassword !== ownerPassword) {
    setMessage(settingsMessage, "Incorrect password. Data not cleared.", "error");
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  const freshData = ensureDataShape({});
  saveData(freshData);
  fillSettingsValues();
  renderMenuSelect();
  renderMenuSettingsList();
  currentBillItems = [];
  renderBillItemsTable();
  updateHotelNameUI();
  resetOwnerView();
  setMessage(ownerMessage, "", "");
  setMessage(settingsMessage, "All app data cleared successfully.", "success");
  showCelebration("✅ All data cleared");
});

addItemBtn.addEventListener("click", () => {
  if (!requireOwnerAccess(ownerMessage)) return;
  const selectedMenuId = menuItemSelect.value;
  const qty = Number(menuItemQty.value);

  if (!selectedMenuId) {
    setMessage(ownerMessage, "Please select a menu item.", "error");
    return;
  }
  if (!Number.isFinite(qty) || qty <= 0) {
    setMessage(ownerMessage, "Quantity must be greater than 0.", "error");
    return;
  }

  const menuItem = getMenuItems().find((item) => item.id === selectedMenuId);
  if (!menuItem) {
    setMessage(ownerMessage, "Selected menu item is not available.", "error");
    return;
  }

  const existing = currentBillItems.find((item) => item.id === selectedMenuId);
  if (existing) {
    existing.quantity += Math.floor(qty);
  } else {
    currentBillItems.push({
      id: menuItem.id,
      name: menuItem.name,
      type: menuItem.type,
      category: menuItem.category,
      price: Number(menuItem.price),
      quantity: Math.floor(qty)
    });
  }

  menuItemQty.value = "1";
  setMessage(ownerMessage, "Item added to bill.", "success");
  renderBillItemsTable();
});

billItemsBody.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  const index = Number(target.dataset.index);
  if (!Number.isFinite(index)) return;

  const nextQty = Number(target.value);
  if (!Number.isFinite(nextQty) || nextQty <= 0) return;
  currentBillItems[index].quantity = Math.floor(nextQty);
  renderBillItemsTable();
});

billItemsBody.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const removeIndex = Number(target.getAttribute("data-remove-index"));
  if (!Number.isFinite(removeIndex)) return;
  currentBillItems.splice(removeIndex, 1);
  renderBillItemsTable();
});

addMenuSectionBtn.addEventListener("click", () => {
  if (!requireOwnerAccess(menuEditorMessage)) return;
  const sectionName = menuSectionNameInput.value.trim();
  if (!sectionName) {
    setMessage(menuEditorMessage, "Please enter section name.", "error");
    return;
  }

  const data = loadData();
  const menu = data.settings.menu || { veg: {}, nonVeg: {} };
  const category = selectedMenuCategory;
  menu[category] = menu[category] || {};
  if (menu[category][sectionName]) {
    setMessage(menuEditorMessage, "Section already exists.", "error");
    return;
  }
  menu[category][sectionName] = [];
  data.settings.menu = menu;
  saveData(data);
  menuSectionNameInput.value = "";
  renderMenuSettingsList();
  renderMenuSelect();
  setMessage(menuEditorMessage, "Section added.", "success");
});

addMenuItemSimpleBtn.addEventListener("click", () => {
  if (!requireOwnerAccess(menuEditorMessage)) return;
  const sectionName = selectedSectionName;
  const itemName = menuItemNameInput.value.trim();
  const price = Number(menuItemPriceInput.value);
  if (!sectionName) {
    setMessage(menuEditorMessage, "Please select a section first.", "error");
    return;
  }
  if (!itemName) {
    setMessage(menuEditorMessage, "Please enter item name.", "error");
    return;
  }
  if (!Number.isFinite(price) || price <= 0) {
    setMessage(menuEditorMessage, "Please enter valid price.", "error");
    return;
  }

  const data = loadData();
  const menu = data.settings.menu || { veg: {}, nonVeg: {} };
  const category = selectedMenuCategory;
  menu[category] = menu[category] || {};
  if (!menu[category][sectionName]) {
    setMessage(menuEditorMessage, "Section not found. Create section first.", "error");
    return;
  }

  menu[category][sectionName].push({
    id: `m${Date.now()}`,
    name: itemName,
    price: Number(price.toFixed(2))
  });
  data.settings.menu = menu;
  saveData(data);
  menuItemNameInput.value = "";
  menuItemPriceInput.value = "";
  renderMenuSettingsList();
  renderMenuSelect();
  setMessage(menuEditorMessage, "Item added.", "success");
});

menuStructureView.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const removeSectionValue = target.getAttribute("data-remove-section");
  if (removeSectionValue) {
    const [category, sectionName] = removeSectionValue.split("|");
    const data = loadData();
    const menu = data.settings.menu || { veg: {}, nonVeg: {} };
    if (menu[category] && menu[category][sectionName]) {
      const removedIds = (menu[category][sectionName] || []).map((item) => item.id);
      delete menu[category][sectionName];
      data.settings.menu = menu;
      saveData(data);
      currentBillItems = currentBillItems.filter((item) => !removedIds.includes(item.id));
      renderBillItemsTable();
      renderMenuSettingsList();
      renderMenuSelect();
      setMessage(menuEditorMessage, "Section deleted.", "success");
    }
    return;
  }

  const removeItemValue = target.getAttribute("data-remove-item");
  if (removeItemValue) {
    const [category, sectionName, itemId] = removeItemValue.split("|");
    const data = loadData();
    const menu = data.settings.menu || { veg: {}, nonVeg: {} };
    if (!menu[category] || !menu[category][sectionName]) return;
    menu[category][sectionName] = menu[category][sectionName].filter((item) => item.id !== itemId);
    data.settings.menu = menu;
    saveData(data);
    currentBillItems = currentBillItems.filter((item) => item.id !== itemId);
    renderBillItemsTable();
    renderMenuSettingsList();
    renderMenuSelect();
    setMessage(menuEditorMessage, "Item deleted.", "success");
    return;
  }

  const sectionValue = target.closest("[data-select-section]")?.getAttribute("data-select-section");
  if (!sectionValue) return;
  const [category, sectionName] = sectionValue.split("|");
  if (category !== selectedMenuCategory) return;
  selectedSectionName = sectionName;
  selectedMenuSection.textContent = sectionName;
  renderMenuSettingsList();
});

customerLoginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = normalizePhone(customerPhoneInput.value);
  if (!phone) {
    setMessage(customerMessage, "Please enter your phone number.", "error");
    customerDashboard.classList.add("hidden");
    return;
  }
  if (!isValidPhone(phone)) {
    setMessage(customerMessage, "Phone number must be exactly 10 digits.", "error");
    customerDashboard.classList.add("hidden");
    return;
  }
  const data = loadData();
  if (!data.customers[phone]) {
    setMessage(customerMessage, "No customer found for this phone number.", "error");
    customerDashboard.classList.add("hidden");
    return;
  }
  currentCustomerPhone = phone;
  setMessage(customerMessage, "Login successful. Dashboard loaded.", "success");
  renderCustomerDashboard(phone);
});

ownerLoginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredPassword = ownerPasswordInput.value.trim();
  if (!enteredPassword) {
    setMessage(ownerAuthMessage, "Please enter owner password.", "error");
    return;
  }
  const data = loadData();
  const ownerPassword = data.settings.ownerPassword || DEFAULT_OWNER_PASSWORD;
  if (enteredPassword !== ownerPassword) {
    setMessage(ownerAuthMessage, "Incorrect owner password.", "error");
    return;
  }
  isOwnerAuthenticated = true;
  sessionStorage.setItem(OWNER_SESSION_KEY, "true");
  ownerPasswordInput.value = "";
  updateOwnerAuthUI();
  document.querySelector("[data-tab='owner-panel']").click();
});

ownerLogoutBtn.addEventListener("click", () => {
  isOwnerAuthenticated = false;
  sessionStorage.removeItem(OWNER_SESSION_KEY);
  updateOwnerAuthUI();
});

document.querySelectorAll(".tab-btn").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.ownerOnly === "true" && !isOwnerAuthenticated) {
      setMessage(ownerAuthMessage, "Please login as owner to open this tab.", "error");
      return;
    }
    document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});

enterAppBtn.addEventListener("click", () => {
  openApp();
});

menuVegBtn.addEventListener("click", () => {
  setMenuCategory("veg");
  renderMenuSettingsList();
});

menuNonVegBtn.addEventListener("click", () => {
  setMenuCategory("nonVeg");
  renderMenuSettingsList();
});

ownerPhoneInput.addEventListener("input", loadOwnerCustomerByPhone);
ownerPhoneInput.addEventListener("blur", loadOwnerCustomerByPhone);

buildSettingsUI();
fillSettingsValues();
setMenuCategory("veg");
renderMenuSelect();
renderMenuSettingsList();
renderBillItemsTable();
updateHotelNameUI();
updateOwnerAuthUI();
updateOwnerSnapshot(null);
updateTodaySummary();
