const products = [
    { id: "watch1", name: "ساعت مردانه کلاسیک", price: 2000000,
      image: "images/watch1.jpg", description: "طراحی شیک و مناسب استفاده روزمره" },
    { id: "watch2", name: "ساعت زنانه ظریف", price: 2550000,
      image: "images/watch2.jpg", description: "طراحی زیبا و مناسب استایل روزانه" },
    { id: "watch3", name: "ساعت کلاسیک لوکس", price: 3000000,
      image: "images/watch3.jpg", description: "ترکیبی از ظرافت و طراحی ماندگار" },
    { id: "watch4", name: "ساعت اسپرت", price: 1800000,
      image: "images/watch4.jpg", description: "انتخابی مناسب برای فعالیت‌های روزانه" },
    { id: "watch5", name: "Seiko 5 Sports", price: 8500000,
      image: "images/w1.jpg", description: "ساعت اسپرت اتوماتیک با طراحی مدرن" },
    { id: "watch6", name: "Tissot PRX", price: 12000000,
      image: "images/w2.jpg", description: "ساعت کلاسیک با طراحی مدرن و زیبا" },
    { id: "watch7", name: "Citizen Eco-Drive", price: 9000000,
      image: "images/w3.png", description: "ساعت روزمره با طراحی ساده و شیک" },
    { id: "watch8", name: "Fossil Grant", price: 7500000,
      image: "images/w4.jpg", description: "ساعت کلاسیک با بند چرمی" }
];

const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "watch5";

const product = products.find(function(item) {
    return item.id === id;
});

if (product) {
    const image = document.querySelector(".product-image img");
    image.src = product.image;
    image.alt = product.name;

    document.querySelector(".product-info h1").textContent = product.name;
    document.querySelector(".detail-description").textContent = product.description;
    document.querySelector(".detail-price").textContent =
        product.price.toLocaleString("fa-IR") + " تومان";

    document.querySelector(".add-to-cart").dataset.productId = product.id;

    if (product.id !== "watch5") {
        document.querySelector(".product-specifications").style.display = "none";
        document.querySelector(".similar-products").style.display = "none";
        document.querySelector(".product-options").style.display = "none";
    }
} else {
    document.querySelector(".product-detail").style.display = "none";
    document.querySelector(".product-specifications").style.display = "none";
    document.querySelector(".similar-products").style.display = "none";
    document.getElementById("product-not-found").hidden = false;
}

const detailButton = document.querySelector(".product-detail .add-to-cart");

if (detailButton && product) {
    detailButton.addEventListener("click", function() {
        const cart = getCart();
        const quantityInput = document.getElementById("quantity");

        const qty = quantityInput ? Number(quantityInput.value) : 1;

        if (!Number.isInteger(qty) || qty < 1) {
            alert("تعداد معتبر وارد کنید.");
            return;
        }

        let color = "";
        let strap = "";
        let size = "";

        if (product.id === "watch5") {
            color = document.getElementById("watch-color").value;
            strap = document.getElementById("watch-strap").value;
            size = document.getElementById("watch-size").value;
        }

        const existing = cart.find(function(item) {
            return item.id === product.id &&
                (item.color || "") === color &&
                (item.strap || "") === strap &&
                (item.size || "") === size;
        });

        if (existing) {
            existing.qty = Number(existing.qty) + qty;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                qty: qty,
                color: color,
                strap: strap,
                size: size
            });
        }

        saveCart(cart);
        updateCartCount();
        alert("محصول به سبد خرید اضافه شد.");
    });
}