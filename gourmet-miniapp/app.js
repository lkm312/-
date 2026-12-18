const products = [
  {
    id: 1,
    category: "肉类",
    origin: "FRANCE · PERIGORD",
    name: "黑松露鹅肝酱 · 150g",
    price: 288,
    unit: "/ 瓶",
    tag: "主厨推荐",
    image: "assets/foie-gras.svg"
  },
  {
    id: 2,
    category: "海鲜",
    origin: "NORWAY · ARTIC",
    name: "挪威北极王海苔虾",
    price: 168,
    unit: "/ 盒",
    tag: "限时珍选",
    image: "assets/shrimp.svg"
  },
  {
    id: 3,
    category: "肉类",
    origin: "SPAIN · IBÉRICO",
    name: "五年橡果黑猪火腿",
    price: 398,
    unit: "/ 片装",
    tag: "稀有年份",
    image: "assets/ham.svg"
  },
  {
    id: 4,
    category: "酒饮",
    origin: "ITALY · TUSCANY",
    name: "托斯卡纳赤霞珠珍藏",
    price: 528,
    unit: "/ 750ml",
    tag: "庄园直供",
    image: "assets/wine.svg"
  },
  {
    id: 5,
    category: "礼盒",
    origin: "AURELIS · SELECTION",
    name: "法式年节尊享礼盒",
    price: 688,
    unit: "/ 礼盒",
    tag: "节庆礼献",
    image: "assets/gift.svg"
  },
  {
    id: 6,
    category: "海鲜",
    origin: "JAPAN · HOKKAIDO",
    name: "北海道冷冻生海胆",
    price: 238,
    unit: "/ 盒",
    tag: "空运直达",
    image: "assets/uni.svg"
  }
];

const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cart = [];

function renderProducts(list) {
  grid.innerHTML = list.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="tag">${product.tag}</span>
        <button class="favorite" aria-label="收藏 ${product.name}" data-favorite="${product.id}">
          <svg viewBox="0 0 24 24"><path d="M20.8 8.2c0 5.4-8.8 10.8-8.8 10.8S3.2 13.6 3.2 8.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.8 1.7Z"/></svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-origin">${product.origin}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-bottom">
          <div class="product-price">¥${product.price}<small>${product.unit}</small></div>
          <button class="add-button" aria-label="加入购物袋" data-add="${product.id}">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function updateCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (!cart.length) {
    cartItems.innerHTML = '<div class="empty-cart">购物袋空空如也</div>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="cart-row-name">${item.name}</div>
          <div class="cart-row-price">¥${item.price} × ${item.quantity}</div>
        </div>
        <button aria-label="减少数量" data-remove="${item.id}">−</button>
      </div>
    `).join("");
  }
  cartTotal.textContent = `¥${cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}`;
}

renderProducts(products);

grid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  if (addButton) {
    const id = Number(addButton.dataset.add);
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    updateCart();
    addButton.textContent = "✓";
    setTimeout(() => { addButton.textContent = "+"; }, 700);
  }
  if (favoriteButton) favoriteButton.classList.toggle("active");
});

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.category;
    renderProducts(category === "全部" ? products : products.filter(product => product.category === category));
  });
});

document.getElementById("searchInput").addEventListener("input", event => {
  const keyword = event.target.value.trim().toLowerCase();
  renderProducts(products.filter(product =>
    product.name.toLowerCase().includes(keyword) ||
    product.category.toLowerCase().includes(keyword) ||
    product.origin.toLowerCase().includes(keyword)
  ));
});

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
  });
});

function openDrawer() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.getElementById("cartFloat").addEventListener("click", openDrawer);
document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);

cartItems.addEventListener("click", event => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  const id = Number(removeButton.dataset.remove);
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity -= 1;
  if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
  updateCart();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return;
  document.getElementById("checkoutButton").textContent = "结算中…";
  setTimeout(() => {
    document.getElementById("checkoutButton").textContent = "去结算";
  }, 1000);
});

updateCart();
