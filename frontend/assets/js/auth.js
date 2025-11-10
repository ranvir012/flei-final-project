const API_URL = "http://localhost:5000/api";

// signup
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role })
    });
    const data = await res.json();
    const msg = document.getElementById("signupMsg");
    if (res.ok) { msg.style.color="green"; msg.innerText="Signup successful. Redirecting..."; setTimeout(()=>location.href='login.html',1200); }
    else { msg.style.color="red"; msg.innerText = data.message || "Signup failed"; }
  });
}

// login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    const msg = document.getElementById("loginMsg");
    if (res.ok) { localStorage.setItem('user', JSON.stringify(data)); msg.style.color='green'; msg.innerText='Login successful. Redirecting...'; setTimeout(()=>location.href='index.html',900); }
    else { msg.style.color='red'; msg.innerText = data.message || 'Invalid credentials'; }
  });
}
