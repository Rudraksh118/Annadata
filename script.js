// Default 14 Indian farming products
const defaultProducts = [
  { name: "Wheat", price: 30, image: "images/wheat.jpg" },
  { name: "Rice", price: 40, image: "images/rice.jpg" },
  { name: "Sugarcane", price: 50, image: "images/sugarcane.jpg" },
  { name: "Cotton", price: 60, image: "images/cotton.jpg" },
  { name: "Tomatoes", price: 25, image: "images/tomatoes.jpg" },
  { name: "Onions", price: 20, image: "images/onions.jpg" },
  { name: "Potatoes", price: 22, image: "images/potatoes.jpg" },
  { name: "Corn (Maize)", price: 28, image: "images/corn.jpg" },
  { name: "Mustard Seeds", price: 45, image: "images/mustard.jpg" },
  { name: "Pulses (Dal)", price: 55, image: "images/pulses.jpg" },
  { name: "Tea Leaves", price: 120, image: "images/tea.jpg" },
  { name: "Apples", price: 150, image: "images/apples.jpg" },
  { name: "Bananas", price: 40, image: "images/bananas.jpg" },
  { name: "Mangoes", price: 100, image: "images/mangoes.jpg" }
];
// ==================== PRODUCT STORAGE ====================
let products = JSON.parse(localStorage.getItem("products")) || [];

// ==================== ADD PRODUCT PAGE ====================
const form = document.getElementById("productForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const price = document.getElementById("productPrice").value.trim();
    const imageInput = document.getElementById("productImage");

    if (!name || !price || !imageInput.files[0]) {
      alert("Please fill all fields and select an image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      const imageBase64 = event.target.result;

      const newProduct = {
        id: Date.now(), // unique ID for each product
        name,
        price,
        image: imageBase64,
      };

      products.push(newProduct);
      localStorage.setItem("products", JSON.stringify(products));

      alert("✅ Product added successfully!");
      form.reset();
      window.location.href = "products.html";
    };

    reader.readAsDataURL(imageInput.files[0]);
  });
}

// ==================== DISPLAY PRODUCTS PAGE ====================
const productGrid = document.querySelector(".product-grid");
if (productGrid) {
  displayProducts();
}

function displayProducts() {
  productGrid.innerHTML = "";

  if (products.length === 0) {
    productGrid.innerHTML = "<p>No products available yet. Add one now!</p>";
  } else {
    products.forEach((p) => {
      const card = document.createElement("div");
      card.classList.add("product-card");

    card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price} / kg</p>
        <button class="buy-btn" onclick="buyProduct(${p.id})">🛒 Buy</button>
        <button class="delete-btn" onclick="deleteProduct(${p.id})">🗑 Delete</button>
`;

      productGrid.appendChild(card);
    });
  }
}

// ==================== DELETE PRODUCT FUNCTION ====================
function deleteProduct(id) {
  if (confirm("Are you sure you want to delete this product?")) {
    products = products.filter((p) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
    alert("🗑 Product deleted successfully!");
  }
}

// ==================== BUY PRODUCT FUNCTION ====================
function buyProduct(id) {
  const product = products.find((p) => p.id === id);
  if (product) {
    alert(
      `🛒 You are buying "${product.name}" for ₹${product.price}/kg.\n\n` +
      `Please contact the seller directly at 📞 +91 98765-43210\n` +
      `or scan the QR on the Contact page to complete your payment.`
    );
  }
}


// ==================== REGISTER PAGE ====================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    if (!name || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("✅ Registration successful! You can now log in.");
    window.location.href = "login.html";
  });
}

// ==================== LOGIN PAGE ====================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && storedUser.email === email && storedUser.password === password) {
      alert(`Welcome back, ${storedUser.name}!`);
      localStorage.setItem("loggedIn", "true");
      window.location.href = "index.html";
    } else {
      alert("❌ Invalid credentials. Please try again.");
    }
  });
}

// ==================== LOGOUT ====================
function logout() {
  localStorage.removeItem("loggedIn");
  alert("You have been logged out.");
  window.location.href = "login.html";
}
