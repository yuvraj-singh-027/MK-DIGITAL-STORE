const products = [
    // --- Grains, Flours & Staples (Branded) ---
    { id: 1, name: "Aashirvaad Superior MP Atta (5kg)", category: "Grains & Flours", price: 215.00, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80", description: "Made from the finest grains, 0% Maida, 100% Sampoorna Atta." },
    { id: 2, name: "Daawat Rozana Basmati Rice (5kg)", category: "Grains & Flours", price: 450.00, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80", description: "Long-grain aromatic rice perfect for daily meals." },
    { id: 3, name: "Fortune Sunlite Sunflower Oil (1L)", category: "Pantry", price: 165.00, image: "https://images.unsplash.com/photo-1474447976065-67d23accb173?w=600&q=80", description: "Light and healthy cooking oil enriched with Vitamins A & D." },
    { id: 4, name: "Tata Salt Vacuum Evaporated (1kg)", category: "Pantry", price: 28.00, image: "https://images.unsplash.com/photo-1626197031107-c096372799c1?w=600&q=80", description: "Desh ka Namak, iodine-enriched for healthy growth." },
    { id: 5, name: "Madhur Pure & Hygienic Sugar (1kg)", category: "Sweeteners", price: 48.00, image: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=600&q=80", description: "Sulfur-free refined sugar in moisture-proof packaging." },

    // --- Beverages (Branded) ---
    { id: 6, name: "Nescafe Classic Instant Coffee (100g)", category: "Beverages", price: 320.00, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80", description: "100% pure coffee with a rich and refreshing aroma." },
    { id: 7, name: "Red Label Natural Care Tea (500g)", category: "Beverages", price: 290.00, image: "https://images.unsplash.com/photo-1544787210-2211d44b5042?w=600&q=80", description: "Enhanced with 5 Ayurvedic ingredients: Ginger, Tulsi, Mulethi, Cardamom, and Ashwagandha." },
    { id: 8, name: "Bru Gold Instant Coffee (50g)", category: "Beverages", price: 185.00, image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=600&q=80", description: "Fine blend of Robusta and Arabica beans." },
    { id: 9, name: "Cadbury Bournvita Health Drink (500g)", category: "Beverages", price: 245.00, image: "https://images.unsplash.com/photo-1553452118-621e1f860f43?w=600&q=80", description: "Nutrition for physical and mental growth." },

    // --- Snacks & Biscuits (Branded) ---
    { id: 10, name: "Britannia Good Day Cookies (200g)", category: "Snacks", price: 40.00, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80", description: "Rich butter cookies with a delightful crunch." },
    { id: 11, name: "Lay's Classic Salted Chips (50g)", category: "Snacks", price: 20.00, image: "https://images.unsplash.com/photo-1566478431375-704330650b77?w=600&q=80", description: "Crispy potato chips made from selected farm-grown potatoes." },
    { id: 12, name: "Parle-G Gold Biscuits (250g)", category: "Snacks", price: 35.00, image: "https://images.unsplash.com/photo-1590080875515-8a03b3347523?w=600&q=80", description: "The world's largest selling biscuit, now in a premium gold variant." },
    { id: 13, name: "Maggi 2-Minute Masala Noodles (420g)", category: "Snacks", price: 92.00, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&q=80", description: "India's favorite masala noodles with 10 spices." },

    // --- Dairy & Breakfast (Branded) ---
    { id: 14, name: "Amul Pasteurised Butter (500g)", category: "Dairy", price: 275.00, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&q=80", description: "Utterly Butterly Delicious since 1955." },
    { id: 15, name: "Kellogg's Corn Flakes Original (475g)", category: "Dairy", price: 195.00, image: "https://images.unsplash.com/photo-1584473457406-623027ef29fe?w=600&q=80", description: "The original and best breakfast cereal for a golden start." },
    { id: 16, name: "Kissan Fresh Tomato Ketchup (950g)", category: "Pantry", price: 145.00, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80", description: "Made with 100% real juicy tomatoes." },

    // --- Personal Care (Branded) ---
    { id: 17, name: "Dove Cream Beauty Bathing Bar (125g)", category: "Self Care", price: 68.00, image: "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80", description: "Contains 1/4 moisturizing cream for soft, smooth skin." },
    { id: 18, name: "Colgate MaxFresh Toothpaste (150g)", category: "Self Care", price: 115.00, image: "https://images.unsplash.com/photo-1559591937-e3b2af58b2f4?w=600&q=80", description: "Infused with cooling crystals for intense freshness." },
    { id: 19, name: "Head & Shoulders Anti-Dandruff (180ml)", category: "Self Care", price: 195.00, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&q=80", description: "Clinically proven protection for hair and scalp." },

    // --- Household (Branded) ---
    { id: 20, name: "Surf Excel Easy Wash (1kg)", category: "Household", price: 145.00, image: "https://images.unsplash.com/photo-1584622781564-1d9876a13d00?w=600&q=80", description: "Tough on stains, easy on hands." },
    { id: 21, name: "Vim Dishwash Liquid Gel (750ml)", category: "Household", price: 185.00, image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80", description: "Concentrated gel with the power of 100 lemons." },
    { id: 22, name: "Lizol Floor Cleaner Citrus (1L)", category: "Household", price: 215.00, image: "https://images.unsplash.com/photo-1585421514738-ee184bb3c303?w=600&q=80", description: "Kills 99.9% of germs, keeps home fresh and clean." }
];

// Dynamically generate more items based on branded products
const extendedProducts = [...products];

function generateSimulatedProducts(count) {
    const startIndex = extendedProducts.length + 1;
    for (let i = 0; i < count; i++) {
        const baseProduct = products[i % products.length];
        extendedProducts.push({
            ...baseProduct,
            id: startIndex + i,
            name: `${baseProduct.name} - Pack of ${Math.floor(Math.random() * 3) + 1}`,
            price: baseProduct.price * (Math.floor(Math.random() * 2) + 1) - 5
        });
    }
}

generateSimulatedProducts(480); // Scale up to ~500 items

let cart = JSON.parse(localStorage.getItem('provisioner_cart')) || [];
let currentProducts = [...extendedProducts];
let itemsPerPage = 12;
let currentPage = 1;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('product-grid')) {
        renderProducts(currentProducts.slice(0, itemsPerPage));
        setupLoadMore();
    }
    
    if (document.getElementById('cart-page-items')) {
        renderCartPage();
    }
    
    setupSearch();
    updateCartUI();
});

function renderProducts(productsToRender, append = false) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (productsToRender.length === 0 && !append) {
        grid.innerHTML = `
            <div class="col-span-full py-20 text-center">
                <p class="text-slate-300 font-serif italic text-xl">No branded items found matching your selection</p>
            </div>
        `;
        return;
    }

    const html = productsToRender.map(product => `
        <div class="product-card group cursor-pointer flex flex-col bg-white">
            <div class="aspect-[3/4] overflow-hidden bg-slate-50 relative">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover grayscale-[5%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105">
                <div class="absolute top-4 left-4">
                    <span class="text-[8px] font-bold tracking-[0.2em] uppercase bg-white/95 px-2 py-1 border border-slate-100">
                        ${product.category}
                    </span>
                </div>
                <button onclick="addToCart(${product.id})" class="absolute bottom-0 left-0 right-0 bg-primary text-white py-4 text-[9px] font-bold tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    Add to Bag
                </button>
            </div>
            <div class="py-6 flex-1 flex flex-col items-center text-center px-4">
                <h3 class="font-serif text-sm mb-1 italic line-clamp-2 min-h-[2.5rem]">${product.name}</h3>
                <p class="text-slate-400 text-[8px] uppercase tracking-widest mb-3 font-medium">${product.category}</p>
                <span class="mt-auto font-serif text-primary italic text-base">₹${product.price.toFixed(2)}</span>
            </div>
        </div>
    `).join('');

    if (append) {
        grid.insertAdjacentHTML('beforeend', html);
    } else {
        grid.innerHTML = html;
    }
}

function setupLoadMore() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    document.getElementById('load-more-btn')?.remove();

    if (currentProducts.length > currentPage * itemsPerPage) {
        const btn = document.createElement('button');
        btn.id = 'load-more-btn';
        btn.className = 'col-span-full mt-16 mx-auto bg-transparent border border-slate-200 text-primary px-12 py-4 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-primary hover:text-white transition-all duration-500';
        btn.innerText = 'Explore More Branded Provisions';
        btn.onclick = () => {
            currentPage++;
            const nextItems = currentProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
            renderProducts(nextItems, true);
            if (currentProducts.length <= currentPage * itemsPerPage) {
                btn.remove();
            }
        };
        grid.after(btn);
    }
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        
        if (term.length < 2) {
            searchResults.classList.remove('visible');
            return;
        }

        const filtered = extendedProducts.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.category.toLowerCase().includes(term)
        ).slice(0, 6); // Limit to 6 suggestions for clarity

        if (filtered.length > 0) {
            searchResults.innerHTML = filtered.map(p => `
                <div onclick="selectSearchResult(${p.id})" class="flex items-center gap-4 p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0 transition-colors">
                    <div class="w-12 h-16 bg-slate-100 shrink-0">
                        <img src="${p.image}" class="w-full h-full object-cover" alt="${p.name}">
                    </div>
                    <div class="flex-1 min-w-0">
                        <h4 class="font-serif italic text-primary text-sm truncate">${p.name}</h4>
                        <p class="text-[9px] text-slate-400 uppercase tracking-widest">${p.category}</p>
                    </div>
                    <span class="font-serif text-primary italic text-sm shrink-0">₹${p.price.toFixed(2)}</span>
                </div>
            `).join('');
            
            // Add "See all results" option
            searchResults.innerHTML += `
                <div onclick="performFullSearch('${term}')" class="p-4 bg-slate-50 text-center hover:bg-slate-100 transition-colors cursor-pointer">
                    <span class="text-[9px] font-bold tracking-[0.3em] uppercase text-primary">See All Matching Provisions</span>
                </div>
            `;

            searchResults.classList.add('visible');
        } else {
            searchResults.innerHTML = `
                <div class="p-8 text-center">
                    <p class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">No provisions found</p>
                </div>
            `;
            searchResults.classList.add('visible');
        }
    });

    // Close results when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove('visible');
        }
    });
}

window.selectSearchResult = (productId) => {
    const product = extendedProducts.find(p => p.id === productId);
    if (product) {
        // Perform a "Search" for just this one item to show it in the main grid
        currentProducts = [product];
        currentPage = 1;
        renderProducts(currentProducts);
        setupLoadMore();
        
        const title = document.getElementById('main-title');
        const label = document.getElementById('category-label');
        if (title) title.innerText = product.name;
        if (label) label.innerText = "Selected Item";
        
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('search-results').classList.remove('visible');
        document.getElementById('search-input').value = product.name;
    }
};

window.performFullSearch = (term) => {
    currentPage = 1;
    currentProducts = extendedProducts.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.category.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
    );
    
    renderProducts(currentProducts.slice(0, itemsPerPage));
    setupLoadMore();
    
    const title = document.getElementById('main-title');
    const label = document.getElementById('category-label');
    if (title) title.innerText = `Search: "${term}"`;
    if (label) label.innerText = `${currentProducts.length} Items Found`;
    
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('search-results').classList.remove('visible');
};

window.filterByCategory = (category) => {
    const title = document.getElementById('main-title');
    const label = document.getElementById('category-label');
    currentPage = 1;
    
    if (category === 'All') {
        currentProducts = [...extendedProducts];
        if (title) title.innerText = "Daily Essentials";
        if (label) label.innerText = "Branded Collection";
    } else {
        currentProducts = extendedProducts.filter(p => p.category === category);
        if (title) title.innerText = `${category}`;
        if (label) label.innerText = `${currentProducts.length} Branded Provisions`;
    }
    
    renderProducts(currentProducts.slice(0, itemsPerPage));
    setupLoadMore();
    
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
};

function renderCartPage() {
    const cartContainer = document.getElementById('cart-page-items');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="py-20 text-center space-y-8 bg-white border border-slate-50 rounded-sm">
                <p class="text-slate-300 font-serif italic text-xl">Your selection is currently empty</p>
                <a href="index.html" class="inline-block bg-primary text-white px-12 py-4 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-gold transition-all duration-500">
                    Return to Shop
                </a>
            </div>
        `;
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="flex flex-col md:flex-row gap-10 pb-10 border-b border-slate-50 last:border-0 group">
                <div class="w-full md:w-48 aspect-[3/4] overflow-hidden bg-slate-50">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 flex flex-col">
                    <div class="flex justify-between items-start mb-2">
                        <div>
                            <h4 class="font-serif italic text-primary text-2xl mb-1">${item.name}</h4>
                            <p class="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">${item.category}</p>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="text-slate-300 hover:text-gold transition-colors">
                            <i class="fa-solid fa-xmark text-xl"></i>
                        </button>
                    </div>
                    <p class="text-sm text-slate-400 font-light mb-8 max-w-md">${item.description}</p>
                    <div class="mt-auto flex justify-between items-end">
                        <div class="flex items-center gap-8 border border-slate-100 px-6 py-3">
                            <button onclick="updateQuantity(${item.id}, -1)" class="text-slate-400 hover:text-primary text-sm">-</button>
                            <span class="text-xs font-bold text-primary">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" class="text-slate-400 hover:text-primary text-sm">+</button>
                        </div>
                        <div class="text-right">
                            <span class="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Item Total</span>
                            <span class="font-serif text-primary italic text-2xl">₹${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    updateSummary();
}

window.addToCart = (productId) => {
    const product = extendedProducts.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    
    if (document.getElementById('cart-page-items')) {
        renderCartPage();
    }
    
    showToast(`${product.name} added to your selection`);
};

window.removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    
    if (document.getElementById('cart-page-items')) {
        renderCartPage();
    }
};

window.updateQuantity = (productId, delta) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        saveCart();
        updateCartUI();
        
        if (document.getElementById('cart-page-items')) {
            renderCartPage();
        }
    }
};

function saveCart() {
    localStorage.setItem('provisioner_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    if (!cartCount) return;

    if (cart.length === 0) {
        cartCount.classList.add('hidden');
    } else {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.innerText = totalItems;
        cartCount.classList.remove('hidden');
    }
}

function updateSummary() {
    const subtotalEl = document.getElementById('summary-subtotal');
    const totalEl = document.getElementById('summary-total');
    
    if (!subtotalEl || !totalEl) return;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    subtotalEl.innerText = `₹${total.toFixed(2)}`;
    totalEl.innerText = `₹${total.toFixed(2)}`;
}

function showToast(message) {
    const existingToasts = document.querySelectorAll('.toast-msg');
    existingToasts.forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = 'toast-msg fixed bottom-10 left-1/2 -translate-x-1/2 bg-primary text-white px-10 py-4 shadow-2xl z-[100] transform transition-all duration-1000 translate-y-20 border border-gold/20 flex items-center gap-4';
    toast.innerHTML = `<span class="text-[10px] font-bold tracking-[0.3em] uppercase">${message}</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.remove('translate-y-20'), 100);
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        setTimeout(() => toast.remove(), 1000);
    }, 3000);
}
