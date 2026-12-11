// المرحلة ١: بنحمّل المنتجات من JSON، وبنحفظ السلة في المتصفح.
const grid = document.getElementById('products');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

const CART_KEY = 'small-store-cart';
let allProducts = [];

// بنقرا السلة من localStorage. لو مفيش حاجة محفوظة بترجع مصفوفة فاضية.
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(id) {
  const cart = getCart();
  if (cart.includes(id)) return; // المنتج موجود خلاص، مش بنكرره
  cart.push(id);
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  const cart = getCart().filter(x => x !== id);
  saveCart(cart);
  renderCart();
}

// بترسم السلة كلها من جديد: العدد في الهيدر، وقايمة المنتجات، والإجمالي
function renderCart() {
  const cart = getCart();
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="empty">السلة فاضية</li>';
    cartTotal.textContent = 'الإجمالي: 0 ج.م';
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map(id => {
    const p = allProducts.find(x => x.id === id);
    if (!p) return ''; // المنتج اتشال من products.json
    total = total + p.price;
    return `<li><span>${p.name}</span><span>${p.price} ج.م</span><button class="del" onclick="removeFromCart(${p.id})">حذف</button></li>`;
  }).join('');
  cartTotal.textContent = `الإجمالي: ${total} ج.م`;
}

async function loadProducts() {
  try {
    const res = await fetch('data/products.json');
    const products = await res.json();
    allProducts = products;
    grid.innerHTML = products.map(p => `
      <article class="card">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p class="price">${p.price} ج.م</p>
        <button onclick="addToCart(${p.id})">أضف للسلة</button>
      </article>`).join('');
    renderCart();
  } catch (e) {
    grid.textContent = 'مش قادر أحمّل المنتجات. افتح الموقع من GitHub Pages أو Live Server.';
  }
}
loadProducts();
