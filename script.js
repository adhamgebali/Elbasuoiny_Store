// ===============================
// 🥛 منتجات الألبان - ألبان البسيوني
// ===============================

const milkProducts = [
    {
        id: "milk-1",
        name: "لبن بلدي 1 كيلو",
        price: 42,
        image: "images/milk/balady-1kg.png",
        category: "milk",
        unit: "1 كيلو"
    },

    {
        id: "milk-2",
        name: "لبن بلدي 500 مل",
        price: 21,
        image: "images/milk/balady-500ml.png",
        category: "milk",
        unit: "500 مل"
    },

    {
        id: "milk-3",
        name: "حليب جهينه كامل الدسم",
        price: 52,
        image: "images/milk/juhayna-full.png",
        category: "milk",
        unit: "1 لتر"
    },

    {
        id: "milk-4",
        name: "حليب جهينه خالي الدسم",
        price: 52,
        image: "images/milk/juhayna-low-fat.png",
        category: "milk",
        unit: "1 لتر"
    },

    {
        id: "milk-5",
        name: "حليب لمار",
        price: 50,
        image: "images/milk/lamar.png",
        category: "milk",
        unit: "1 لتر"
    },

    {
        id: "milk-6",
        name: "حليب عبور لاند",
        price: 52,
        image: "images/milk/obour-land.png",
        category: "milk",
        unit: "1 لتر"
    },

    {
        id: "milk-7",
        name: "لبن بخيره 1 كيلو",
        price: 43,
        image: "images/milk/bakheira-1kg.png",
        category: "milk",
        unit: "1 كيلو"
    },

    {
        id: "milk-8",
        name: "لبن بخيره 500 مل",
        price: 25,
        image: "images/milk/bakheira-500ml.png",
        category: "milk",
        unit: "500 مل"
    },

    {
        id: "milk-9",
        name: "لبن رايب 1 لتر",
        price: 55,
        image: "images/milk/rayeb-1liter.png",
        category: "milk",
        unit: "1 لتر"
    },

    {
        id: "milk-10",
        name: "حليب المراعي كامل الدسم",
        price: 45,
        image: "images/milk/almarai-full.png",
        category: "milk",
        unit: "1 لتر"
    },

    {
        id: "milk-11",
        name: "حليب المراعي خالي الدسم",
        price: 45,
        image: "images/milk/almarai-low-fat.png",
        category: "milk",
        unit: "1 لتر"
    }
];

// ===============================
// عرض منتجات الألبان
// ===============================

const productsGrid = document.getElementById("productsGrid");

function displayMilkProducts(products) {

    if (!productsGrid) return;

    productsGrid.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-unit">
                    ${product.unit}
                </p>

                <div class="product-price">
                    ${product.price} ج.م
                </div>

                <button
                    class="add-cart-btn"
                    onclick="addToCart('${product.id}')">
                    🛒 أضف للسلة
                </button>

            </div>
        `;

        productsGrid.appendChild(card);
    });
}


// عرض الألبان عند فتح الصفحة
displayMilkProducts(milkProducts);
// ===============================
// البحث في منتجات الألبان
// ===============================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = this.value.trim().toLowerCase();

        const filteredProducts = milkProducts.filter(product =>
            product.name.toLowerCase().includes(searchText)
        );

        displayMilkProducts(filteredProducts);
    });

}