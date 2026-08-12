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
// 🧀 منتجات الجبن - ألبان البسيوني
// السعر الأساسي = سعر الكيلو
// ===============================

const cheeseProducts = [

    {
        id: "cheese-1",
        name: "جبنة رومي",
        price: 320,
        image: "images/cheese/roumy.png",
        category: "cheese"
    },

    {
        id: "cheese-2",
        name: "جبنة اسطنبولي",
        price: 220,
        image: "images/cheese/istanboly.png",
        category: "cheese"
    },

    {
        id: "cheese-3",
        name: "جبنة براميلي",
        price: 200,
        image: "images/cheese/baramily.png",
        category: "cheese"
    },

    {
        id: "cheese-4",
        name: "جبنة براميلي مزبدة",
        price: 200,
        image: "images/cheese/baramily-butter.png",
        category: "cheese"
    },

    {
        id: "cheese-5",
        name: "جبنة ملح خفيف البسيوني",
        price: 220,
        image: "images/cheese/basiony-low-salt.png",
        category: "cheese"
    },

    {
        id: "cheese-6",
        name: "جبنة قريش",
        price: 120,
        image: "images/cheese/quraish.png",
        category: "cheese"
    },

    {
        id: "cheese-7",
        name: "كيري سادة",
        price: 200,
        image: "images/cheese/kiri-plain.png",
        category: "cheese"
    },

    {
        id: "cheese-8",
        name: "كيري رومي",
        price: 220,
        image: "images/cheese/kiri-roumy.png",
        category: "cheese"
    },

    {
        id: "cheese-9",
        name: "كيري بسطرمة",
        price: 240,
        image: "images/cheese/kiri-pastrami.png",
        category: "cheese"
    },

    {
        id: "cheese-10",
        name: "جبنة قديمة",
        price: 200,
        image: "images/cheese/old-cheese.png",
        category: "cheese"
    },

    {
        id: "cheese-11",
        name: "جبنة خلطة (مش)",
        price: 160,
        image: "images/cheese/mix-mish.png",
        category: "cheese"
    },

    {
        id: "cheese-12",
        name: "جبنة شيدر",
        price: 320,
        image: "images/cheese/cheddar.png",
        category: "cheese"
    },

    {
        id: "cheese-13",
        name: "جبنة فلمنك",
        price: 400,
        image: "images/cheese/edam.png",
        category: "cheese"
    },

    {
        id: "cheese-14",
        name: "قشطة",
        price: 320,
        image: "images/cheese/cream.png",
        category: "cheese"
    }

];
// ===============================
// 🥣 منتجات الزبادي - ألبان البسيوني
// ===============================

const yogurtProducts = [

    {
        id: "yogurt-1",
        name: "زبادي بلدي صغير",
        price: 10,
        image: "images/yogurt/balady-small.png",
        category: "yogurt",
        unit: "عبوة صغيرة"
    },

    {
        id: "yogurt-2",
        name: "زبادي بلدي وسط",
        price: 13,
        image: "images/yogurt/balady-medium.png",
        category: "yogurt",
        unit: "عبوة وسط"
    },

    {
        id: "yogurt-3",
        name: "زبادي جهينه",
        price: 15,
        image: "images/yogurt/juhayna-165.png",
        category: "yogurt",
        unit: "165 جم"
    },

    {
        id: "yogurt-4",
        name: "زبادي المراعي",
        price: 15,
        image: "images/yogurt/almarai-165.png",
        category: "yogurt",
        unit: "165 جم"
    },

    {
        id: "yogurt-5",
        name: "زبادي دانون",
        price: 15,
        image: "images/yogurt/danone-165.png",
        category: "yogurt",
        unit: "165 جم"
    },

    {
        id: "yogurt-6",
        name: "زبادي جهينه",
        price: 12,
        image: "images/yogurt/juhayna-105.png",
        category: "yogurt",
        unit: "105 جم"
    },

    {
        id: "yogurt-7",
        name: "زبادي دانون",
        price: 12,
        image: "images/yogurt/danone-105.png",
        category: "yogurt",
        unit: "105 جم"
    },

    {
        id: "yogurt-8",
        name: "زبادي المراعي",
        price: 12,
        image: "images/yogurt/almarai-105.png",
        category: "yogurt",
        unit: "105 جم"
    },

    {
        id: "yogurt-9",
        name: "زبادي دانون",
        price: 10,
        image: "images/yogurt/danone-80.png",
        category: "yogurt",
        unit: "80 جم"
    },

    {
        id: "yogurt-10",
        name: "زبادي مكس",
        price: 6,
        image: "images/yogurt/mix.png",
        category: "yogurt",
        unit: "عبوة"
    },

    {
        id: "yogurt-11",
        name: "زبادي يوناني جريك",
        price: 60,
        image: "images/yogurt/greek.png",
        category: "yogurt",
        unit: "عبوة"
    }

];
// ===============================
// 🥚 منتجات البيض - ألبان البسيوني
// ===============================

const eggsProducts = [
    {
        id: "eggs-1",
        name: "بيض",
        image: "images/eggs/eggs.png",
        category: "eggs"
    }
];
// ===============================
// 🧈 منتجات الزبدة - ألبان البسيوني
// ===============================

const butterProducts = [

    {
        id: "butter-1",
        name: "زبدة جاموسي",
        price: 320,
        image: "images/butter/buffalo.png",
        category: "butter"
    },

    {
        id: "butter-2",
        name: "زبدة بقري",
        price: 300,
        image: "images/butter/cow.png",
        category: "butter"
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

// ===============================
// تغيير اختيار البيض والسعر
// ===============================

function selectEggType(button, productId, type) {

    const card = button.closest(".product-card");

    card.querySelectorAll(".weight-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    const priceElement = document.getElementById(
        `egg-price-${productId}`
    );

    if (type === "plate") {
        priceElement.textContent = "130 ج.م";
    } else {
        priceElement.textContent = "4.5 ج.م";
    }
}
// عرض الألبان عند فتح الصفحة
// ===============================
// تحديد القسم من رابط الصفحة
// ===============================

const urlParams = new URLSearchParams(window.location.search);
const currentCategory = urlParams.get("category");
// =========================================
// 🏷️ عنوان قسم المنتجات
// =========================================

const categoryInfo = {

    milk: {
        title: "منتجات الألبان",
        icon: "🥛",
        description: "لبن ومنتجات ألبان طازة"
    },

    cheese: {
        title: "منتجات الجبن",
        icon: "🧀",
        description: "تشكيلة متنوعة من الجبن"
    },

    yogurt: {
        title: "منتجات الزبادي",
        icon: "🥣",
        description: "زبادي طازة وطعمها مميز"
    },

    eggs: {
        title: "البيض",
        icon: "🥚",
        description: "بيض طازة يوميًا"
    },

    butter: {
        title: "منتجات الزبدة",
        icon: "🧈",
        description: "طعم وجودة على أصولها"
    },

    other: {
        title: "منتجات أخرى",
        icon: "🛒",
        description: "اختيارات أكتر ليك"
    }

};


const selectedCategory =
    categoryInfo[currentCategory] ||
    categoryInfo.milk;


// العنوان الكبير في الهيدر
const categoryHeader =
    document.getElementById("categoryHeader");

if (categoryHeader) {

    categoryHeader.textContent =
        `${selectedCategory.title} ${selectedCategory.icon}`;

}


// عنوان القسم
const categoryTitle =
    document.getElementById("categoryTitle");

if (categoryTitle) {

    categoryTitle.textContent =
        `${selectedCategory.icon} ${selectedCategory.title}`;

}


// الوصف
const categoryDescription =
    document.getElementById("categoryDescription");

if (categoryDescription) {

    categoryDescription.textContent =
        selectedCategory.description;

}


// عنوان التبويب في المتصفح
document.title =
    `${selectedCategory.title} | ألبان البسيوني`;

// ===============================
// عرض القسم المطلوب
// ===============================

if (currentCategory === "cheese") {

    displayCheeseProducts(cheeseProducts);

} else if (currentCategory === "yogurt") {

    displayYogurtProducts(yogurtProducts);

} else if (currentCategory === "eggs") {

    displayEggsProducts(eggsProducts);

} else if (currentCategory === "butter") {

    displayButterProducts(butterProducts);

} else {

    displayMilkProducts(milkProducts);

}
// ===============================
// 🧀 عرض منتجات الجبن
// ===============================

function displayCheeseProducts(products) {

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
                    سعر الكيلو: ${product.price} ج.م
                </p>

                <div class="weight-options">

                    <button
                        class="weight-btn active"
                        onclick="selectCheeseWeight(this, '${product.id}', 0.125)">
                        ⅛ كيلو
                    </button>

                    <button
                        class="weight-btn"
                        onclick="selectCheeseWeight(this, '${product.id}', 0.25)">
                        ¼ كيلو
                    </button>

                    <button
                        class="weight-btn"
                        onclick="selectCheeseWeight(this, '${product.id}', 0.5)">
                        ½ كيلو
                    </button>

                    <button
                        class="weight-btn"
                        onclick="selectCheeseWeight(this, '${product.id}', 1)">
                        كيلو
                    </button>

                </div>

                <div
                    class="cheese-price"
                    id="price-${product.id}">
                    ${(product.price * 0.125).toFixed(2)} ج.م
                </div>

                <button
                    class="add-cart-btn"
                    onclick="addCheeseToCart('${product.id}')">
                    🛒 أضف للسلة
                </button>

            </div>
        `;

        productsGrid.appendChild(card);
    });
}
function displayYogurtProducts(products) {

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
                    onclick="addYogurtToCart('${product.id}')">
                    🛒 أضف للسلة
                </button>

            </div>
        `;

        productsGrid.appendChild(card);
    });
}

// ===============================
// عرض منتجات البيض
// ===============================

function displayEggsProducts(products) {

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
                    اختار الكمية
                </p>

                <div class="weight-options">

                    <button
                        class="weight-btn active"
                        onclick="selectEggType(this, '${product.id}', 'single')">
                        بيضة واحدة
                    </button>

                    <button
                        class="weight-btn"
                        onclick="selectEggType(this, '${product.id}', 'plate')">
                        طبق 30 بيضة
                    </button>

                </div>

                <div
                    class="cheese-price"
                    id="egg-price-${product.id}">
                    4.5 ج.م
                </div>

                <button
                    class="add-cart-btn"
                    onclick="addEggToCart('${product.id}')">
                    🛒 أضف للسلة
                </button>

            </div>
        `;

        productsGrid.appendChild(card);
    });
}
// ===============================
// 🧈 عرض منتجات الزبدة
// ===============================

function displayButterProducts(products) {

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
                    سعر الكيلو: ${product.price} ج.م
                </p>

                <div class="weight-options">

                    <button
                        class="weight-btn active"
                        onclick="selectButterWeight(this, '${product.id}', 0.125)">
                        ⅛ كيلو
                    </button>

                    <button
                        class="weight-btn"
                        onclick="selectButterWeight(this, '${product.id}', 0.25)">
                        ¼ كيلو
                    </button>

                    <button
                        class="weight-btn"
                        onclick="selectButterWeight(this, '${product.id}', 0.5)">
                        ½ كيلو
                    </button>

                    <button
                        class="weight-btn"
                        onclick="selectButterWeight(this, '${product.id}', 1)">
                        كيلو
                    </button>

                </div>

                <div
                    class="cheese-price"
                    id="butter-price-${product.id}">
                    ${(product.price * 0.125).toFixed(2)} ج.م
                </div>

                <button
                    class="add-cart-btn"
                    onclick="addButterToCart('${product.id}')">
                    🛒 أضف للسلة
                </button>

            </div>
        `;

        productsGrid.appendChild(card);
    });
}
// ===============================
// تغيير وزن الزبدة والسعر
// ===============================

function selectButterWeight(button, productId, weight) {

    const product = butterProducts.find(
        product => product.id === productId
    );

    if (!product) return;

    const card = button.closest(".product-card");

    card.querySelectorAll(".weight-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    const finalPrice = product.price * weight;

    const priceElement = document.getElementById(
        `butter-price-${productId}`
    );

    priceElement.textContent =
        `${finalPrice.toFixed(2)} ج.م`;
}
// ===============================
// تغيير وزن الجبنة والسعر
// ===============================

function selectCheeseWeight(button, productId, weight) {

    const product = cheeseProducts.find(
        product => product.id === productId
    );

    if (!product) return;

    const card = button.closest(".product-card");

    const buttons = card.querySelectorAll(".weight-btn");

    buttons.forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    const finalPrice = product.price * weight;

    const priceElement = document.getElementById(
        `price-${productId}`
    );

    priceElement.textContent =
        `${finalPrice.toFixed(2)} ج.م`;

}


// ===============================
// إضافة الجبنة للسلة
// ===============================

// ===============================
// 🧀 إضافة الجبن للسلة
// ===============================

function addCheeseToCart(productId) {

    const product = cheeseProducts.find(
        product => product.id === productId
    );

    if (!product) return;

    const card = document.querySelector(
        `.product-card:has(#price-${productId})`
    );

    if (!card) return;

    const activeButton = card.querySelector(
        ".weight-btn.active"
    );

    if (!activeButton) return;

    const buttonText = activeButton.textContent.trim();

    const weights = {

        "⅛ كيلو": {
            value: 0.125,
            name: "⅛ كيلو"
        },

        "¼ كيلو": {
            value: 0.25,
            name: "¼ كيلو"
        },

        "½ كيلو": {
            value: 0.5,
            name: "½ كيلو"
        },

        "كيلو": {
            value: 1,
            name: "كيلو"
        }

    };

    const selected = weights[buttonText];

    if (!selected) return;

    const finalPrice =
        product.price * selected.value;


    // لو نفس الجبنة ونفس الوزن موجودين
    const existing = cart.find(
        item =>
            item.id === product.id &&
            item.weightName === selected.name
    );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: finalPrice,

            image: product.image,

            quantity: 1,

            weightName: selected.name

        });

    }


    saveCart();

    updateCartCount();


    alert(
        `تم إضافة ${product.name}\n` +
        `الوزن: ${selected.name}\n` +
        `السعر: ${finalPrice.toFixed(2)} ج.م 🛒`
    );

}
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
// ===============================
// 🛒 نظام السلة
// ===============================

let cart = JSON.parse(localStorage.getItem("albanCart")) || [];


// ===============================
// حفظ السلة
// ===============================

function saveCart() {

    localStorage.setItem(
        "albanCart",
        JSON.stringify(cart)
    );

}


// ===============================
// إضافة منتج عادي للسلة
// ===============================

function addToCart(productId) {

    const allProducts = [
        ...milkProducts,
        ...yogurtProducts
    ];

    const product = allProducts.find(
        product => product.id === productId
    );

    if (!product) return;

    const existing = cart.find(
        item =>
            item.id === product.id &&
            !item.weight
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: 1

        });

    }

    saveCart();

    updateCartCount();

    alert("تم إضافة المنتج للسلة 🛒");
}


// ===============================
// تحديث رقم السلة
// ===============================

function updateCartCount() {

    const countElement =
        document.getElementById("cart-count");

    if (!countElement) return;

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    countElement.textContent = totalQuantity;
}


// ===============================
// عرض السلة
// ===============================

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    const emptyCart =
        document.getElementById("emptyCart");

    const cartSummary =
        document.getElementById("cartSummary");

    if (!cartItems) return;


    if (cart.length === 0) {

        cartItems.innerHTML = "";

        emptyCart.style.display = "block";

        cartSummary.style.display = "none";

        return;
    }


    emptyCart.style.display = "none";

    cartSummary.style.display = "block";


    cartItems.innerHTML = "";


    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;


        const cartCard =
            document.createElement("div");

        cartCard.className = "cart-item";


        cartCard.innerHTML = `

            <div class="cart-product-image">

                <img
                    src="${item.image}"
                    alt="${item.name}">

            </div>


            <div class="cart-product-info">

                <h3>
                    ${item.name}
                </h3>

                ${
                    item.weightName
                    ? `<p>الوزن: ${item.weightName}</p>`
                    : ""
                }

                <strong>
                    ${item.price} ج.م
                </strong>

            </div>


            <div class="quantity-controls">

                <button
                    onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    onclick="changeQuantity(${index}, -1)">
                    -
                </button>

            </div>


            <div class="cart-item-total">

                ${itemTotal.toFixed(2)} ج.م

            </div>


            <button
                class="delete-cart-btn"
                onclick="removeFromCart(${index})">

                🗑️

            </button>

        `;


        cartItems.appendChild(cartCard);

    });


    updateCartSummary();
}


// ===============================
// تغيير الكمية
// ===============================

function changeQuantity(index, change) {

    cart[index].quantity += change;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart();

    displayCart();

    updateCartCount();
}


// ===============================
// حذف منتج
// ===============================

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

    updateCartCount();
}


// ===============================
// حساب الإجمالي
// ===============================

function updateCartSummary() {

    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    const totalPrice =
        cart.reduce(
            (total, item) =>
                total +
                (item.price * item.quantity),
            0
        );


    const itemsElement =
        document.getElementById("cartTotalItems");

    const priceElement =
        document.getElementById("cartTotalPrice");


    if (itemsElement) {

        itemsElement.textContent =
            totalItems;

    }


    if (priceElement) {

        priceElement.textContent =
            `${totalPrice.toFixed(2)} ج.م`;

    }

}


// ===============================
// الذهاب للدفع
// ===============================

function goToCheckout() {

    if (cart.length === 0) {

        alert("السلة فاضية 🛒");

        return;
    }

    window.location.href =
        "checkout.html";
}


// ===============================
// تشغيل السلة عند فتح cart.html
// ===============================

if (
    document.body.classList.contains("cart-page")
) {

    displayCart();

}


// تحديث الرقم عند فتح أي صفحة
updateCartCount();
// ===============================
// 🥚 إضافة البيض للسلة
// ===============================

function addEggToCart(productId) {

    const product = eggsProducts.find(
        product => product.id === productId
    );

    if (!product) return;

    const card = document.querySelector(
        `.product-card:has(#egg-price-${productId})`
    );

    if (!card) return;

    const activeButton = card.querySelector(
        ".weight-btn.active"
    );

    if (!activeButton) return;

    const buttonText = activeButton.textContent.trim();

    let price;
    let optionName;

    if (buttonText === "طبق 30 بيضة") {

        price = 130;
        optionName = "طبق 30 بيضة";

    } else {

        price = 4.5;
        optionName = "بيضة واحدة";

    }

    const existing = cart.find(
        item =>
            item.id === product.id &&
            item.optionName === optionName
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: price,

            image: product.image,

            quantity: 1,

            optionName: optionName

        });

    }

    saveCart();

    updateCartCount();

    alert(
        `تم إضافة ${product.name}\n` +
        `${optionName}\n` +
        `${price} ج.م 🛒`
    );
}
// ===============================
// 🧈 إضافة الزبدة للسلة
// ===============================

function addButterToCart(productId) {

    const product = butterProducts.find(
        product => product.id === productId
    );

    if (!product) return;

    const card = document.querySelector(
        `.product-card:has(#butter-price-${productId})`
    );

    if (!card) return;

    const activeButton = card.querySelector(
        ".weight-btn.active"
    );

    if (!activeButton) return;

    const buttonText = activeButton.textContent.trim();

    const weights = {
        "⅛ كيلو": {
            value: 0.125,
            name: "⅛ كيلو"
        },

        "¼ كيلو": {
            value: 0.25,
            name: "¼ كيلو"
        },

        "½ كيلو": {
            value: 0.5,
            name: "½ كيلو"
        },

        "كيلو": {
            value: 1,
            name: "كيلو"
        }
    };

    const selected =
        weights[buttonText];

    if (!selected) return;

    const finalPrice =
        product.price * selected.value;

    const existing = cart.find(
        item =>
            item.id === product.id &&
            item.weightName === selected.name
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: finalPrice,

            image: product.image,

            quantity: 1,

            weightName: selected.name

        });

    }

    saveCart();

    updateCartCount();

    alert(
        `تم إضافة ${product.name}\n` +
        `الوزن: ${selected.name}\n` +
        `السعر: ${finalPrice.toFixed(2)} ج.م 🛒`
    );
}
// ===============================
// 🥣 إضافة الزبادي للسلة
// ===============================

function addYogurtToCart(productId) {

    const product = yogurtProducts.find(
        product => product.id === productId
    );

    if (!product) return;

    const existing = cart.find(
        item => item.id === product.id
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: 1

        });

    }

    saveCart();

    updateCartCount();

    alert(
        `تم إضافة ${product.name}\n` +
        `${product.price} ج.م 🛒`
    );
}
// =========================================
// 🛒 تحميل السلة في صفحة إتمام الطلب
// =========================================

function displayCheckoutItems() {

    const checkoutItems =
        document.getElementById("checkoutItems");

    const itemCount =
        document.getElementById("checkoutItemCount");

    const totalElement =
        document.getElementById("checkoutTotal");

    if (!checkoutItems || !itemCount || !totalElement) {
        return;
    }

    // قراءة السلة المحفوظة
    const checkoutCart =
        JSON.parse(localStorage.getItem("albanCart")) || [];

    // السلة فاضية
    if (checkoutCart.length === 0) {

        checkoutItems.innerHTML = `
            <div style="
                text-align:center;
                padding:30px 10px;
                color:#78909c;
            ">
                🛒 لا توجد منتجات في السلة
            </div>
        `;

        itemCount.textContent = "0";
        totalElement.textContent = "0 ج.م";

        return;
    }

    checkoutItems.innerHTML = "";

    let totalItems = 0;
    let totalPrice = 0;


    checkoutCart.forEach(item => {

        const quantity =
            Number(item.quantity) || 1;

        const price =
            Number(item.price) || 0;

        const itemTotal =
            price * quantity;

        totalItems += quantity;
        totalPrice += itemTotal;


        const div =
            document.createElement("div");

        div.className = "checkout-item";


        div.innerHTML = `

            <div class="checkout-item-image">

                <img
                    src="${item.image}"
                    alt="${item.name}">

            </div>


            <div class="checkout-item-info">

                <h3>
                    ${item.name}
                </h3>

                ${
                    item.weightName
                    ? `<p>الوزن: ${item.weightName}</p>`
                    : ""
                }

                ${
                    item.optionName
                    ? `<p>${item.optionName}</p>`
                    : ""
                }

                <p>
                    الكمية: ${quantity}
                </p>

            </div>


            <div class="checkout-item-price">

                ${itemTotal.toFixed(2)} ج.م

            </div>

        `;


        checkoutItems.appendChild(div);

    });


    itemCount.textContent =
        totalItems;

    totalElement.textContent =
        `${totalPrice.toFixed(2)} ج.م`;
}


// =========================================
// تشغيل ملخص الطلب
// =========================================

if (
    document.body.classList.contains("checkout-page")
) {

    displayCheckoutItems();

}
// =========================================
// 📲 تأكيد الطلب وإرساله على واتساب
// =========================================

function submitOrder() {

    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const address =
        document.getElementById("customerAddress").value.trim();

    const notes =
        document.getElementById("orderNotes").value.trim();


    // التحقق من البيانات
    if (!name) {
        alert("من فضلك اكتب اسمك");
        return;
    }

    if (!phone) {
        alert("من فضلك اكتب رقم الهاتف");
        return;
    }

    if (!address) {
        alert("من فضلك اكتب العنوان بالتفصيل");
        return;
    }


    // قراءة السلة
    const checkoutCart =
        JSON.parse(localStorage.getItem("albanCart")) || [];


    if (checkoutCart.length === 0) {

        alert("السلة فاضية 🛒");

        return;
    }


    // =========================================
    // بناء رسالة الطلب
    // =========================================

    let message =
        "🧾 *طلب جديد - ألبان البسيوني*%0A%0A";


    message +=
        "👤 *الاسم:* " +
        encodeURIComponent(name) +
        "%0A";


    message +=
        "📱 *رقم الهاتف:* " +
        encodeURIComponent(phone) +
        "%0A";


    message +=
        "📍 *العنوان:* " +
        encodeURIComponent(address) +
        "%0A";


    if (notes) {

        message +=
            "📝 *ملاحظات:* " +
            encodeURIComponent(notes) +
            "%0A";

    }


    message +=
        "%0A🛒 *تفاصيل الطلب:*%0A%0A";


    let totalPrice = 0;


    checkoutCart.forEach((item, index) => {

        const quantity =
            Number(item.quantity) || 1;

        const price =
            Number(item.price) || 0;

        const itemTotal =
            price * quantity;

        totalPrice += itemTotal;


        message +=
            `${index + 1}. ` +
            encodeURIComponent(item.name) +
            "%0A";


        if (item.weightName) {

            message +=
                "⚖️ الوزن: " +
                encodeURIComponent(item.weightName) +
                "%0A";

        }


        if (item.optionName) {

            message +=
                "📦 الاختيار: " +
                encodeURIComponent(item.optionName) +
                "%0A";

        }


        message +=
            "🔢 الكمية: " +
            quantity +
            "%0A";


        message +=
            "💰 السعر: " +
            itemTotal.toFixed(2) +
            " ج.م%0A%0A";

    });


    message +=
        "━━━━━━━━━━━━%0A";


    message +=
        "💵 *الإجمالي: " +
        totalPrice.toFixed(2) +
        " ج.م*%0A";


    message +=
        "🚚 *طريقة الدفع: الدفع عند الاستلام*";


    // =========================================
    // رقم واتساب المتجر
    // =========================================

    const whatsappNumber =
        "201040952410";


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${message}`;


    // فتح واتساب
    window.open(
        whatsappURL,
        "_blank"
    );

}