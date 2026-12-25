function updateCartCount() {
    const cart = getCart();
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += Number(cart[i].qty);
    }

    const count = document.getElementById("cart-count");
    if (count) count.textContent = total;
}

const cart = getCart();

cart.forEach(function (item) {
    item.qty = Number(item.qty ?? item.quantity ?? 1);
    delete item.quantity;
});

saveCart(cart);

document.querySelectorAll(".product-card .add-to-cart")
    .forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".product-card");
            const cart = getCart();
            const id = card.dataset.id;
            const existing = cart.find(item => item.id === id);

            if (existing) {
                existing.qty++;
            } else {
                cart.push({
                    id: id,
                    name: card.dataset.name,
                    price: Number(card.dataset.price),
                    image: card.querySelector("img").getAttribute("src"),
                    qty: 1
                });
            }

            saveCart(cart);
            updateCartCount();
        });
    });

updateCartCount();