// cart.js (ES module)

const checkoutBtn = e.target.closest('#proceedCheckout');
if (checkoutBtn) {
document.getElementById('checkoutSection').style.display = 'block';
window.scrollTo({ top: document.getElementById('checkoutSection').offsetTop - 20, behavior: 'smooth' });
}
;


// qty change
cartContainer.querySelectorAll('.cart-qty').forEach(input => {
input.addEventListener('change', (ev) => {
const tr = ev.target.closest('tr');
const id = tr.dataset.id;
const newQty = Number(ev.target.value) || 1;
setQuantity(id, newQty);
renderCartPage();
});
});



// handle checkout form
function handleCheckout() {
const form = document.getElementById('checkoutForm');
if (!form) return;
form.addEventListener('submit', (e) => {
e.preventDefault();
const cart = getCart();
const items = Object.values(cart);
if (items.length === 0) { alert('Cart is empty'); return; }


const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
const tax = +(subtotal * 0.18).toFixed(2);
const shipping = 50;
const total = +(subtotal + tax + shipping).toFixed(2);


const data = new FormData(form);
const name = data.get('name');
const email = data.get('email');
const address = data.get('address');


// Build simple invoice
const invoiceDiv = document.getElementById('invoice');
invoiceDiv.style.display = 'block';
invoiceDiv.innerHTML = `<h2>Invoice (Dummy)</h2>
<p><strong>Name:</strong> ${name}</p>
<p><strong>Email:</strong> ${email}</p>
<p><strong>Address:</strong> ${address}</p>
<table class="cart-table"><thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr></thead><tbody>
${items.map(i => `<tr><td>${i.title}</td><td>${i.qty}</td><td>${formatRs(i.price)}</td><td>${formatRs(i.price * i.qty)}</td></tr>`).join('')}
</tbody></table>
<p>Subtotal: ${formatRs(subtotal)}</p>
<p>Tax (18%): ${formatRs(tax)}</p>
<p>Shipping: ${formatRs(shipping)}</p>
<h3>Total Paid: ${formatRs(total)}</h3>
<button id="finishOrder">Confirm (Dummy)</button>
`;


// clear cart when confirming
invoiceDiv.querySelector('#finishOrder').addEventListener('click', () => {
alert('Order placed (dummy). Thank you!');
saveCart({});
window.location.href = 'books.html';
});
});
}


// bootstrap
function init() {
renderProducts();
renderCartPage();
handleCheckout();
updateCartLink();
}


// expose helpers to window for debug if needed
window.addToCart = addToCart;
window.getCart = getCart;


init(); 
document.getElementById('subtotal').innerText = subtotal;
document.getElementById('tax').innerText = tax;
document.getElementById('shipping').innerText = shipping;
document.getElementById('grandTotal').innerText = grandTotal;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
