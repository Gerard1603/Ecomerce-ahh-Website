// Product data
      const products = [
        {
          id: 1,
          name: "Kapeng Barako",
          price: 120,
          description:
            "Strong and aromatic coffee from Batangas with spicy and chocolatey notes",
          image: "https://placehold.co/300x200",
        },
        {
          id: 2,
          name: "Sagada Blend",
          price: 150,
          description: "Floral and fruity flavors from the highlands of Sagada",
          image: "https://placehold.co/300x200",
        },
        {
          id: 3,
          name: "Benguet Arabica",
          price: 140,
          description: "Smooth and balanced with hints of caramel and nuts",
          image: "https://placehold.co/300x200",
        },
        {
          id: 4,
          name: "Ube Latte",
          price: 180,
          description: "Creamy latte with sweet ube (purple yam) flavor",
          image: "https://placehold.co/300x200",
        },
        {
          id: 5,
          name: "Tablea Chocolate",
          price: 160,
          description:
            "Rich traditional Filipino hot chocolate made from cacao tablets",
          image: "https://placehold.co/300x200",
        },
        {
          id: 6,
          name: "Muscovado Latte",
          price: 170,
          description: "Latte sweetened with natural muscovado sugar",
          image: "https://placehold.co/300x200",
        },
      ];

      // DOM elements
      const loginBtn = document.getElementById("login-btn");
      const registerBtn = document.getElementById("register-btn");
      const cartBtn = document.getElementById("cart-btn");
      const logoutBtn = document.getElementById("logout-btn");
      const themeToggle = document.getElementById("theme-toggle");
      const heroOrderBtn = document.getElementById("hero-order");
      const loginModal = document.getElementById("login-modal");
      const registerModal = document.getElementById("register-modal");
      const cartModal = document.getElementById("cart-modal");
      const closeButtons = document.querySelectorAll(".close-modal");
      const showRegister = document.getElementById("show-register");
      const showLogin = document.getElementById("show-login");
      const loginForm = document.getElementById("login-form");
      const registerForm = document.getElementById("register-form");
      const productsContainer = document.getElementById("products-container");
      const cartItemsContainer = document.getElementById("cart-items");
      const cartCount = document.getElementById("cart-count");
      const cartTotal = document.getElementById("cart-total");
      const checkoutBtn = document.getElementById("checkout-btn");

      // State
      let currentUser = null;
      let cart = [];

      // Initialize
      document.addEventListener("DOMContentLoaded", () => {
        renderProducts();
        checkAuth();
        displayCartCount();
      });

      // Event listeners
      loginBtn.addEventListener(
        "click",
        () => (loginModal.style.display = "flex")
      );
      registerBtn.addEventListener(
        "click",
        () => (registerModal.style.display = "flex")
      );
      cartBtn.addEventListener("click", () => showCart());
      logoutBtn.addEventListener("click", logout);
      heroOrderBtn.addEventListener("click", () => {
        if (currentUser) {
          cartModal.style.display = "flex";
        } else {
          loginModal.style.display = "flex";
        }
      });

      themeToggle.addEventListener("click", toggleTheme);
      showRegister.addEventListener("click", () => {
        loginModal.style.display = "none";
        registerModal.style.display = "flex";
      });
      showLogin.addEventListener("click", () => {
        registerModal.style.display = "none";
        loginModal.style.display = "flex";
      });
      closeButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
          this.closest(".modal").style.display = "none";
        });
      });
      loginForm.addEventListener("submit", handleLogin);
      registerForm.addEventListener("submit", handleRegister);
      checkoutBtn.addEventListener("click", checkout);

      // Close modal when clicking outside
      window.addEventListener("click", (e) => {
        if (e.target.classList.contains("modal")) {
          e.target.style.display = "none";
        }
      });

      // Functions
      function renderProducts() {
        productsContainer.innerHTML = "";
        products.forEach((product) => {
          const productCard = document.createElement("div");
          productCard.className = "product-card";
          productCard.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name} - ${
            product.description
          }">
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-desc">${product.description}</p>
                        <div class="product-bottom">
                            <span class="product-price">₱${product.price.toFixed(
                              2
                            )}</span>
                            <button class="add-to-cart" data-id="${
                              product.id
                            }">Add to Cart</button>
                        </div>
                    </div>
                `;
          productsContainer.appendChild(productCard);
        });

        // Add event listeners to the new buttons
        document.querySelectorAll(".add-to-cart").forEach((btn) => {
          btn.addEventListener("click", addToCart);
        });
      }

      function addToCart(e) {
        if (!currentUser) {
          loginModal.style.display = "flex";
          return;
        }

        const productId = parseInt(e.target.getAttribute("data-id"));
        const product = products.find((p) => p.id === productId);

        const existingItem = cart.find((item) => item.id === productId);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            ...product,
            quantity: 1,
          });
        }

        displayCartCount();

        // Visual feedback
        e.target.textContent = "Added!";
        e.target.style.backgroundColor = "#2ecc71";
        setTimeout(() => {
          e.target.textContent = "Add to Cart";
          e.target.style.backgroundColor = "";
        }, 1000);
      }

      function displayCartCount() {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
      }

      function showCart() {
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
          cartItemsContainer.innerHTML =
            '<div class="cart-empty">Your cart is empty</div>';
          cartTotal.textContent = "₱0.00";
          checkoutBtn.disabled = true;
        } else {
          cart.forEach((item) => {
            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";
            cartItem.innerHTML = `
                        <div class="cart-item-info">
                            <div class="cart-item-image">
                                <img src="${item.image}" alt="${item.name}">
                            </div>
                            <div>
                                <div class="cart-item-name">${item.name}</div>
                                <div class="cart-item-price">₱${item.price.toFixed(
                                  2
                                )}</div>
                            </div>
                        </div>
                        <div class="cart-item-actions">
                            <input type="number" class="cart-item-quantity" value="${
                              item.quantity
                            }" min="1" data-id="${item.id}">
                            <button class="remove-item" data-id="${
                              item.id
                            }">×</button>
                        </div>
                    `;
            cartItemsContainer.appendChild(cartItem);
          });

          // Add event listeners
          document.querySelectorAll(".cart-item-quantity").forEach((input) => {
            input.addEventListener("change", updateCartItem);
          });

          document.querySelectorAll(".remove-item").forEach((btn) => {
            btn.addEventListener("click", removeCartItem);
          });

          // Calculate total
          const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          cartTotal.textContent = `₱${total.toFixed(2)}`;
          checkoutBtn.disabled = false;
        }

        cartModal.style.display = "flex";
      }

      function updateCartItem(e) {
        const productId = parseInt(e.target.getAttribute("data-id"));
        const quantity = parseInt(e.target.value);

        if (quantity < 1) {
          e.target.value = 1;
          return;
        }

        const item = cart.find((item) => item.id === productId);
        if (item) {
          item.quantity = quantity;
          displayCartCount();
          showCart();
        }
      }

      function removeCartItem(e) {
        const productId = parseInt(e.target.getAttribute("data-id"));
        cart = cart.filter((item) => item.id !== productId);
        displayCartCount();
        showCart();
      }

      function handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        // Simple validation
        if (email && password) {
          // In a real app, you would authenticate with a server
          currentUser = {
            email: email,
            name: email.split("@")[0],
          };

          // Update UI
          loginBtn.style.display = "none";
          registerBtn.style.display = "none";
          cartBtn.style.display = "";
          logoutBtn.style.display = "";

          loginModal.style.display = "none";
          alert(`Welcome back, ${currentUser.name}!`);
        } else {
          alert("Please fill in all fields");
        }
      }

      function handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById("register-name").value;
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;
        const confirm = document.getElementById("register-confirm").value;

        // Simple validation
        if (!name || !email || !password || !confirm) {
          alert("Please fill in all fields");
          return;
        }

        if (password !== confirm) {
          alert("Passwords do not match");
          return;
        }

        // In a real app, you would register with a server
        currentUser = {
          email: email,
          name: name,
        };

        // Update UI
        loginBtn.style.display = "none";
        registerBtn.style.display = "none";
        cartBtn.style.display = "";
        logoutBtn.style.display = "";

        registerModal.style.display = "none";
        alert(`Welcome to Kape Kalakal, ${name}!`);
      }

      function logout() {
        currentUser = null;
        cart = [];

        // Update UI
        loginBtn.style.display = "";
        registerBtn.style.display = "";
        cartBtn.style.display = "none";
        logoutBtn.style.display = "none";
        displayCartCount();

        alert("You have been logged out");
      }

      function checkAuth() {
        // In a real app, you would check for an existing session
        if (currentUser) {
          loginBtn.style.display = "none";
          registerBtn.style.display = "none";
          cartBtn.style.display = "";
          logoutBtn.style.display = "";
        }
      }

      function checkout() {
        if (cart.length === 0) return;

        alert(
          `Order placed! Total: ${cartTotal.textContent}\nThank you for your purchase, ${currentUser.name}!`
        );
        cart = [];
        displayCartCount();
        cartModal.style.display = "none";
      }

      function toggleTheme() {
        const currentTheme =
          document.documentElement.getAttribute("data-theme");
        if (currentTheme === "dark") {
          document.documentElement.removeAttribute("data-theme");
          themeToggle.textContent = "🌓";
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
          themeToggle.textContent = "☀️";
        }
      }