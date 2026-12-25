const products = [
    {
        id: "watch1", name: "ساعت مردانه کلاسیک",
        price: 2000000, image: "images/watch1.jpg",
        description: "طراحی شیک و مناسب استفاده روزمره",
        movement: "کوارتز", water: "۳ ATM", size: "۴۰ میلی‌متر"
    },
    {
        id: "watch2", name: "ساعت زنانه ظریف",
        price: 2550000, image: "images/watch2.jpg",
        description: "طراحی زیبا و مناسب استایل روزانه",
        movement: "کوارتز", water: "۳ ATM", size: "۳۲ میلی‌متر"
    },
    {
        id: "watch3", name: "ساعت کلاسیک لوکس",
        price: 3000000, image: "images/watch3.jpg",
        description: "ترکیبی از ظرافت و طراحی ماندگار",
        movement: "کوارتز", water: "۵ ATM", size: "۴۰ میلی‌متر"
    },
    {
        id: "watch4", name: "ساعت اسپرت",
        price: 1800000, image: "images/watch4.jpg",
        description: "انتخابی مناسب برای فعالیت‌های روزانه",
        movement: "کوارتز", water: "۵ ATM", size: "۴۲ میلی‌متر"
    },
    {
        id: "watch5", name: "Seiko 5 Sports",
        price: 8500000, image: "images/w1.jpg",
        description: "ساعت اسپرت اتوماتیک با طراحی مدرن",
        movement: "اتوماتیک", water: "۱۰ ATM", size: "۴۰ میلی‌متر"
    },
    {
        id: "watch6", name: "Tissot PRX",
        price: 12000000, image: "images/w2.jpg",
        description: "ساعت کلاسیک با طراحی مدرن و زیبا",
        movement: "کوارتز", water: "۱۰ ATM", size: "۴۰ میلی‌متر"
    },
    {
        id: "watch7", name: "Citizen Eco-Drive",
        price: 9000000, image: "images/w3.png",
        description: "ساعت روزمره با طراحی ساده و شیک",
        movement: "خورشیدی", water: "۵ ATM", size: "۴۲ میلی‌متر"
    },
    {
        id: "watch8", name: "Fossil Grant",
        price: 7500000, image: "images/w4.jpg",
        description: "ساعت کلاسیک با بند چرمی",
        movement: "کوارتز", water: "۵ ATM", size: "۴۴ میلی‌متر"
    }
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
    document.querySelector(".detail-description").textContent =
        product.description;
    document.querySelector(".detail-price").textContent =
        product.price.toLocaleString("fa-IR") + " تومان";

    const specs = document.querySelector(".product-specifications");
    specs.innerHTML = `
        <h2>مشخصات فنی</h2>
        <p>نوع موتور: ${product.movement}</p>
        <p>مقاومت در برابر آب: ${product.water}</p>
        <p>اندازه صفحه: ${product.size}</p>
    `;

    const sizeSelect = document.getElementById("watch-size");
    sizeSelect.innerHTML = "";
    sizeSelect.add(new Option(product.size, product.size));

    const similar = document.querySelector(".similar-products");
    const others = products.filter(function(item) {
        return item.id !== product.id;
    }).slice(0, 3);

    similar.innerHTML = `
        <h2>ساعت‌های مشابه</h2>
        <div class="similar-grid">
            ${others.map(function(item) {
                return `
                    <a class="similar-card"
                       href="product.html?id=${item.id}">
                        <img src="${item.image}" alt="${item.name}">
                        <h3>${item.name}</h3>
                        <p>${item.price.toLocaleString("fa-IR")} تومان</p>
                    </a>
                `;
            }).join("")}
        </div>
    `;

    const detailButton =
        document.querySelector(".product-detail .add-to-cart");

    detailButton.dataset.productId = product.id;

    detailButton.addEventListener("click", function() {
        const qty = Number(document.getElementById("quantity").value);

        if (!Number.isInteger(qty) || qty < 1) {
            alert("تعداد معتبر وارد کنید.");
            return;
        }

        const color = document.getElementById("watch-color").value;
        const strap = document.getElementById("watch-strap").value;
        const size = sizeSelect.value;
        const cart = getCart();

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
} else {
    document.querySelector(".product-detail").style.display = "none";
    document.querySelector(".product-specifications").style.display = "none";
    document.querySelector(".similar-products").style.display = "none";
    document.getElementById("product-not-found").hidden = false;
}