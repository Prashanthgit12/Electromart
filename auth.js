// Bootstrap Modal
const flipkartAuthModalEl = document.getElementById('flipkartAuthModal');
const flipkartAuthModal = new bootstrap.Modal(flipkartAuthModalEl);

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const modalLogoutBtn = document.getElementById('modalLogoutBtn');
const mainContent = document.getElementById('mainContent');

// OTP Elements
const loginPasswordDiv = document.getElementById('loginPasswordDiv');
const loginOtpDiv = document.getElementById('loginOtpDiv');
const loginOtpInput = document.getElementById('loginOtp');
const resendOtpBtn = document.getElementById('resendOtpBtn');

const regOtpDiv = document.getElementById('regOtpDiv');
const regOtpInput = document.getElementById('regOtp');
const resendRegOtpBtn = document.getElementById('resendRegOtpBtn');

// OTP Storage
let loginOtpGenerated = null;
let regOtpGenerated = null;

// Check login on page load
window.addEventListener('load', () => {
  if(sessionStorage.getItem('loggedIn') === 'true') {
    mainContent.style.display = 'block';
    flipkartAuthModal.hide();
  } else {
    mainContent.style.display = 'none';
    flipkartAuthModal.show();
  }
});

// Generate OTP
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000); // 6-digit OTP
}

// Register
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regMobile').value;

  if(!regOtpDiv.classList.contains('d-none')){
    // Verify OTP
    if(regOtpInput.value == regOtpGenerated){
      localStorage.setItem('user', JSON.stringify({name, email}));
      alert('Registration successful! Please login now.');
      regOtpDiv.classList.add('d-none');
      resendRegOtpBtn.classList.add('d-none');
      const loginTab = new bootstrap.Tab(document.getElementById('login-tab'));
      loginTab.show();
    } else {
      alert('Invalid OTP!');
    }
  } else {
    // Generate OTP
    regOtpGenerated = generateOtp();
    alert(`Your OTP is: ${regOtpGenerated}`);
    regOtpDiv.classList.remove('d-none');
    resendRegOtpBtn.classList.remove('d-none');
  }
});

// Resend OTP for Register
resendRegOtpBtn.addEventListener('click', () => {
  regOtpGenerated = generateOtp();
  alert(`Your OTP is: ${regOtpGenerated}`);
});

// Login
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const loginEmail = document.getElementById('loginMobile').value;

  const user = JSON.parse(localStorage.getItem('user'));
  if(!loginOtpDiv.classList.contains('d-none')){
    // Verify OTP
    if(loginOtpInput.value == loginOtpGenerated){
      sessionStorage.setItem('loggedIn', 'true');
      flipkartAuthModal.hide();
      mainContent.style.display = 'block';
      loginOtpDiv.classList.add('d-none');
      resendOtpBtn.classList.add('d-none');
    } else {
      alert('Invalid OTP!');
    }
  } else {
    if(user && loginEmail === user.email){
      // Generate OTP
      loginOtpGenerated = generateOtp();
      alert(`Your login OTP is: ${loginOtpGenerated}`);
      loginOtpDiv.classList.remove('d-none');
      resendOtpBtn.classList.remove('d-none');
      loginPasswordDiv.classList.add('d-none'); // hide password if OTP login
    } else {
      alert('User not found. Please register first.');
    }
  }
});

// Resend OTP for Login
resendOtpBtn.addEventListener('click', () => {
  loginOtpGenerated = generateOtp();
  alert(`Your login OTP is: ${loginOtpGenerated}`);
});

// Logout
modalLogoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem('loggedIn');
  mainContent.style.display = 'none';
  flipkartAuthModal.show();
  loginPasswordDiv.classList.remove('d-none');
  loginOtpDiv.classList.add('d-none');
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("supportForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name    = document.getElementById("fullName");
    const email   = document.getElementById("email");
    const issue   = document.getElementById("issue");
    const message = document.getElementById("message");

    // Regex
    const nameRegex  = /^[A-Za-z ]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    // Name validation
    if (!nameRegex.test(name.value.trim())) {
      name.classList.add("is-invalid");
      isValid = false;
    } else {
      name.classList.remove("is-invalid");
    }

    // Email validation
    if (!emailRegex.test(email.value.trim())) {
      email.classList.add("is-invalid");
      isValid = false;
    } else {
      email.classList.remove("is-invalid");
    }

    // Issue validation
    if (!issue.value) {
      issue.classList.add("is-invalid");
      isValid = false;
    } else {
      issue.classList.remove("is-invalid");
    }

    // Message validation
    if (message.value.trim().length < 10) {
      message.classList.add("is-invalid");
      isValid = false;
    } else {
      message.classList.remove("is-invalid");
    }

    // Success
    if (isValid) {
      alert("✅ Support request submitted successfully!");
      form.reset();
    }
  });
});
