document.addEventListener("DOMContentLoaded", function () {

  // --- PRODUCTS DATA (8 Products Example) ---
  const products = [
    {
      name: "Apple iPhone 15 (128GB) - Red",
      price: 79999,
      rating: 4.5,
      reviewsCount: "(1,245 ratings | 152 answered questions)",
      specs: { "Storage": "128 GB", "Processor": "A17 Bionic", "Battery": "3349 mAh" },
      reviews: [{ title: "⭐⭐⭐⭐⭐ Amazing Phone", text: "Battery life and camera are excellent." }],
      highlights: ["A17 Bionic Chip", "48MP Camera", "Premium Glass Design"],
      warranty: ["1 Year Manufacturer Warranty", "7 Days Replacement"],
      shipping: ["Free Delivery within 3–5 days", "Express Available"],
      faqs: [{ q: "Does it support 5G?", a: "Yes, it supports 5G connectivity" }],
      variants: [
        { color: "Red", images: ["assests/iphone-1.avif", "assests/iphone-2.jpg", "assests/iphone-3.png"] },
        { color: "Blue", images: ["assests/iphone-4.webp", "assests/iphone-5.jpg", "assests/iphone-6.jpg"] }
      ]
    },
    {
      name: "Samsung Galaxy S23 (256GB) - Phantom Black",
      price: 69999,
      rating: 4.6,
      reviewsCount: "(950 ratings | 85 answered questions)",
      specs: { "Storage": "256 GB", "Processor": "Snapdragon 8 Gen 2", "Battery": "3900 mAh" },
      reviews: [{ title: "⭐⭐⭐⭐⭐ Fantastic!", text: "Excellent display and performance." }],
      highlights: ["Dynamic AMOLED Display", "50MP Camera", "Premium Build Quality"],
      warranty: ["1 Year Manufacturer Warranty", "10 Days Replacement"],
      shipping: ["Free Delivery 3–5 days", "Express Available"],
      faqs: [{ q: "Does it have wireless charging?", a: "Yes, supports wireless charging." }],
      variants: [
        { color: "Black", images: ["assests/samsung-1.jpg", "assests/samsung-2.jfif", "assests/samsung-3.jfif"] },
        { color: "Green", images: ["assests/samsung-4.jpg", "assests/samsung-5.webp", "assests/samsung-4.jpg"] }
      ]
    },
    {
      name: "OnePlus 12 Pro (256GB) - Silver",
      price: 62999,
      rating: 4.4,
      reviewsCount: "(850 ratings | 60 answered questions)",
      specs: { "Storage": "256 GB", "Processor": "Snapdragon 8 Gen 3", "Battery": "5000 mAh" },
      reviews: [{ title: "⭐⭐⭐⭐ Excellent!", text: "Super smooth performance and fast charging." }],
      highlights: ["120Hz AMOLED", "50MP Camera", "Sleek Aluminum Body"],
      warranty: ["1 Year Manufacturer Warranty", "10 Days Replacement"],
      shipping: ["Free Delivery 3–5 days", "Express Available"],
      faqs: [{ q: "Supports 5G?", a: "Yes" }],
      variants: [
        { color: "Silver", images: ["assests/oneplus-1.png", "assests/oneplus-2.webp"] },
        { color: "Blue", images: ["assests/oneplus-3.png", "assests/oneplus-5.jpeg"] }
      ]
    },
    {
      name: "Google Pixel 8 (128GB) - White",
      price: 54999,
      rating: 4.3,
      reviewsCount: "(620 ratings | 40 answered questions)",
      specs: { "Storage": "128 GB", "Processor": "Google Tensor G3", "Battery": "4600 mAh" },
      reviews: [{ title: "⭐⭐⭐⭐ Great!", text: "Clean OS experience and amazing camera." }],
      highlights: ["Tensor G3 Chip", "50MP Camera", "Stock Android"],
      warranty: ["1 Year Manufacturer Warranty", "7 Days Replacement"],
      shipping: ["Free Delivery 3–5 days", "Express Available"],
      faqs: [{ q: "Supports wireless charging?", a: "Yes" }],
      variants: [
        { color: "White", images: ["assests/pixel-1.webp", "assests/pixel-2.jpg"] },
        { color: "Black", images: ["assests/pixel-3.jfif", "assests/pixel-4.jfif"] }
      ]
    }
  ];

  // --- DOM ELEMENTS ---
  const mainImage = document.getElementById("mainImage");
  const thumbContainer = document.getElementById("thumbContainer");
  const productName = document.getElementById("productName");
  const productPrice = document.getElementById("productPrice");
  const productRating = document.getElementById("productRating");
  const productReviewsCount = document.getElementById("productReviewsCount");
  const specTable = document.getElementById("specTable");
  const reviewList = document.getElementById("reviewList");
  const highlightList = document.getElementById("highlightList");
  const warrantyContent = document.getElementById("warrantyContent");
  const shippingContent = document.getElementById("shippingContent");
  const faqAccordion = document.getElementById("faqAccordion");
  const colorButtonsContainer = document.getElementById("colorButtons");
  const productSelector = document.getElementById("productSelector");

  let currentProductIndex = 0;
  let currentVariantIndex = 0;

  // --- Initialize Product Selector ---
  if (productSelector) {
    products.forEach((p, idx) => {
      const option = document.createElement("option");
      option.value = idx;
      option.textContent = p.name;
      productSelector.appendChild(option);
    });
  }

  if (productSelector) {
    productSelector.addEventListener("change", function () {
      loadProduct(parseInt(this.value));
    });
  }

  // --- Load Product ---
  function loadProduct(index) {
    const product = products[index];
    if (!product) return;

    currentProductIndex = index;
    currentVariantIndex = 0;

    if (productName) {
      productName.textContent = product.name;
    }

    if (productPrice) {
      productPrice.textContent = "₹" + product.price;
    }

    if (productRating) {
      productRating.textContent = product.rating + " ⭐";
    }

    if (productReviewsCount) {
      productReviewsCount.textContent = product.reviewsCount;
    }

    loadVariant(product, 0);
    loadVariantsButtons(product);
  }

  function loadVariant(product, variantIndex) {
    if (!product || !product.variants || !product.variants[variantIndex]) return;

    currentVariantIndex = variantIndex;
    const variant = product.variants[variantIndex];

    // Main image
    if (mainImage && variant.images && variant.images.length) {
      mainImage.src = variant.images[0];
    }

    // Thumbnails
    if (thumbContainer) {
      thumbContainer.innerHTML = "";
      if (variant.images) {
        variant.images.forEach(src => {
          const thumb = document.createElement("img");
          thumb.src = src;
          thumb.className = "thumb-image";
          thumb.style.width = "80px";
          thumb.style.height = "80px";
          thumb.style.objectFit = "cover";
          thumb.addEventListener("click", () => {
            if (mainImage) mainImage.src = thumb.src;
          });
          thumbContainer.appendChild(thumb);
        });
      }
    }

    // Specs
    if (specTable) {
      specTable.innerHTML = "";
      if (product.specs) {
        for (const [key, value] of Object.entries(product.specs)) {
          const tr = document.createElement("tr");
          tr.innerHTML = `<th>${key}</th><td>${value}</td>`;
          specTable.appendChild(tr);
        }
      }
    }

    // Reviews
    if (reviewList) {
      reviewList.innerHTML = "";
      if (product.reviews) {
        product.reviews.forEach(r => {
          const col = document.createElement("div");
          col.className = "col-md-6";
          col.innerHTML = `
          <div class="card p-3 shadow-sm">
            <p class="fw-bold mb-1">${r.title}</p>
            <p class="small mb-0">${r.text}</p>
          </div>
        `;
          reviewList.appendChild(col);
        });
      }
    }

    // Highlights
    if (highlightList) {
      highlightList.innerHTML = "";
      if (product.highlights) {
        product.highlights.forEach(h => {
          const li = document.createElement("li");
          li.className = "list-group-item";
          li.innerHTML = `<i class="bi bi-check-circle-fill text-success me-2"></i>${h}`;
          highlightList.appendChild(li);
        });
      }
    }

    // Warranty
    if (warrantyContent) {
      warrantyContent.innerHTML = "";
      if (product.warranty) {
        product.warranty.forEach(w => {
          const p = document.createElement("p");
          p.innerHTML = `<i class="bi bi-shield-check text-success me-2"></i>${w}`;
          warrantyContent.appendChild(p);
        });
      }
    }

    // Shipping
    if (shippingContent) {
      shippingContent.innerHTML = "";
      if (product.shipping) {
        product.shipping.forEach(s => {
          const p = document.createElement("p");
          p.innerHTML = `<i class="bi bi-truck text-success me-2"></i>${s}`;
          shippingContent.appendChild(p);
        });
      }
    }

    // FAQs
    if (faqAccordion) {
      faqAccordion.innerHTML = "";
      if (product.faqs) {
        product.faqs.forEach((f, idx) => {
          const item = document.createElement("div");
          item.className = "accordion-item";
          item.innerHTML = `
          <h2 class="accordion-header">
            <button class="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#faq${idx}">
              ${f.q}
            </button>
          </h2>
          <div id="faq${idx}" class="accordion-collapse collapse">
            <div class="accordion-body">${f.a}</div>
          </div>
        `;
          faqAccordion.appendChild(item);
        });
      }
    }
  }


  function loadVariantsButtons(product) {
  if (!colorButtonsContainer) return; // exit if element not found
  colorButtonsContainer.innerHTML = "";
  product.variants.forEach((v, i) => {
    const btn = document.createElement("div");
    btn.className = "variant-btn";
    btn.style.background = v.color.toLowerCase();
    btn.addEventListener("click", () => loadVariant(product, i));
    colorButtonsContainer.appendChild(btn);
  });
}


  // Initialize first product
  loadProduct(0);
});


/* =========================
   PRODUCT FILTERING (SAFE)
========================= */

const products = document.querySelectorAll(".product-card");
const sortSelect = document.getElementById("sortSelect");
const filterButtons = document.querySelectorAll(".filter-btn");
const priceRange = document.getElementById("priceRange");
const brandFilters = document.querySelectorAll(".brand-filter");
const ratingFilters = document.querySelectorAll(".rating-filter");

let activeCategory = "";
let maxPrice = priceRange ? Number(priceRange.max) : Infinity;
let selectedBrands = [];
let minRating = 0;

function applyFilters() {
  if (!products.length) return;

  products.forEach(product => {
    const category = product.dataset.category?.toLowerCase();
    const brand = product.dataset.brand;
    const price = Number(product.dataset.price);
    const rating = Number(product.dataset.rating);

    let show = true;

    if (activeCategory && category !== activeCategory) show = false;
    if (price > maxPrice) show = false;
    if (selectedBrands.length && !selectedBrands.includes(brand)) show = false;
    if (rating < minRating) show = false;

    product.style.display = show ? "" : "none";
  });
}

/* CATEGORY FILTER */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.category.toLowerCase();
    activeCategory = activeCategory === cat ? "" : cat;
    applyFilters();
  });
});

/* PRICE FILTER */
if (priceRange) {
  priceRange.addEventListener("input", () => {
    maxPrice = Number(priceRange.value);
    applyFilters();
  });
}

/* BRAND FILTER */
brandFilters.forEach(cb => {
  cb.addEventListener("change", () => {
    selectedBrands = Array.from(brandFilters)
      .filter(b => b.checked)
      .map(b => b.dataset.brand);
    applyFilters();
  });
});

/* RATING FILTER */
ratingFilters.forEach(cb => {
  cb.addEventListener("change", () => {
    minRating = 0;
    ratingFilters.forEach(r => {
      if (r.checked) {
        minRating = Math.max(minRating, Number(r.dataset.rating));
      }
    });
    applyFilters();
  });
});

/* SORT */
if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    const container = document.getElementById("products");
    if (!container) return;

    const sorted = [...products];
    const value = sortSelect.value;

    if (value.includes("Low")) {
      sorted.sort((a, b) => a.dataset.price - b.dataset.price);
    } else if (value.includes("High")) {
      sorted.sort((a, b) => b.dataset.price - a.dataset.price);
    } else if (value.includes("Newest")) {
      sorted.sort((a, b) => b.dataset.date - a.dataset.date);
    } else if (value.includes("Review")) {
      sorted.sort((a, b) => b.dataset.rating - a.dataset.rating);
    }

    sorted.forEach(p => container.appendChild(p));
  });
}
function searchProduct() {
  let searchText = document.getElementById("searchInput").value.toLowerCase();

  if (searchText === "mobiles") {
    window.location.href = "mobiles.html";
  }
  else if (searchText === "laptops") {
    window.location.href = "laptops.html";
  }
  else if (searchText === "gadgets") {
    window.location.href = "gadgets.html";
  }
  else if (searchText === "shops") {
    window.location.href = "shops.html";
  }
  else if (searchText === "details") {
    window.location.href = "details.html";
  }
  
  else {
    alert("Product not found");
  }

  return false;
}
// PRICE VALUES
let subtotal = 189998;
let discount = 0;
let delivery = 499;

// ELEMENTS
const subtotalEl = document.getElementById("subtotal");
const discountEl = document.getElementById("discount");
const deliveryEl = document.getElementById("delivery");
const totalEl = document.getElementById("total");

// INITIAL VALUES (SAFE)
if (subtotalEl) subtotalEl.innerText = "₹" + subtotal;
if (deliveryEl) deliveryEl.innerText = "₹" + delivery;

function updateTotal() {
  if (totalEl) totalEl.innerText = "₹" + (subtotal - discount + delivery);
  if (discountEl) discountEl.innerText = "- ₹" + discount;
}
updateTotal();


// ================= ADD ADDRESS =================
const addAddressBtn = document.getElementById("addAddress");
const addressList = document.getElementById("addressList");

if (addAddressBtn && addressList) {
  addAddressBtn.addEventListener("click", () => {
    const name = prompt("Enter Name");
    const address = prompt("Enter Address");
    const pin = prompt("Enter Pincode");

    if (!name || !address || !pin) {
      alert("All fields required");
      return;
    }

    const div = document.createElement("div");
    div.className = "form-check mb-2";
    div.innerHTML = `
      <input class="form-check-input" type="radio" name="address">
      <label class="form-check-label">
        ${name}, ${address}, ${pin}
      </label>
    `;
    addressList.appendChild(div);
  });
}


// ================= PAYMENT TOGGLE =================
const cardDetails = document.getElementById("cardDetails");

if (cardDetails) {
  cardDetails.style.display = "none";

  document.querySelectorAll('input[name="payment"]').forEach(p => {
    p.addEventListener("change", () => {
      if (p.id === "card") {
        cardDetails.style.display = "block";
        generateRandomCard();
      } else {
        cardDetails.style.display = "none";
      }
    });
  });
}
function generateRandomCard() {
  if (!window.cardNumber) return;

  cardNumber.value =
    "4" + Math.floor(100000000000000 + Math.random() * 900000000000000);
  cardName.value = "JOHN DOE";
  expiry.value =
    Math.floor(1 + Math.random() * 12) +
    "/2" +
    Math.floor(4 + Math.random() * 6);
  cvv.value = Math.floor(100 + Math.random() * 900);
}
const applyCouponBtn = document.getElementById("applyCoupon");
const couponInput = document.getElementById("couponInput");
const couponMsg = document.getElementById("couponMsg");

if (applyCouponBtn && couponInput && couponMsg) {
  applyCouponBtn.addEventListener("click", () => {
    const code = couponInput.value.trim();

    if (code === "FLIP20") {
      discount = 2000;
      couponMsg.innerText = "Coupon applied! You saved ₹2,000";
      couponMsg.className = "text-success";
    }
    else if (code === "NEW25") {
      discount = 3000;
      couponMsg.innerText = "Coupon applied! You saved ₹3,000";
      couponMsg.className = "text-success";

    }
    else if (code === "APPLY78") {
      discount = 3000;
      couponMsg.innerText = "Coupon applied! You saved ₹6,000";
      couponMsg.className = "text-success";

    }
    else if (code === "ELECTRO26") {
      discount = 3000;
      couponMsg.innerText = "Coupon applied! You saved ₹9,000";
      couponMsg.className = "text-success";

    }
    else if (code === "NEWLY89") {
      discount = 3000;
      couponMsg.innerText = "Coupon applied! You saved ₹10,000";
      couponMsg.className = "text-success";

    }
    else {
      discount = 0;
      couponMsg.innerText = "Invalid coupon";
      couponMsg.className = "text-danger";
    }
    updateTotal();
  });
}
const placeOrderBtn = document.getElementById("placeOrder");

if (placeOrderBtn) {
  placeOrderBtn.addEventListener("click", () => {
    const address = document.querySelector('input[name="address"]:checked');
    const payment = document.querySelector('input[name="payment"]:checked');

    if (!address) return alert("Select address");
    if (!payment) return alert("Select payment method");

    let paymentInfo = "";

    if (payment.id === "cod") paymentInfo = "Cash on Delivery";
    else if (payment.id === "upi") paymentInfo = "UPI / Wallet";
    else {
      paymentInfo = `Card Payment
Card: ${cardNumber?.value || ""}
Name: ${cardName?.value || ""}
Expiry: ${expiry?.value || ""}`;
    }
    document.getElementById("placeOrder").addEventListener("click", () => {
      const address = document.querySelector('input[name="address"]:checked');
      const payment = document.querySelector('input[name="payment"]:checked');

      if (!address) return alert("Select address");
      if (!payment) return alert("Select payment method");

      let paymentInfo = "";
      if (payment.id === "cod") paymentInfo = "Cash on Delivery";
      else if (payment.id === "upi") paymentInfo = "UPI / Wallet";
      else {
        paymentInfo = `Card Payment<br>
    Card: ${cardNumber.value}<br>
    Name: ${cardName.value}<br>
    Expiry: ${expiry.value}`;
      }
      const orderModalBody = document.getElementById("orderModalBody");
      orderModalBody.innerHTML = `
    <p><i class="bi bi-geo-alt-fill text-primary"></i> <strong>Address:</strong><br>${address.nextElementSibling.innerHTML}</p>
    <p><i class="bi bi-credit-card-fill text-warning"></i> <strong>Payment:</strong><br>${paymentInfo}</p>
    <p><i class="bi bi-cash-stack text-success"></i> <strong>Price:</strong></p>
    <ul>
      <li>Subtotal: ₹${subtotal}</li>
      <li>Discount: -₹${discount}</li>
      <li>Delivery: ₹${delivery}</li>
      <li><strong>Total: ₹${subtotal - discount + delivery}</strong></li>
    </ul>
    <p class="text-success"><i class="bi bi-check-circle-fill"></i> Order Placed Successfully!</p>
  `;
      const orderModal = new bootstrap.Modal(document.getElementById("orderModal"));
      orderModal.show();
    });

  });
}
(() => {
  'use strict';

  document.querySelectorAll('.product-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();

      if (!form.checkValidity()) {
        e.stopPropagation();
      } else {
        const product = form.dataset.product;

        const name    = form.querySelector('[name="name"]').value;
        const email   = form.querySelector('[name="email"]').value;
        const mobile  = form.querySelector('[name="mobile"]').value;
        const address = form.querySelector('[name="address"]').value;

        alert(
          `🛒 ORDER CONFIRMATION\n\n` +
          `Product : ${product}\n` +
          `Name    : ${name}\n` +
          `Email   : ${email}\n` +
          `Mobile  : ${mobile}\n` +
          `Address : ${address}\n\n` +
          `✅ Order placed successfully!`
        );

        form.reset();
        form.classList.remove('was-validated');

        const modalEl = form.closest('.modal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
      }

      form.classList.add('was-validated');
    });
  });
})();
(() => {
  'use strict';

  // Load product details into modal
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('modalProductName').textContent =
        btn.dataset.product;

      document.getElementById('modalProductPrice').textContent =
        btn.dataset.price;

      document.getElementById('hiddenProduct').value =
        btn.dataset.product;

      document.getElementById('hiddenPrice').value =
        btn.dataset.price;
    });
  });

  // Validation + alert
  document.querySelectorAll('.product-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      const product = document.getElementById('hiddenProduct').value;
      const price   = document.getElementById('hiddenPrice').value;

      const name    = form.name.value;
      const email   = form.email.value;
      const mobile  = form.mobile.value;
      const address = form.address.value;

      alert(
        `🛒 ORDER CONFIRMATION\n\n` +
        `Product : ${product}\n` +
        `Price   : ₹${price}\n\n` +
        `Name    : ${name}\n` +
        `Email   : ${email}\n` +
        `Mobile  : ${mobile}\n` +
        `Address : ${address}\n\n` +
        `✅ Order placed successfully!`
      );

      form.reset();
      form.classList.remove('was-validated');

      bootstrap.Modal.getInstance(
        document.getElementById('productModal')
      ).hide();
    });
  });
})();
(() => {
  'use strict';

  document.querySelectorAll('.confirm-buy').forEach(button => {
    button.addEventListener('click', () => {

      const modal = button.closest('.modal');
      const form  = modal.querySelector('.buy-form');

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      const product = form.dataset.product;
      const price   = Number(form.dataset.price);
      const name    = form.name.value;
      const address = form.address.value;
      const qty     = Number(form.qty.value);
      const total   = price * qty;

      alert(
`✅ ORDER CONFIRMED!

📱 Product : ${product}
💰 Price   : ₹${price}
📦 Quantity: ${qty}
💵 Total   : ₹${total}

👤 Name    : ${name}
🏠 Address : ${address}

Thank you for shopping with us!`
      );

      form.reset();
      form.classList.remove('was-validated');

      const bsModal = bootstrap.Modal.getInstance(modal);
      bsModal.hide();
    });
  });
})();
(() => {
  'use strict';

  /* ================================
     Order Now buttons
  ================================= */
  const orderButtons = document.querySelectorAll('.order-now');

  if (orderButtons.length > 0) {
    orderButtons.forEach(btn => {
      btn.addEventListener('click', () => {

        const modalProduct = document.getElementById('modalProduct');
        const modalPrice   = document.getElementById('modalPrice');
        const productInput = document.getElementById('productInput');
        const priceInput   = document.getElementById('priceInput');
        const form         = document.getElementById('orderForm');

        if (modalProduct) modalProduct.innerText = btn.dataset.product;
        if (modalPrice)   modalPrice.innerText   = btn.dataset.price;

        if (productInput) productInput.value = btn.dataset.product;
        if (priceInput)   priceInput.value   = btn.dataset.price;

        if (form) {
          form.reset();
          form.classList.remove('was-validated');
        }
      });
    });
  }

  /* ================================
     Confirm Order button
  ================================= */
  const confirmOrderBtn = document.getElementById('confirmOrder');

  if (confirmOrderBtn) {
    confirmOrderBtn.addEventListener('click', () => {

      const form = document.getElementById('orderForm');
      if (!form) return;

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      const product = document.getElementById('productInput')?.value || '';
      const price   = Number(document.getElementById('priceInput')?.value || 0);
      const name    = document.getElementById('name')?.value || '';
      const address = document.getElementById('address')?.value || '';
      const qty     = Number(document.getElementById('qty')?.value || 1);

      const total = price * qty;

      alert(
`✅ ORDER CONFIRMED!

💻 Product : ${product}
💰 Price   : ₹${price}
📦 Quantity: ${qty}
💵 Total   : ₹${total}

👤 Name    : ${name}
🏠 Address : ${address}

Thank you for shopping with Apple Store 🍎`
      );

      const modalEl = document.getElementById('orderModal');
      if (modalEl) {
        const modal = bootstrap.Modal.getInstance(modalEl);
        if (modal) modal.hide();
      }
    });
  }

})();

document.addEventListener("DOMContentLoaded", function () {

  // Handle all confirm-order buttons
  document.querySelectorAll(".confirm-order").forEach(button => {
    button.addEventListener("click", function () {

      const modal = button.closest(".modal");
      const form = modal.querySelector(".order-form");

      const name = form.querySelector('input[type="text"]').value.trim();
      const email = form.querySelector('input[type="email"]').value.trim();
      const phone = form.querySelector('input[type="tel"]').value.trim();
      const address = form.querySelector('textarea').value.trim();
      const quantity = form.querySelector('select').value;
      const productName = modal.querySelector(".modal-title").innerText;

      // Basic validation
      if (!name || !email || !phone || !address) {
        alert("Please fill all required fields!");
        return;
      }

      // Success message (you can replace with API call)
      alert(
        `✅ Order Confirmed!\n\n` +
        `Product: ${productName}\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Mobile: ${phone}\n` +
        `Quantity: ${quantity}`
      );

      // Close modal
      const bsModal = bootstrap.Modal.getInstance(modal);
      bsModal.hide();

      // Reset form
      form.reset();
    });
  });

});

document.addEventListener("DOMContentLoaded", function () {

  const confirmBtn = document.getElementById("confirmDeal");
  const dealForm = document.getElementById("dealForm");
  const dealInfo = document.getElementById("dealInfo");
  const dealModal = document.getElementById("dealModal");

  // RegExp patterns
  const nameRegex = /^[A-Za-z ]{3,}$/;
  const phoneRegex = /^[6-9]\d{9}$/;

  // Set deal info when modal opens
  dealModal.addEventListener("show.bs.modal", function () {
    dealInfo.innerText = "🔥 Special Offer: Flat 30% OFF on this product!";
  });

  confirmBtn.addEventListener("click", function () {

    const name = document.getElementById("dealName").value.trim();
    const phone = document.getElementById("dealPhone").value.trim();
    const address = document.getElementById("dealAddress").value.trim();
    const qty = document.getElementById("dealQty").value;

    // Empty check
    if (!name || !phone || !address) {
      alert("Please fill all required fields!");
      return;
    }

    // Name validation
    if (!nameRegex.test(name)) {
      alert("Enter a valid name (only letters, min 3 characters)");
      return;
    }

    // Phone validation
    if (!phoneRegex.test(phone)) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }

    // Success
    alert(
      `🎉 Deal Confirmed!\n\n` +
      `Name: ${name}\n` +
      `Mobile: ${phone}\n` +
      `Quantity: ${qty}\n` +
      `Address: ${address}`
    );

    // Close modal
    const modalInstance = bootstrap.Modal.getInstance(dealModal);
    modalInstance.hide();

    // Reset form
    dealForm.reset();
  });

});
