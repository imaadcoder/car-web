const toyotaImage = (model) =>
  `https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/relative/2026/${model}/base.png?wid=1140&hei=600&fmt=jpg&fit=crop`;
const assetImage = (asset) => `https://delivery.tcom.assetscs.toyota.com/adobe/assets/urn:aaid:aem:${asset}`;

const cars = [
  { name: "Glanza", type: "Hatchback", category: "hatchback", price: 684000, market: "INDIA", tag: "CITY ICON", power: "Petrol / CNG", transmission: "MT / AMT", image: "https://static3.toyotabharat.com/images/homepage/services/new-glanza-whats-awesome-547x306.webp", description: "A confident hatchback with everyday ease and room for every city run." },
  { name: "Urban Cruiser Taisor", type: "Compact SUV", category: "suv", price: 773000, market: "INDIA", tag: "URBAN ENERGY", power: "Petrol / CNG", transmission: "MT / AT", image: assetImage("9f109e09-272d-4d82-9f41-fa8c46349334/as/MY27_Corolla-Cross_US_XLE-Gas-AWD_6306_0D25_03_6K.png"), description: "A bold compact crossover with expressive design and a versatile spirit." },
  { name: "Rumion", type: "MPV", category: "suv", price: 1029000, market: "INDIA", tag: "ROOM FOR MORE", power: "Petrol / CNG", transmission: "MT / AT", image: toyotaImage("sienna"), description: "Thoughtful space and flexible seating make this MPV a natural fit for shared journeys." },
  { name: "Urban Cruiser Hyryder", type: "SUV", category: "suv", price: 1094000, market: "INDIA", tag: "HYBRID SPIRIT", power: "Petrol / Strong Hybrid", transmission: "MT / AT", image: toyotaImage("rav4"), description: "A refined SUV with a choice of powertrains, composed road manners and room for the open road." },
  { name: "Urban Cruiser Ebella", type: "Electric SUV", category: "suv", price: null, market: "INDIA", tag: "ELECTRIC NEXT", power: "Battery Electric", transmission: "Automatic", image: assetImage("7e1fbc1b-714e-491f-8c12-8e07cb48b525/as/MY27_BZ_US_Limited-AWD_2882_0089_03_6K.png"), description: "Toyota's all-electric SUV offering for India. Ask a local dealer about current variants, launch details and pricing." },
  { name: "Innova Crysta", type: "MPV", category: "suv", price: 1899000, market: "INDIA", tag: "MADE FOR MILES", power: "Diesel", transmission: "MT", image: toyotaImage("highlander"), description: "A trusted long-distance companion with generous space and enduring comfort." },
  { name: "Innova Hycross", type: "MPV", category: "suv", price: 1916000, market: "INDIA", tag: "PREMIUM HYBRID", power: "Petrol / Strong Hybrid", transmission: "CVT / e-CVT", image: assetImage("80068f1b-20ec-4ea5-96c2-bff9a50365a4/as/MY27_Grand-Highlander_US_Platinum-AWD_6712_0089_03_6K.png"), description: "A premium, spacious MPV pairing an elevated cabin experience with an available strong-hybrid powertrain." },
  { name: "Fortuner", type: "SUV", category: "suv", price: 3365000, market: "INDIA", tag: "OWN THE HORIZON", power: "Petrol / Diesel", transmission: "MT / AT", image: assetImage("55da69ef-5414-4c4d-8082-9c7c399aa598/as/MY27_4Runner_US_Limited-4WD_8668_03U5_03_6K.png"), description: "A commanding SUV built for confident journeys, with road presence to make every arrival count." },
  { name: "Fortuner Legender", type: "Premium SUV", category: "suv", price: null, market: "INDIA", tag: "DISTINCTIVE EDGE", power: "Diesel", transmission: "AT", image: assetImage("55da69ef-5414-4c4d-8082-9c7c399aa598/as/MY27_4Runner_US_Limited-4WD_8668_03U5_03_6K.png"), description: "A more distinctive Fortuner expression. Confirm the latest edition and price with an authorised Toyota India dealer." },
  { name: "Hilux", type: "Pick-up", category: "pickup", price: 2865000, market: "INDIA", tag: "BUILT FOR MORE", power: "Diesel", transmission: "MT / AT", image: assetImage("5454b6bb-3cec-422b-9a93-eef09854e1ce/as/MY27_Tacoma_US_TRD-Sport-Gas-2WD-AT-DoubleCab-5ftBed_7148_08X0_03_6K.png"), description: "A capable pick-up built for demanding journeys, hard work and the long way around." },
  { name: "Camry", type: "Premium Sedan", category: "sedan", price: 4790000, market: "INDIA", tag: "QUIET AUTHORITY", power: "Strong Hybrid", transmission: "e-CVT", image: assetImage("fc38cc08-6250-4321-99a9-791b6aab4f9b/as/MY27_Camry_US_Nightshade-Hybrid-4WD_2551_03U5_03_6K.png"), description: "A beautifully composed hybrid sedan where refined performance meets a calm, considered cabin." },
  { name: "Vellfire", type: "Luxury MPV", category: "suv", price: 12280000, market: "INDIA", tag: "FIRST-CLASS ARRIVAL", power: "Strong Hybrid", transmission: "e-CVT", image: toyotaImage("sienna"), description: "A private-lounge take on travel, designed around generous space and an exceptionally considered ride." },
  { name: "Land Cruiser 300", type: "Luxury SUV", category: "suv", price: 23400000, market: "INDIA", tag: "THE LEGEND", power: "Diesel", transmission: "Automatic", image: assetImage("83017a6d-a6af-41b7-b206-85328ea7b071/as/MY27_Land-Cruiser_US_Land-Cruiser-Hybrid-4x4_6167_02ZD_03_6K.png"), description: "A legendary off-road nameplate with an unmistakable sense of occasion and capability." },
  { name: "Corolla", type: "Sedan", category: "sedan", market: "GLOBAL", tag: "WORLDWIDE ICON", power: "Gas / Hybrid", transmission: "CVT", image: assetImage("a4787977-6f87-4ba9-95e2-07b3ca5e2991/as/MY27_Corolla_US_XSE-Gas-2WD_1866_0MA5_03_6K.png"), description: "A globally loved compact sedan with a long-running reputation for everyday dependability." },
  { name: "Corolla Hatchback", type: "Hatchback", category: "hatchback", market: "GLOBAL", tag: "CITY, REIMAGINED", power: "Gas", transmission: "MT / CVT", image: assetImage("e0703724-abff-4b46-97a3-d42bd9edbf20/as/MY27_Corolla-Hatchback_US_XSE-2WD_6274_0MA2_03_6K.png"), description: "Compact proportions and a spirited character, with the everyday practicality of a hatchback." },
  { name: "Corolla Cross", type: "Compact SUV", category: "suv", market: "GLOBAL", tag: "EVERYDAY VERSATILITY", power: "Gas / Hybrid", transmission: "CVT", image: assetImage("9f109e09-272d-4d82-9f41-fa8c46349334/as/MY27_Corolla-Cross_US_XLE-Gas-AWD_6306_0D25_03_6K.png"), description: "A compact crossover that blends a flexible cabin with an easy-to-live-with footprint." },
  { name: "Prius", type: "Hybrid Hatchback", category: "hatchback", market: "GLOBAL", tag: "HYBRID ORIGINAL", power: "Hybrid / Plug-in Hybrid", transmission: "e-CVT", image: assetImage("9981bb1f-7b7d-4c20-9696-86d896f0c3cc/as/MY27_Prius_US_Limited-AWD_1268_01L0_03_6K.png"), description: "A modern, aerodynamic hybrid with a distinctive silhouette and electrified performance." },
  { name: "bZ", type: "Electric SUV", category: "suv", market: "GLOBAL", tag: "ALL-ELECTRIC", power: "Battery Electric", transmission: "Automatic", image: assetImage("7e1fbc1b-714e-491f-8c12-8e07cb48b525/as/MY27_BZ_US_Limited-AWD_2882_0089_03_6K.png"), description: "A fully electric Toyota SUV designed around a quiet drive and an all-electric powertrain." },
  { name: "Crown", type: "Premium Sedan", category: "sedan", market: "GLOBAL", tag: "ELEVATED BY DESIGN", power: "Hybrid", transmission: "e-CVT", image: assetImage("eb819813-89c3-41f1-ac51-09df4263fa69/as/MY27_Crown_US_LIMITED-Hybrid-AWD_4020_01L5_02_6K.png"), description: "A distinctive hybrid sedan with a confident stance and a thoughtfully elevated cabin." },
  { name: "Crown Signia", type: "Premium Crossover", category: "suv", market: "GLOBAL", tag: "REFINED ESCAPE", power: "Hybrid", transmission: "e-CVT", image: assetImage("335e4431-76a3-4e4e-8c17-aa056e7dc4e9/as/MY27_Toyota-Crown-Signia_US_LIMITED-Hybrid-AWD_4041_02XZ_03_6K.png"), description: "A polished, hybrid-powered crossover made for everyday comfort and open-road weekends." },
  { name: "Highlander", type: "Mid-size SUV", category: "suv", market: "GLOBAL", tag: "FAMILY, IN FULL", power: "Hybrid", transmission: "e-CVT", image: toyotaImage("highlander"), description: "A versatile three-row SUV with flexible space for families, friends and the miles ahead." },
  { name: "Grand Highlander", type: "Three-row SUV", category: "suv", market: "GLOBAL", tag: "ROOM FOR EVERYONE", power: "Gas / Hybrid", transmission: "Automatic", image: assetImage("80068f1b-20ec-4ea5-96c2-bff9a50365a4/as/MY27_Grand-Highlander_US_Platinum-AWD_6712_0089_03_6K.png"), description: "A larger three-row SUV designed to make room for passengers, luggage and big plans." },
  { name: "4Runner", type: "Off-road SUV", category: "suv", market: "GLOBAL", tag: "TRAIL TESTED", power: "Gas / Hybrid", transmission: "Automatic", image: assetImage("55da69ef-5414-4c4d-8082-9c7c399aa598/as/MY27_4Runner_US_Limited-4WD_8668_03U5_03_6K.png"), description: "A body-on-frame SUV built for rugged trails, outdoor escapes and ambitious routes." },
  { name: "Sequoia", type: "Full-size SUV", category: "suv", market: "GLOBAL", tag: "BIG-SKY CAPABILITY", power: "Hybrid", transmission: "Automatic", image: assetImage("3a2a46dd-6e7e-4427-9643-4939314a4bd6/as/MY27_Sequoia_US_SR5-Hybrid-4WD_7947_06X3_03_6K.png"), description: "A full-size hybrid SUV with generous space and the confidence to take on a big journey." },
  { name: "Tacoma", type: "Mid-size Pick-up", category: "pickup", market: "GLOBAL", tag: "READY FOR THE ROUGH", power: "Gas / i-FORCE MAX Hybrid", transmission: "MT / AT", image: assetImage("5454b6bb-3cec-422b-9a93-eef09854e1ce/as/MY27_Tacoma_US_TRD-Sport-Gas-2WD-AT-DoubleCab-5ftBed_7148_08X0_03_6K.png"), description: "A versatile pick-up with purposeful capability, modern utility and an adventurous streak." },
  { name: "Tundra", type: "Full-size Pick-up", category: "pickup", market: "GLOBAL", tag: "FULL-SIZE PRESENCE", power: "Gas / i-FORCE MAX Hybrid", transmission: "Automatic", image: assetImage("950f110e-8db1-4ee1-8114-406dea8dfba8/as/MY27_Tundra_US_SR5-Gas-4WD-CM-5ft_TH_8361_01G3_03_6K.png"), description: "A full-size truck engineered for big jobs, big hauls and big open-road horizons." },
  { name: "Sienna", type: "Hybrid Minivan", category: "suv", market: "GLOBAL", tag: "SPACE TO SHARE", power: "Hybrid", transmission: "e-CVT", image: toyotaImage("sienna"), description: "A spacious hybrid people-mover with flexible storage and family-friendly comfort." },
  { name: "Mirai", type: "Fuel-cell Sedan", category: "sedan", market: "GLOBAL", tag: "HYDROGEN IN MOTION", power: "Hydrogen Fuel Cell", transmission: "Automatic", image: toyotaImage("mirai"), description: "A refined fuel-cell electric sedan that produces zero tailpipe emissions." },
  { name: "GR Corolla", type: "Performance Hatchback", category: "hatchback", market: "GLOBAL", tag: "GAZOO RACING", power: "Turbo Petrol", transmission: "MT / AT", image: toyotaImage("grcorolla"), description: "A rally-inspired performance hatchback developed with the Toyota Gazoo Racing spirit." },
  { name: "GR Supra", type: "Sports Car", category: "sports", market: "GLOBAL", tag: "PURE DRIVING", power: "Turbo Petrol", transmission: "MT / AT", image: toyotaImage("grsupra"), description: "A driver-focused sports car shaped by Toyota's performance heritage." }
];
cars.forEach((car) => {
  if (typeof car.price !== "number") car.price = null;
});

const accessories = [
  { id: "mats", name: "All-weather floor mats", price: 7490, icon: "⌁", note: "A neat, easy-clean layer for every journey." },
  { id: "dashcam", name: "Drive recorder", price: 12990, icon: "◉", note: "A little extra peace of mind on the road." },
  { id: "organiser", name: "Boot organiser", price: 3990, icon: "▤", note: "Keep the essentials in their place." },
  { id: "carekit", name: "Interior care kit", price: 2490, icon: "✧", note: "A considered clean for the cabin." }
];

const sampleOrders = {
  "TM-2048": { part: "Genuine front brake pad set", model: "Fortuner · 2022", status: "IN TRANSIT", step: 2, update: "Departed regional parts hub · 14 Nov" },
  "TM-7316": { part: "Cabin air filter", model: "Innova Hycross · 2024", status: "READY FOR FITMENT", step: 3, update: "Received at your service centre · 13 Nov" }
};

const money = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const formatPrice = (amount) => `₹${money.format(amount)}`;
const carGrid = document.querySelector("#carGrid");
const toast = document.querySelector("#toast");
const dialog = document.querySelector("#carDialog");
const dialogContent = document.querySelector("#dialogContent");
let activeFilter = "all";
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3300);
}

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.warn(`Could not read saved ${key} data.`, error);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key} data.`, error);
    showToast("This browser could not save your request. Please try again or contact your dealer.");
    return false;
  }
}

function renderCars() {
  const sort = document.querySelector("#carSort").value;
  let visibleCars = cars.filter((car) => activeFilter === "all" || car.category === activeFilter);
  if (sort === "price-low") visibleCars = [...visibleCars].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort === "price-high") visibleCars = [...visibleCars].sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  carGrid.replaceChildren();
  if (!visibleCars.length) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = "No models match this selection.";
    carGrid.append(message);
    return;
  }
  visibleCars.forEach((car) => {
    const index = String(cars.indexOf(car) + 1).padStart(2, "0");
    const card = document.createElement("article");
    card.className = "car-card";
    const price = car.price === null ? "PRICE ON REQUEST" : formatPrice(car.price);
    const priceNote = car.price === null ? "Regional price & availability" : "Indicative India ex-showroom*";
    card.innerHTML = `
      <div class="car-photo"><img src="${car.image}" alt="${car.name} — official Toyota vehicle photo" loading="lazy" onerror="this.closest('.car-photo').classList.add('image-unavailable');this.remove()"><span class="car-tag">${car.tag}</span><span class="car-index">TMR / ${index}</span></div>
      <div class="car-info"><p class="car-type">${car.type}</p><h3>${car.name}</h3>
      <div class="car-market">${car.market} COLLECTION</div>
      <div class="car-meta"><span>${car.power}</span><span>${car.transmission}</span></div>
      <div class="car-price ${car.price === null ? "price-request" : ""}">${price} <small>${car.price === null ? "" : "starting*"}</small></div>
      <div class="car-card-foot"><small>${priceNote}</small><button class="car-details" data-car="${car.name}">DISCOVER MODEL ↗</button></div></div>`;
    carGrid.append(card);
  });
}

function openCarDetails(car) {
  dialogContent.innerHTML = `
    <div class="dialog-photo"><img src="${car.image}" alt="${car.name} — official Toyota vehicle photo"></div>
    <div class="dialog-copy"><p class="car-type">${car.tag} / ${car.type}</p><h2>${car.name}</h2><p>${car.description}</p>
    <p class="car-meta">${car.power} &nbsp;·&nbsp; ${car.transmission}</p><div class="dialog-price">${car.price === null ? "PRICE ON REQUEST" : `${formatPrice(car.price)} <small>starting ex-showroom*</small>`}</div>
    <div class="dialog-actions"><button class="button button-gold" data-book-model="${car.name}">REQUEST A SERVICE SLOT <span>→</span></button><button class="button" data-dialog-close>KEEP EXPLORING</button></div>
    <p class="price-disclaimer">${car.price === null
      ? "International model shown for range discovery. Local availability and pricing vary by market; confirm details with an authorised Toyota dealer."
      : "Indicative India starting price. Confirm current city pricing, variant and availability with an authorised Toyota dealer."}</p></div>`;
  dialog.showModal();
}

carGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-car]");
  if (button) openCarDetails(cars.find((car) => car.name === button.dataset.car));
});
document.querySelectorAll(".filter-tab").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-tab").forEach((tab) => tab.classList.toggle("active", tab === button));
  renderCars();
}));
document.querySelector("#carSort").addEventListener("change", renderCars);
document.querySelector("#dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog || event.target.closest("[data-dialog-close]")) dialog.close();
  const booking = event.target.closest("[data-book-model]");
  if (booking) {
    const modelSelect = document.querySelector('#serviceForm select[name="model"]');
    modelSelect.value = booking.dataset.bookModel;
    dialog.close();
    document.querySelector("#service").scrollIntoView({ behavior: "smooth" });
    document.querySelector("#serviceForm input[name='name']").focus({ preventScroll: true });
  }
});

document.querySelectorAll('#serviceForm select[name="model"], #partOrderForm select[name="model"]').forEach((select) => {
  cars.forEach((car) => select.add(new Option(car.name, car.name)));
});
const serviceDate = document.querySelector("#serviceDate");
const today = new Date();
serviceDate.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

document.querySelector("#serviceForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const request = Object.fromEntries(new FormData(form));
  request.reference = `SR-${String(Date.now()).slice(-6)}`;
  request.createdAt = new Date().toISOString();
  const requests = readStorage("toyotaServiceRequests", []);
  requests.unshift(request);
  if (!saveStorage("toyotaServiceRequests", requests)) return;
  document.querySelector("#serviceStatus").textContent = `Request ${request.reference} saved on this device. Your selected Toyota dealer still needs to confirm the appointment.`;
  form.reset();
  serviceDate.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  showToast(`Service request ${request.reference} saved.`);
});

document.querySelector("#assistanceForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const request = Object.fromEntries(new FormData(form));
  request.reference = `RA-${String(Date.now()).slice(-6)}`;
  request.createdAt = new Date().toISOString();
  const requests = readStorage("toyotaRoadsideRequests", []);
  requests.unshift(request);
  if (!saveStorage("toyotaRoadsideRequests", requests)) return;
  document.querySelector("#assistanceStatus").textContent = `Request ${request.reference} saved on this device. This demo has not contacted a roadside team.`;
  form.reset();
  showToast(`Assistance request ${request.reference} saved on this device.`);
});

function showOrder(reference) {
  const order = sampleOrders[reference.toUpperCase()] || readStorage("toyotaPartOrders", {})[reference.toUpperCase()];
  const result = document.querySelector("#trackingResult");
  if (!order) {
    result.innerHTML = `<div class="tracking-empty"><span class="track-icon">?</span><strong>WE COULDN'T FIND THAT REFERENCE.</strong><p>Check the code from your service centre or try one of the sample references.</p></div>`;
    return;
  }
  const steps = ["Order placed", "Preparing", "In transit", "At service centre"];
  result.innerHTML = `
    <div class="tracking-order-head"><strong>ORDER ${reference.toUpperCase()}</strong><span class="order-state">${order.status}</span></div>
    <p class="order-part">${order.part}<span>${order.model} &nbsp;·&nbsp; ${order.update}</span></p>
    <div class="order-steps">${steps.map((step, index) => `<div class="order-step ${index <= order.step ? "done" : ""} ${index === order.step ? "current" : ""}">${step}</div>`).join("")}</div>`;
}
document.querySelector("#trackForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  showOrder(document.querySelector("#trackingId").value.trim());
});
document.querySelectorAll("[data-track]").forEach((button) => button.addEventListener("click", () => {
  document.querySelector("#trackingId").value = button.dataset.track;
  showOrder(button.dataset.track);
}));
document.querySelector("#partOrderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const request = Object.fromEntries(new FormData(form));
  const reference = `PT-${String(Date.now()).slice(-6)}`;
  const orders = readStorage("toyotaPartOrders", {});
  orders[reference] = {
    part: request.part,
    model: `${request.model} · ${request.centre}`,
    status: "ORDER PLACED",
    step: 0,
    update: `Recorded on this device · ${new Date().toLocaleDateString("en-IN")}`
  };
  if (!saveStorage("toyotaPartOrders", orders)) return;
  document.querySelector("#trackingId").value = reference;
  showOrder(reference);
  form.reset();
  showToast(`Demo part order saved. Your tracking reference is ${reference}.`);
});

const cart = readStorage("toyotaAccessoryCart", {});
const accessoryList = document.querySelector("#accessoryList");
accessories.forEach((item) => {
  const card = document.createElement("article");
  card.className = "accessory-item";
  card.innerHTML = `<div><span class="accessory-icon" aria-hidden="true">${item.icon}</span><h3>${item.name}</h3><p>${item.note}</p></div><div class="accessory-bottom"><strong>${formatPrice(item.price)}</strong><button class="add-accessory" data-add="${item.id}" aria-label="Add ${item.name} to your edit">+</button></div>`;
  accessoryList.append(card);
});

function renderCart() {
  const container = document.querySelector("#cartItems");
  container.replaceChildren();
  let count = 0;
  let total = 0;
  accessories.forEach((item) => {
    const quantity = Number.isInteger(cart[item.id]) ? Math.max(0, cart[item.id]) : 0;
    if (!quantity) return;
    count += quantity;
    total += quantity * item.price;
    const row = document.createElement("div");
    row.className = "cart-line";
    const label = document.createElement("span");
    label.textContent = `${item.name} × ${quantity}`;
    const amount = document.createElement("span");
    amount.textContent = formatPrice(item.price * quantity);
    const remove = document.createElement("button");
    remove.className = "cart-remove";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove one ${item.name}`);
    remove.addEventListener("click", () => updateCart(item.id, -1));
    amount.append(remove);
    row.append(label, amount);
    container.append(row);
  });
  if (!count) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.innerHTML = "Your edit starts here.<br />Add an accessory to see it here.";
    container.append(empty);
  }
  document.querySelector("#cartCount").textContent = String(count);
  document.querySelector("#cartTotal").textContent = formatPrice(total);
}

function updateCart(id, delta) {
  cart[id] = Math.max(0, (Number.isInteger(cart[id]) ? cart[id] : 0) + delta);
  if (!cart[id]) delete cart[id];
  if (saveStorage("toyotaAccessoryCart", cart)) renderCart();
}
accessoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  updateCart(button.dataset.add, 1);
  showToast("Added to your edit.");
});
document.querySelector("#checkoutButton").addEventListener("click", () => {
  if (!Object.keys(cart).length) {
    showToast("Add an accessory to your edit first.");
    return;
  }
  showToast("Your edit is ready. Ask the assistant or contact a Toyota dealer for fitment and a confirmed quote.");
  document.querySelector("#chatPanel").classList.add("open");
  document.querySelector("#chatPanel").setAttribute("aria-hidden", "false");
  document.querySelector("#chatInput").value = "I'd like a quote for my accessory edit.";
});
renderCart();

const chatPanel = document.querySelector("#chatPanel");
const chatMessages = document.querySelector("#chatMessages");
const chatInput = document.querySelector("#chatInput");
function addMessage(text, who = "assistant") {
  const message = document.createElement("div");
  message.className = `chat-message ${who}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function respondTo(message) {
  const text = message.toLowerCase();
  const matchedCar = cars.find((car) => text.includes(car.name.toLowerCase()));
  if (/\b(help|hello|hi|hey|namaste)\b/.test(text)) return "Hello, welcome to The Motive Room. I can help you explore Toyota models and indicative prices, find a body style, book a service request, explain part tracking, or start a roadside request. What are you looking for?";
  if (/\b(track|tracking|part|spare|order)\b/.test(text)) {
    const reference = message.match(/\bTM-\d{4}\b/i);
    if (reference) {
      showOrder(reference[0]);
      return `I've opened the update for ${reference[0].toUpperCase()} in the tracking section. Try TM-2048 or TM-7316 for the sample orders.`;
    }
    return "Use Part Order Tracking to look up a service-centre reference, or expand “Record a part order in this demo” to create a local sample reference. This page cannot place or retrieve real Toyota parts orders.";
  }
  if (/\b(service|servicing|maintenance|appointment|book)\b/.test(text)) return "You can send a service request in the Service section: choose your Toyota, preferred date and the help you need. The demo saves it on this device; a dealer must confirm the appointment.";
  if (/\b(roadside|breakdown|flat tyre|flat tire|assistance|stuck|emergency)\b/.test(text)) return "The Road Assist form can save your name, call-back number, issue and location on this device. It does not dispatch help—if you need immediate assistance, call your local emergency number or Toyota Roadside Assistance directly.";
  if (/\b(accessor|mats|dashcam|organiser|organizer|care kit|quote)\b/.test(text)) return "Explore the Accessories section to add items to your edit and estimate the total. Fitment and availability depend on your Toyota; the dealer confirms the final quote.";
  if (/\b(price|cost|cheapest|starting|under|budget|expensive)\b/.test(text)) {
    if (matchedCar) {
      if (matchedCar.price === null) return `${matchedCar.name} is shown in the ${matchedCar.market} collection. Pricing and availability vary by country, so please check with a local Toyota dealer.`;
      return `${matchedCar.name} starts at an indicative ${formatPrice(matchedCar.price)} ex-showroom in India. Variant, city and current dealer pricing can change the final amount.`;
    }
    const cheapest = [...cars].sort((a, b) => a.price - b.price)[0];
    if (text.includes("cheapest") || text.includes("lowest")) return `${cheapest.name} has the lowest indicative starting price in this showcase at ${formatPrice(cheapest.price)} ex-showroom. Check the line-up for the current model details.`;
    if (text.includes("price") || text.includes("cost") || text.includes("starting")) return "Indicative starting prices are shown on each model card. Which Toyota would you like to know about? For current, city-specific pricing, please check with an authorised dealer.";
  }
  if (matchedCar) {
    const price = matchedCar.price === null
      ? "Price and availability vary by market."
      : `Indicative India starting price: ${formatPrice(matchedCar.price)} ex-showroom.`;
    return `${matchedCar.name} is listed as a ${matchedCar.type.toLowerCase()}. ${price} It is shown with ${matchedCar.power} and ${matchedCar.transmission}. Want to see another model or request a service slot?`;
  }
  if (/\b(suv|mpv|hatchback|sedan|pickup|pick-up|truck)\b/.test(text)) {
    const category = /\b(hatchback)\b/.test(text) ? "hatchback" : /\b(sedan)\b/.test(text) ? "sedan" : /\b(pickup|pick-up|truck)\b/.test(text) ? "pickup" : "suv";
    const matches = cars.filter((car) => car.category === category);
    return `${category === "suv" ? "SUV and MPV" : category} options in this showcase: ${matches.map((car) => `${car.name} (${car.price === null ? "price on request" : `${formatPrice(car.price)}+`})`).join(", ")}. India prices are indicative; availability and pricing for international models depend on your market.`;
  }
  return "I can help with Toyota models and indicative starting prices, accessories, service requests, sample part tracking and roadside assistance. Try asking “Show me SUVs” or “How do I book service?”";
}

function sendChatMessage(message) {
  const cleanMessage = message.trim();
  if (!cleanMessage) return;
  addMessage(cleanMessage, "user");
  chatInput.value = "";
  window.setTimeout(() => addMessage(respondTo(cleanMessage)), 260);
}

document.querySelector("#chatLauncher").addEventListener("click", () => {
  chatPanel.classList.add("open");
  chatPanel.setAttribute("aria-hidden", "false");
  if (!chatMessages.childElementCount) addMessage("Welcome to The Motive Room. Ask me about Toyota models, starting prices, service, accessories or tracking a part.");
  chatInput.focus();
});
document.querySelector("#chatClose").addEventListener("click", () => {
  chatPanel.classList.remove("open");
  chatPanel.setAttribute("aria-hidden", "true");
});
document.querySelector("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  sendChatMessage(chatInput.value);
});
document.querySelector("#quickPrompts").addEventListener("click", (event) => {
  const button = event.target.closest("[data-prompt]");
  if (button) sendChatMessage(button.dataset.prompt);
});

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
renderCars();
