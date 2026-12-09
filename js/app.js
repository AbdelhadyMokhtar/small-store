// المرحلة ٠: بنحمّل المنتجات من ملف JSON ونعرضها. السلة هتتبني في الأسبوع ١.
const grid = document.getElementById('products');

async function loadProducts() {
  try {
    const res = await fetch('data/products.json');
    const products = await res.json();
    grid.innerHTML = products.map(p => `
      <article class="card">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p class="price">${p.price} ج.م</p>
        <button disabled title="الأسبوع ١">أضف للسلة</button>
      </article>`).join('');
  } catch (e) {
    grid.textContent = 'مش قادر أحمّل المنتجات. افتح الموقع من GitHub Pages أو Live Server.';
  }
}
loadProducts();
