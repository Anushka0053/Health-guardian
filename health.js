const medicineData = {
    "fever": ["Paracetamol", "Crocin"],
    "cough": ["Benadryl", "Coughrex"],
    "headache": ["Aspirin", "Saridon"],
    "cold": ["Cetirizine", "Sinarest"],
    "fatigue": ["Revital", "B-Complex"],
    "body pain": ["Brufen", "Combiflam"],
    "sore throat": ["Strepsils", "Vicks Lozenges"],
    "diarrhea": ["ORS", "Loperamide"],
    "nausea": ["Domperidone", "Emeset"],
    "vomiting": ["Ondansetron", "Vomikind"],
    "congestion": ["Otrivin", "Nasivion"],
    "dizziness": ["Meclizine", "Vertin"],

  };

  function checkSymptoms() {
    const checkedSymptoms = Array.from(document.querySelectorAll('input[name="symptom"]:checked')).map(cb => cb.value);

    if (checkedSymptoms.length === 0) {
      document.getElementById("result").innerHTML = "<strong>Please select at least one symptom.</strong>";
      return;
    }

    let suggestedMeds = new Set();
    checkedSymptoms.forEach(symptom => {
      if (medicineData[symptom]) {
        medicineData[symptom].forEach(med => suggestedMeds.add(med));
      }
    });

    const resultText = `
      <h3>Based on your symptoms (${checkedSymptoms.join(", ")}), we recommend:</h3>
      <ul>${[...suggestedMeds].map(med => `<li>${med}</li>`).join("")}</ul>
    `;

    document.getElementById("result").innerHTML = resultText;
  }

  function resetForm() {
    document.getElementById("result").innerHTML = "";
  }

  document.getElementById("medicineLink").addEventListener("click", showSymptomChecker);
  document.getElementById("medicineBtn").addEventListener("click", showSymptomChecker);
  document.getElementById("serviceCard").addEventListener("click", showSymptomChecker);

  function showSymptomChecker(event) {
    event.preventDefault();
    const tab = document.getElementById("symptomTab");
    tab.style.display = "flex";
  }

  




  
// Doctor Consultation Tab
  function openConsultation() {
  document.getElementById("consultationTab").classList.remove("hidden");
}

function closeConsultation() {
  document.getElementById("consultationTab").classList.add("hidden");
}



// Medicine Reminder Tab
function openMedicineReminder() {
  document.getElementById("medicineReminderTab").classList.remove("hidden");
}

function closeMedicineReminder() {
  document.getElementById("medicineReminderTab").classList.add("hidden");
}

// Show popup notification
function showPopupNotification() {
  const popup = document.getElementById("popupNotification");
  popup.classList.remove("hidden");
  popup.classList.add("show");
  setTimeout(() => {
    popup.classList.remove("show");
    popup.classList.add("hidden");
  }, 2000);
}

// Handle Add Reminder
document.getElementById("addReminderBtn").addEventListener("click", function () {
  const name = document.querySelector('input[placeholder*="Calcium"]').value;
  const time = document.querySelector('input[type="time"]').value;
  const dosage = document.querySelector('input[placeholder*="1 tablet"]').value;
  const freq = document.querySelector('select').value;

  if (!name || !time || !dosage || !freq) {
    alert("Please fill all fields.");
    return;
  }

  // Create a new reminder entry
  const reminderList = document.querySelector(".reminder-list");
  const newReminder = document.createElement("div");
  newReminder.className = "reminder-item";

  newReminder.innerHTML = `
    <div class="reminder-info">
      <strong>${name}</strong><br />
      <small>${time} | ${dosage} | ${freq}</small>
    </div>
    <div class="reminder-actions">
      <span title="Reminder Active">🔔</span>
      <span title="Delete" style="color:red; cursor:pointer;" onclick="this.closest('.reminder-item').remove()">🗑️</span>
    </div>
  `;

  // Append the new reminder
  reminderList.appendChild(newReminder);

  // Show popup
  showPopupNotification();

  // Optional: clear inputs
  document.querySelector('input[placeholder*="Calcium"]').value = "";
  document.querySelector('input[type="time"]').value = "";
  document.querySelector('input[placeholder*="1 tablet"]').value = "";
  document.querySelector('select').selectedIndex = 0;
});





// Emergency Tab
function openEmergencyTab() {
  document.getElementById("emergencyTab").classList.remove("hidden");
}

function closeEmergencyTab() {
  document.getElementById("emergencyTab").classList.add("hidden");
}

function showNotification() {
  const notification = document.getElementById("notification");

  notification.classList.add("show");

  // Automatically hide after 3 seconds
  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}


  


// Consultation Modal Logic
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("consultation-modal");
  const closeBtn = modal.querySelector(".close");
  const doctorCards = document.querySelectorAll(".doctor-card:not(.unavailable)");

  doctorCards.forEach(card => {
    card.addEventListener("click", () => {
      modal.style.display = "block";
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  const timeButtons = modal.querySelectorAll(".time-slots button");
  timeButtons.forEach(button => {
    button.addEventListener("click", () => {
      timeButtons.forEach(btn => btn.style.backgroundColor = "white");
      timeButtons.forEach(btn => btn.style.color = "black");
      button.style.backgroundColor = "#c7b389";
      button.style.color = "white";
    });
  });

  const consultButtons = modal.querySelectorAll(".consultation-type .type-btn");
  consultButtons.forEach(button => {
    button.addEventListener("click", () => {
      consultButtons.forEach(btn => {
        btn.style.backgroundColor = "#eee";
        btn.style.fontWeight = "normal";
      });
      button.style.backgroundColor = "white";
      button.style.fontWeight = "bold";
    });
  });

  const bookBtn = modal.querySelector(".book-btn");
  const notification = document.getElementById("consultation-notification");

  bookBtn.addEventListener("click", () => {
    const name = modal.querySelector("input[placeholder='Enter your full name']").value.trim();
    const phone = modal.querySelector("input[placeholder='Your contact number']").value.trim();
    const date = modal.querySelector("input[type='date']").value;

    if (name && phone && date) {
      notification.style.display = "block";

      setTimeout(() => {
        notification.style.display = "none";
      }, 3000);
      modal.style.display = "none";

      // Optionally clear inputs
      modal.querySelectorAll("input").forEach(input => input.value = "");
    } else {
      alert("Please fill in all details before booking.");
    }
  });
});













    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const openModalBtn = document.getElementById("openModalBtn");
    const modal = document.getElementById("authModal");
    const closeModalBtn = document.getElementById("closeModal");

    // Dummy user 
    let dummyUsers = [
      { email:"123@gmail.com", password:"12345"},
      { email: "user@email.com", password: "password123" },
      { email: "admin@health.com", password: "adminpass" },
      { email: "doctor@health.com", password: "docsecure" },
    ];

    // Switch tabs 
    function showLoginForm() {
      loginForm.style.display = "flex";
      registerForm.style.display = "none";
      loginTab.style.background = "#f2f2f2";
      registerTab.style.background = "white";
      loginTab.style.fontWeight = "bold";
      registerTab.style.fontWeight = "normal";
    }

    function showRegisterForm() {
      loginForm.style.display = "none";
      registerForm.style.display = "flex";
      loginTab.style.background = "white";
      registerTab.style.background = "#f2f2f2";
      loginTab.style.fontWeight = "normal";
      registerTab.style.fontWeight = "bold";
    }

    // Initial tab state
    showLoginForm();

    // Event listeners for tabs
    loginTab.addEventListener("click", showLoginForm);
    registerTab.addEventListener("click", showRegisterForm);

    // Open modal
    openModalBtn.addEventListener("click", () => {
      modal.style.display = "flex";
      showLoginForm();
    });

    // Close modal and clear inputs
    closeModalBtn.addEventListener("click", () => {
      modal.style.display = "none";

      // Clear all inputs and uncheck checkboxes
      const allInputs = modal.querySelectorAll("input");
      allInputs.forEach(input => {
        if (input.type === "checkbox") {
          input.checked = false;
        } else {
          input.value = "";
        }
      });
    });

    // Login form submission
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailInput = loginForm.querySelector('input[type="email"]').value.trim();
      const passwordInput = loginForm.querySelector('input[type="password"]').value.trim();

      const matchedUser = dummyUsers.find(
        user => user.email === emailInput && user.password === passwordInput
      );

      if (matchedUser) {
        alert("✅ Login successful!");
        modal.style.display = "none";
        closeModalBtn.click(); // also clear inputs
      } else {
        alert("❌ Invalid email or password.");
      }
    });

    // Register form submission
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const inputs = registerForm.querySelectorAll('input');
      const name = inputs[0].value.trim();
      const email = inputs[1].value.trim();
      const password = inputs[2].value.trim();
      const confirmPassword = inputs[3].value.trim();
      const termsChecked = inputs[4].checked;

      if (!name || !email || !password || !confirmPassword) {
        alert("❌ Please fill out all fields.");
        return;
      }

      if (password !== confirmPassword) {
        alert("❌ Passwords do not match.");
        return;}
  if (!termsChecked) {
    alert("❌ Please accept the Terms of Service and Privacy Policy.");
    return;
  }

  const userExists = dummyUsers.some(user => user.email === email);
  if (userExists) {
    alert("❌ Email already registered.");
    return;
  }

  dummyUsers.push({ email, password });
  alert("✅ Registration successful! You can now login.");
  showLoginForm();

  // Clear inputs after registration
  closeModalBtn.click();
});
