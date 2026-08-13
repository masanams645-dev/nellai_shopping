const products = [
    {
        name: "Smartphone",
        price: 15999,
        category: "Electronics",
        image: "https://www.designinfo.in/wp-content/uploads/2023/01/Apple-iPhone-14-Pro-Mobile-Phone-493177786-i-1-1200Wx1200H.jpeg"
    },
    {
        name: "Wireless Headphones",
        price: 1999,
        category: "Electronics",
        image: "https://sony.scene7.com/is/image/sonyglobalsolutions/WH-CH520_Product_intro_Pink_01_M?$productIntroPlatemobile$&fmt=png-alpha"
    },
    {
        name: "Casual T-Shirt",
        price: 699,
        category: "Fashion",
        image: "https://ttbrands.assets.vilvad2c.com/hq2Tam171123/uploads/TfKUdyZV7ujZSiONn4wxp2v4Z24Z6i8O1atcb5IM.webp"
    },
    {
        name: "Classic Jeans",
        price: 1299,
        category: "Fashion",
        image: "https://www.aristobrat.in/cdn/shop/files/AristobratJeans_DarkBlue_2025_1.jpg?v=1758983079&width=2048"
    },
    {
        name: "Running Shoes",
        price: 2499,
        category: "Shoes",
        image: "https://assets.ajio.com/medias/sys_master/root/20241104/2x9m/6728c02bf9b8ef490bffed3b/-1117Wx1400H-469685696-white-MODEL.jpg"
    },
    {
        name: "Sports Shoes",
        price: 2999,
        category: "Shoes",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5iPOhvq14SdYLnbzzDTE1bzeIJvt99v8j6xLkT2CbFQ&s=10"
    }
];

let cart = [];

const productList = document.getElementById("productsList");

function displayProducts(list) {

    productList.innerHTML = list.map((product, index) => `
        <div class="card">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <p class="price">₹${product.price}</p>
            <button onclick="addToCart(${products.indexOf(product)})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(index) {

    cart.push(products[index]);

    document.getElementById("count").textContent = cart.length;

    alert("Product added to cart!");
}

function showCart() {

    document.getElementById("cart").style.display = "block";

    let items = document.getElementById("cartItems");
    let total = 0;

    items.innerHTML = cart.map((product, index) => {

        total += product.price;

        return `
            <div class="cart-item">
                <p>${product.name}</p>
                <b>₹${product.price}</b>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

    }).join("");

    document.getElementById("total").textContent = total;
}

function removeItem(index) {

    cart.splice(index, 1);

    document.getElementById("count").textContent = cart.length;

    showCart();
}

function hideCart() {
    document.getElementById("cart").style.display = "none";
}

function filterProducts(category) {

    if (category === "All") {
        displayProducts(products);
    } else {
        displayProducts(
            products.filter(product => product.category === category)
        );
    }
}

function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! 🎉");

    cart = [];

    document.getElementById("count").textContent = 0;

    hideCart();
}

displayProducts(products);