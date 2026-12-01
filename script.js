
const products = [
  {
    id: 1,
    name: "Everyday Tote Bag",
    category: "Accessories",
    price: 499,
    emoji: "👜",
    description: "A simple bag for everyday essentials."
  },
  {
    id: 2,
    name: "Study Desk Lamp",
    category: "Study",
    price: 599,
    emoji: "💡",
    description: "Brighten your study corner."
  },
  {
    id: 3,
    name: "Desk Organizer",
    category: "Organization",
    price: 299,
    emoji: "🗂️",
    description: "Keep your desk neat and tidy."
  },
  {
    id: 4,
    name: "Elegant Ethnic Outfit",
    category: "Fashion",
    price: 1499,
    emoji: "👗",
    description: "An elegant outfit idea for special occasions."
  }
];

let cart = [];

const productGrid = document.getElementById("product-grid");

function displayProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image">${product.emoji}</div>
      <span class="eyebrow">${product.category}</span>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-bottom">
        <strong>₹${product.price}</strong>
        <button class="primary-button"
          onclick="addToCart(${product.id})">
          Add +
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  cart.push(product);

  document.getElementById("cart-count").textContent = cart.length;
  alert(`${product.name} added to your cart! 💜`);
}

function showCart() {
  if (cart.length === 0) {
    alert("Your cart is empty! Explore products and add something you like.");
    return;
  }

  const cartItems = cart
    .map(item => `${item.name} - ₹${item.price}`)
    .join("\n");

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  alert(`YOUR NEEDNEST CART 🛍️\n\n${cartItems}\n\nTotal: ₹${total}`);
}

// Budget planner
document.getElementById("planner-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const need = document.getElementById("need").value.trim();
  const budget = Number(document.getElementById("budget").value);
  const result = document.getElementById("planner-result");

  if (!need || budget <= 0) {
    result.textContent = "Please enter your need and a valid budget.";
    return;
  }

  const matches = products.filter(product => product.price <= budget);

  if (matches.length > 0) {
    const suggestions = matches
      .map(product => `${product.name} (₹${product.price})`)
      .join(", ");

    result.textContent =
      `Your need: ${need}. Within ₹${budget}, explore: ${suggestions}. These are sample suggestions, so check whether they fit your need.`;
  } else {
    result.textContent =
      `Your budget is ₹${budget}. Our current sample products are above this amount. Try adjusting your budget or explore lower-cost options.`;
  }
});

// AI Stylist demo
function openStylist() {
  document.getElementById("stylist-modal").hidden = false;
}

function closeStylist() {
  document.getElementById("stylist-modal").hidden = true;
}

function recommendStyle() {
  const occasion = document.getElementById("occasion").value;
  const budget = Number(document.getElementById("style-budget").value);
  const preference = document.getElementById("style-pref").value;
  const result = document.getElementById("style-result");

  if (!budget || budget <= 0) {
    result.textContent = "Please enter your outfit budget first.";
    return;
  }

  let outfitIdea = "";

  if (occasion === "Wedding") {
    outfitIdea = preference === "Western"
      ? "Try an elegant evening dress with simple accessories."
      : "Explore an elegant saree, salwar suit, or fusion outfit.";
  } else if (occasion === "College farewell") {
    outfitIdea = preference === "Traditional"
      ? "Try a stylish kurti set or an elegant ethnic outfit."
      : "Explore a maxi dress, jumpsuit, or smart fusion look.";
  } else if (occasion === "Birthday party") {
    outfitIdea = preference === "Minimal"
      ? "Try a clean, minimal outfit with one statement accessory."
      : "Explore a party dress or a coordinated outfit.";
  } else if (occasion === "Interview") {
    outfitIdea = "Choose a neat formal outfit, comfortable footwear, and subtle accessories.";
  } else {
    outfitIdea = "Try a comfortable outfit with colours and accessories you enjoy.";
  }

  const affordableProducts = products.filter(product =>
    product.category === "Fashion" && product.price <= budget
  );

  const productNote = affordableProducts.length
    ? ` A sample fashion item within budget is ${affordableProducts[0].name} at ₹${affordableProducts[0].price}.`
    : " The sample collection has no fashion product within this budget yet.";

  result.textContent =
    `Your ${occasion} style idea: ${outfitIdea} Preferred style: ${preference}. Budget: ₹${budget}.${productNote} This is a demo recommendation, not a real AI analysis.`;
}

// Show products when the page loads
displayProducts();
