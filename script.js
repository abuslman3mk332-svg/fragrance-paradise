let cart = [];
let total = 0;

function updateCart() {
    const cartCount = document.querySelector('.cart span');
    cartCount.textContent = `Cart: ${cart.length} items`;

    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total p');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `<p>${item.name} - $${item.price}</p>`).join('');
    }

    cartTotal.textContent = `Total: $${total}`;
}

document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.product button');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const product = button.parentElement;
            const name = product.querySelector('h3').textContent;
            const price = parseInt(product.querySelector('p').textContent.replace('$', ''));

            cart.push({ name, price });
            total += price;
            updateCart();
        });
    });
});