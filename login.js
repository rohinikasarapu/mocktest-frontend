async function handleRegister() {

  console.log("🔥 Register Clicked");

  const name = document.getElementById('fullname').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const college = document.getElementById('collegename').value.trim();
  const location = document.getElementById('location').value.trim();
  const scored = document.getElementById('marks-scored').value.trim();
  const max = document.getElementById('marks-max').value.trim();

  const branches = Array.from(
    document.querySelectorAll('.branches-box input:checked')
  ).map(cb => cb.value);

  // ✅ Clear previous errors
  document.querySelectorAll('.error-text').forEach(el => el.textContent = "");
  document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));

  // ✅ Get elements
  const nameInput = document.getElementById('fullname');
  const nameError = document.getElementById('nameError');

  const mobileInput = document.getElementById('mobile');
  const mobileError = document.getElementById('mobileError');

  const locationInput = document.getElementById('location');
  const locationError = document.getElementById('locationError');

  const branchBox = document.querySelector('.branches-box');
  const branchError = document.getElementById('branchError');

  const collegeInput = document.getElementById('collegename');
const collegeError = document.getElementById('collegeError');

const scoredInput = document.getElementById('marks-scored');
const scoredError = document.getElementById('scoredError');

const maxInput = document.getElementById('marks-max');
const maxError = document.getElementById('maxError');

  let isValid = true;

  // 👤 Name validation
  if (!name) {
    nameError.textContent = "Please enter your full name";
    nameInput.classList.add("input-error");
    nameInput.focus();
    isValid = false;
  }

  // 🏫 College validation
if (!college) {
  collegeError.textContent = "Please enter your college name";
  collegeInput.classList.add("input-error");

  if (isValid) collegeInput.focus();
  isValid = false;
}

  // 📱 Mobile validation
  if (!/^\d{10}$/.test(mobile)) {
    mobileError.textContent = "Please enter a valid 10-digit mobile number";
    mobileInput.classList.add("input-error");

    if (isValid) mobileInput.focus();
    isValid = false;
  }

  // 📍 Location validation
  if (!location) {
    locationError.textContent = "Please enter your location";
    locationInput.classList.add("input-error");

    if (isValid) locationInput.focus();
    isValid = false;
  }

  // 📝 Marks validation

// Empty check
if (!scored) {
  scoredError.textContent = "Please enter marks scored";
  scoredInput.classList.add("input-error");

  if (isValid) scoredInput.focus();
  isValid = false;
}

if (!max) {
  maxError.textContent = "Please enter max marks";
  maxInput.classList.add("input-error");

  if (isValid) maxInput.focus();
  isValid = false;
}

// Logical check
if (scored && max && Number(scored) > Number(max)) {
  scoredError.textContent = "Marks scored cannot be greater than max marks";
  scoredInput.classList.add("input-error");

  if (isValid) scoredInput.focus();
  isValid = false;
}

  // 🎓 Branch validation
  if (branches.length === 0) {
    branchError.textContent = "Please choose at least one preferred branch";
    branchBox.classList.add("input-error");
    isValid = false;
  }

  // ❌ Stop if invalid
  if (!isValid) return;

  const data = {
    fullname: name,
    mobile: mobile,
    collegename: college,
    location: location,
    marksScored: Number(scored),
    marksMax: Number(max),
    branches: branches
  };

  console.log("📤 Sending Data:", data);

  try {
    const res = await fetch("http://192.168.1.5:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    console.log("📥 Response:", result);

    if (result.userId) {
      localStorage.setItem("userId", result.userId);
      console.log("✅ Stored userId:", result.userId); 
      window.location.href = "instructions.html";
    } else {
      alert("❌ Login failed");
    }

  } catch (err) {
    console.log("❌ ERROR:", err);
    alert("Server not reachable");
  }
} 