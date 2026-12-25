function updateCartCount() {
    const cart = getCart();
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += Number(cart[i].qty);
    }

    const count = document.getElementById("cart-count");

    if (count) {
        count.textContent = total;
    }
}

function formatPrice(price) {
    return Number(price).toLocaleString("fa-IR") + " تومان";
}

// Add products from product cards
document.querySelectorAll(".product-card .add-to-cart")
    .forEach(function(button) {
        button.addEventListener("click", function() {
            const card = button.closest(".product-card");
            const cart = getCart();
            const id = card.dataset.id;

            const existing = cart.find(function(item) {
                return item.id === id &&
                    !item.color && !item.strap && !item.size;
            });

            if (existing) {
                existing.qty = Number(existing.qty) + 1;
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

// Display cart products
function renderCart() {
    const items = document.getElementById("cart-items");

    if (!items) return;

    const cart = getCart();
    const container = document.getElementById("cart-container");
    const empty = document.getElementById("cart-empty");

    items.innerHTML = "";

    if (cart.length === 0) {
        container.hidden = true;
        empty.hidden = false;
        updateCartCount();
        return;
    }

    container.hidden = false;
    empty.hidden = true;

    let total = 0;

    cart.forEach(function(item, index) {
        const subtotal = Number(item.price) * Number(item.qty);
        total += subtotal;

        let options = "";

        if (item.color) {
            options += `<p>رنگ ساعت: ${item.color}</p>`;
        }

        if (item.strap) {
            options += `<p>نوع بند: ${item.strap}</p>`;
        }

        if (item.size) {
            options += `<p>اندازه صفحه: ${item.size}</p>`;
        }

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div class="cart-product">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-product-info">
                    <h3>${item.name}</h3>
                    ${options}
                    <p>قیمت واحد: ${formatPrice(item.price)}</p>
                </div>
            </div>

            <div class="cart-quantity">
                <button type="button" class="decrease">−</button>
                <span>${Number(item.qty).toLocaleString("fa-IR")}</span>
                <button type="button" class="increase">+</button>
            </div>

            <div class="cart-item-total">
                <span>${formatPrice(subtotal)}</span>
            </div>

            <button type="button" class="remove-item">حذف</button>
        `;

        div.querySelector(".decrease").addEventListener("click", function() {
            if (Number(cart[index].qty) > 1) {
                cart[index].qty--;
            } else {
                cart.splice(index, 1);
            }

            saveCart(cart);
            renderCart();
        });

        div.querySelector(".increase").addEventListener("click", function() {
            cart[index].qty = Number(cart[index].qty) + 1;
            saveCart(cart);
            renderCart();
        });

        div.querySelector(".remove-item").addEventListener("click", function() {
            cart.splice(index, 1);
            saveCart(cart);
            renderCart();
        });

        items.appendChild(div);
    });

    document.getElementById("cart-total").textContent = formatPrice(total);
    document.getElementById("final-total").textContent = formatPrice(total);

    updateCartCount();
}


const checkoutBtn = document.getElementById("checkout-btn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {
        document.getElementById("payment-form").scrollIntoView({
            behavior: "smooth"
        });
    });
}

updateCartCount();
renderCart();

const paymentForm = document.querySelector("form#payment-form");

if (paymentForm) {
    paymentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const cart = getCart();

        if (cart.length === 0) {
            alert("سبد خرید شما خالی است.");
            return;
        }

        let total = 0;

        const items = cart.map(function(item) {
            total += Number(item.price) * Number(item.qty);

            return {
                name: item.name,
                qty: Number(item.qty)
            };
        });

        const now = new Date();
        const order = {
            id: now.getTime(),
            date: now.toLocaleDateString("fa-IR"),
            items: items,
            total: total
        };

        const orders = getOrders();
        orders.push(order);
        saveOrders(orders);
        saveCart([]);

        window.location.href = "success.html";
    });
}