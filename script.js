// ==========================
// Product Data
// ==========================
let products = [
    {id:1, name:"Smartphone", price:299.99, category:"Electronics", img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
    {id:2, name:"Headphones", price:59.99, category:"Electronics", img:"https://m.media-amazon.com/images/I/610ub5kytVL.jpg"},
    {id:3, name:"Laptop", price:899.99, category:"Electronics", img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"},
    {id:4, name:"Watch", price:199.99, category:"Accessories", img:"https://in.danielwellington.com/cdn/shop/products/731ffc3293c27cb7ae988a77f0db561c635e3b38.png?v=1679929601&width=1500"},
    {id:5, name:"Camera", price:499.99, category:"Photography", img:"https://www.instax.in/cdn/shop/files/CopyofCopyof1.webp?v=1707396954"},
    {id:6, name:"SunGlasses", price:100.99, category:"Accessories", img:"https://m.media-amazon.com/images/I/31uQyGvSm3L.jpg"}
];

// ==========================
// Cart & Wishlist Initialization
// ==========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// ==========================
// Load Featured Products (Home Page)
// ==========================
function loadProducts(containerId){
    let container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = "";

    products.forEach(p => {
        let card = createProductCard(p);
        container.appendChild(card);
    });
}

// ==========================
// Create Product Card
// ==========================
function createProductCard(product){
    let card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <div class="card-buttons">
            <button onclick="addToCart(${product.id})">Add to Cart</button>
            <span class="wishlist ${wishlist.includes(product.id) ? 'active' : ''}" 
                  onclick="toggleWishlist(${product.id}, this)">
                  ${wishlist.includes(product.id) ? '❤️' : '🤍'}
            </span>
        </div>
    `;
    return card;
}

// ==========================
// Load Products by Category (Row Model)
// ==========================
function loadProductsByCategory(containerId){
    let container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = "";

    let categories = [...new Set(products.map(p => p.category))];

    categories.forEach(cat => {
        let categoryDiv = document.createElement('div');
        categoryDiv.classList.add('category-section');

        // Category Title
        let sectionTitle = document.createElement('h2');
        sectionTitle.textContent = cat;
        categoryDiv.appendChild(sectionTitle);

        // Row Container
        let row = document.createElement('div');
        row.classList.add('category-row');

        products.filter(p => p.category === cat).forEach(p => {
            let card = createProductCard(p);
            row.appendChild(card);
        });

        categoryDiv.appendChild(row);
        container.appendChild(categoryDiv);
    });
}

// ==========================
// Search Functionality
// ==========================
let searchInput = document.getElementById('search');
if(searchInput){
    searchInput.addEventListener('input', function(){
        let query = this.value.toLowerCase();
        let container = document.getElementById('all-products');
        if(!container) return;

        container.innerHTML = "";
        let filtered = products.filter(p => p.name.toLowerCase().includes(query));
        let categories = [...new Set(filtered.map(p => p.category))];

        categories.forEach(cat => {
            let categoryDiv = document.createElement('div');
            categoryDiv.classList.add('category-section');

            let sectionTitle = document.createElement('h2');
            sectionTitle.textContent = cat;
            categoryDiv.appendChild(sectionTitle);

            let row = document.createElement('div');
            row.classList.add('category-row');

            filtered.filter(p => p.category === cat).forEach(p => {
                let card = createProductCard(p);
                row.appendChild(card);
            });

            categoryDiv.appendChild(row);
            container.appendChild(categoryDiv);
        });
    });
}

// ==========================
// Cart Functions
// ==========================
function addToCart(id){
    let product = products.find(p => p.id === id);
    let existing = cart.find(c => c.id === id);

    if(existing){
        existing.qty += 1;
    } else {
        cart.push({...product, qty:1});
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

function loadCart(){
    let container = document.getElementById('cart-items');
    if(!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        let div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <span>${item.name} x ${item.qty}</span>
            <span>$${(item.price * item.qty).toFixed(2)}</span>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        container.appendChild(div);
    });

    let totalEl = document.getElementById('total');
    if(totalEl) totalEl.innerText = total.toFixed(2);
}

function removeFromCart(id){
    cart = cart.filter(c => c.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

// ==========================
// Wishlist Functions
// ==========================
function toggleWishlist(id, elem){
    let index = wishlist.indexOf(id);

    if(index === -1){
        wishlist.push(id);
        elem.classList.add('active');
        elem.innerHTML = '❤️';
    } else {
        wishlist.splice(index, 1);
        elem.classList.remove('active');
        elem.innerHTML = '🤍';
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

// ==========================
// Header Counters
// ==========================
function updateCartCount(){
    let cartCount = document.getElementById('cart-count');
    if(cartCount) cartCount.innerText = cart.length;
}

function updateWishlistCount(){
    let wishlistCount = document.getElementById('wishlist-count');
    if(wishlistCount) wishlistCount.innerText = wishlist.length;
}

// ==========================
// Checkout Button
// ==========================
let checkoutBtn = document.getElementById('checkout');
if(checkoutBtn){
    checkoutBtn.addEventListener('click', function(){
        if(cart.length === 0){
            alert("Cart is empty!");
        } else {
            alert("Thank you for your purchase!");
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
            updateCartCount();
        }
    });
}

// ==========================
// Initialize on Page Load
// ==========================
document.addEventListener('DOMContentLoaded', function(){
    loadProducts('featured-products');      // Home page featured
    loadProductsByCategory('all-products'); // Products page
    loadCart();                              // Cart page
    updateCartCount();                        // Header cart count
    updateWishlistCount();                    // Header wishlist count
});
