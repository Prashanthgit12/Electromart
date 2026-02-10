document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // --- TAB NAVIGATION ---
  // =========================
  const tabLinks = document.querySelectorAll(".list-group-item-action");
  const sections = document.querySelectorAll("#profile, #orders, #wishlist, #address, #payments, #settings");

  tabLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      // Remove active class from all
      tabLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      // Hide all sections
      sections.forEach(sec => sec.style.display = "none");

      // Show the selected section
      const targetId = link.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);
      if (target) target.style.display = "block";
    });
  });

  // Show first section by default
  sections.forEach((sec, idx) => sec.style.display = idx === 0 ? "block" : "none");


  // =========================
  // --- PROFILE UPDATE ---
  // =========================
  const profileSection = document.getElementById("profile");
  const inputs = profileSection.querySelectorAll("input");
  const nameInput = inputs[0];
  const emailInput = inputs[1];
  const mobileInput = inputs[2];
  const updateProfileBtn = profileSection.querySelector("button");

  // Load saved profile or default
  const profile = JSON.parse(localStorage.getItem("profile")) || {
    name: "John Doe",
    email: "johndoe@example.com",
    mobile: "+91 9876543210"
  };

  nameInput.value = profile.name;
  emailInput.value = profile.email;
  mobileInput.value = profile.mobile;

  updateProfileBtn.addEventListener("click", () => {
    const updatedProfile = {
      name: nameInput.value,
      email: emailInput.value,
      mobile: mobileInput.value
    };
    localStorage.setItem("profile", JSON.stringify(updatedProfile));
    alert(`✅ Profile Updated!\nName: ${updatedProfile.name}\nEmail: ${updatedProfile.email}\nMobile: ${updatedProfile.mobile}`);
  });


  // =========================
  // --- SETTINGS SAVE ---
  // =========================
  const settingsSection = document.getElementById("settings");
  const newsletterCheckbox = document.getElementById("newsletter");
  const notificationsCheckbox = document.getElementById("notifications");
  const saveSettingsBtn = settingsSection.querySelector("button");

  const savedSettings = JSON.parse(localStorage.getItem("settings")) || { newsletter: true, notifications: true };
  newsletterCheckbox.checked = savedSettings.newsletter;
  notificationsCheckbox.checked = savedSettings.notifications;

  saveSettingsBtn.addEventListener("click", () => {
    const updatedSettings = {
      newsletter: newsletterCheckbox.checked,
      notifications: notificationsCheckbox.checked
    };
    localStorage.setItem("settings", JSON.stringify(updatedSettings));
    alert("✅ Settings Saved Successfully!");
  });


  // =========================
  // --- ADD NEW ADDRESS ---
  // =========================
  const addressSection = document.getElementById("address");
  const addAddressBtn = addressSection.querySelector(".btn-success");
  const addressRow = addressSection.querySelector(".row");

  addAddressBtn.addEventListener("click", () => {
    const name = prompt("Enter Name");
    const addr = prompt("Enter Address");
    const pin = prompt("Enter Pincode");
    const phone = prompt("Enter Phone");

    if (!name || !addr || !pin || !phone) return alert("All fields are required");

    const col = document.createElement("div");
    col.className = "col-md-6";
    col.innerHTML = `
      <div class="border p-3 rounded">
        <p class="mb-1"><strong>${name}</strong></p>
        <p class="mb-1">${addr}</p>
        <p class="mb-1">Pincode: ${pin}</p>
        <p class="mb-1">Phone: ${phone}</p>
        <a href="#" class="btn btn-outline-primary btn-sm mt-2">Edit</a>
      </div>
    `;
    addressRow.appendChild(col);
  });

});
