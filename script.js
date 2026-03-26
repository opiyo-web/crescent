const foods = [
  // Burgers
  { name: "Burger", price: 250, category: "burgers" },
  { name: "Cheese Burger", price: 300, category: "burgers" },
  { name: "Double Burger", price: 450, category: "burgers" },
  { name: "Chicken Burger", price: 320, category: "burgers" },
  
  // Traditional Food
  { name: "Chapati Beans", price: 150, category: "traditional" },
  { name: "Ugali Beef", price: 350, category: "traditional" },
  { name: "Pilau", price: 300, category: "traditional" },
  { name: "Biryani", price: 500, category: "traditional" },
  { name: "Fried Rice", price: 350, category: "traditional" },
  { name: "Grilled Fish", price: 700, category: "traditional" },
  { name: "Steak", price: 1000, category: "traditional" },
  
  // Pizza & Pasta
  { name: "Pizza", price: 800, category: "burgers" },
  { name: "Spaghetti", price: 350, category: "burgers" },
  { name: "Noodles", price: 300, category: "burgers" },
  
  // Sides
  { name: "Fries", price: 200, category: "burgers" },
  { name: "Chicken Wings", price: 600, category: "burgers" },
  { name: "Hot Dog", price: 300, category: "burgers" },
  { name: "Samosa", price: 50, category: "burgers" },
  
  // Desserts
  { name: "Mandazi", price: 30, category: "desserts" },
  { name: "Pancakes", price: 200, category: "desserts" },
  { name: "Ice Cream", price: 150, category: "desserts" },
  { name: "Fruit Salad", price: 200, category: "desserts" },
  
  // Beverages
  { name: "Milkshake", price: 250, category: "beverages" },
  { name: "Soda", price: 100, category: "beverages" },
  { name: "Coffee", price: 120, category: "beverages" },
  { name: "Tea", price: 80, category: "beverages" }
];

const foodList = document.getElementById("food-list");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const cartSidebar = document.getElementById("cart-sidebar");
const cartToggleBtn = document.querySelector(".cart-toggle-btn");

let cart = [];
let currentCategory = "all";

// Initialize
displayFoods(foods);

function displayFoods(itemsToDisplay) {
  foodList.innerHTML = "";
  itemsToDisplay.forEach(food => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${food.name}</h3>
      <p class="category">${food.category}</p>
      <p>KES ${food.price}</p>
      <button onclick=\"addToCart('${food.name}', ${food.price})\">Add to Cart</button>
    `;
    foodList.appendChild(card);
  });
}

function filterCategory(category) {
  currentCategory = category;
  
  // Update button styles
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
  
  if (category === "all") {
    displayFoods(foods);
  } else {
    const filtered = foods.filter(food => food.category === category);
    displayFoods(filtered);
  }
}

function addToCart(name, price) {
  cart.push({ name, price, id: Date.now() });
  updateCart();
  toggleCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  
  cart.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} - KES ${item.price}</span>
      <button class="remove-btn" onclick=\"removeFromCart(${item.id})\">Remove</button>
    `;
    cartItems.appendChild(li);
    total += item.price;
  });
  
totalDisplay.textContent = "Total: KES " + total;
}

function toggleCart() {
  cartSidebar.classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  
  // Build order summary
  let orderSummary = "🍔 *CRESCENT FOOD STORE ORDER* 🍔\n\n";
  let total = 0;
  
  cart.forEach(item => {
    orderSummary += `✓ ${item.name} - KES ${item.price}\n`;
    total += item.price;
  });
  
  orderSummary += `\n💰 *Total: KES ${total}*\n`;
  orderSummary += `\nPlease confirm your order and provide delivery address.`;
  
  // WhatsApp link
  const whatsappNumber = "254742421333"; // Without + for URL
  const encodedMessage = encodeURIComponent(orderSummary);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  
  // Open WhatsApp
  window.open(whatsappUrl, "_blank");
  
  // Clear cart
  cart = [];
  updateCart();
  cartSidebar.classList.remove("open");
}