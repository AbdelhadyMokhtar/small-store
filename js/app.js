دلوقتي دوس مطوّل على الكود اللي جاي واختار Copy:

```
// المرحلة ١: بنحمّل المنتجات من JSON، وبنحفظ السلة في المتصفح.
const grid = document.getElementById('products');
const cartCount = document.getElementById('cart-count');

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

function renderCart() {
  cartCount.textContent = getCart().length;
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
```