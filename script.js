// Product Data
const products = [
    {
        id: 1,
        name: "Drumstick Leaves Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054838.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Rich in nutrients and flavor, made from fresh drumstick leaves."
    },
    {
        id: 2,
        name: "Carrot Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/445sk536n/1000054840.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Sweet and nutritious carrot powder for curries and soups."
    },
    {
        id: 3,
        name: "Beetroot Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054834.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Vibrant beetroot powder packed with antioxidants and earthy flavor."
    },
    {
        id: 4,
        name: "Bitter Gourd Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054842.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Health-beneficial bitter gourd powder with a unique taste."
    },
    {
        id: 5,
        name: "Fenugreek Leaves Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054844.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Aromatic fenugreek leaves powder perfect for traditional dishes."
    },
    {
        id: 6,
        name: "Coconut Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054830.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Rich coconut powder for creamy curries and traditional recipes."
    },
    {
        id: 7,
        name: "Sesame Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054846.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Nutty sesame powder loaded with calcium and healthy fats."
    },
    {
        id: 8,
        name: "Toor Dal Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054832.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Protein-rich toor dal powder for authentic sambar and curries."
    },
    {
        id: 9,
        name: "Black Spice Powder",
        image: "https://uploads.onecompiler.io/445pjzzpc/446gf4r96/1000054836.jpg",
        originalPrice: 500,
        sellingPrice: 249,
        weight: "500 gram",
        description: "Special blend of black spices for rich, deep flavors."
    }
];

// Cart state
let cart = [];
let totalAmount = 0;
let currentOrderId = null;

// DOM Elements
const productsContainer = document.getElementById('productsContainer');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const totalAmountElement = document.querySelector('.total-amount');
const checkoutBtn = document.getElementById('checkoutBtn');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutModal = document.getElementById('closeCheckoutModal');
const customerForm = document.getElementById('customerForm');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const itemCountElement = document.getElementById('itemCount');
const subtotalAmountElement = document.getElementById('subtotalAmount');
const totalWithShippingElement = document.getElementById('totalWithShipping');
const orderIdDisplay = document.getElementById('orderIdDisplay');
const successMessage = document.getElementById('successMessage');

// Payment method elements
const paymentOptions = document.querySelectorAll('.payment-option input[type="radio"]');

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
    
    // Event Listeners
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });
    
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    checkoutBtn.addEventListener('click', showCheckoutForm);
    closeModalBtn.addEventListener('click', closeSuccessModal);
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Checkout modal events
    closeCheckoutModal.addEventListener('click', closeCheckoutForm);
    
    // Payment method selection
    paymentOptions.forEach(option => {
        option.addEventListener('change', updatePaymentSummary);
    });
    
    // Form submission
    customerForm.addEventListener('submit', processOrder);
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // Initialize payment summary
    updatePaymentSummary();
});

// Render products to the page
function renderProducts() {
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const discount = Math.round(((product.originalPrice - product.sellingPrice) / product.originalPrice) * 100);
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-badge">${discount}% OFF</div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-pricing">
                    <div>
                        <div class="original-price">₹${product.originalPrice}</div>
                        <div class="selling-price">₹${product.sellingPrice}</div>
                    </div>
                    <div class="discount">Save ₹${product.originalPrice - product.sellingPrice}</div>
                </div>
                <div class="product-weight">${product.weight}</div>
                <button class="btn-add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
    
    // Add event listeners to all "Add to Cart" buttons
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.btn-add-to-cart').getAttribute('data-id'));
            addToCart(productId);
            
            // Add animation feedback
            const btn = e.target.closest('.btn-add-to-cart');
            btn.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
            btn.style.backgroundColor = '#32a852';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
                btn.style.backgroundColor = '';
            }, 1500);
        });
    });
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
    }
    
    updateCart();
}

function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-msg">Your cart is empty</p>';
        totalAmountElement.textContent = '₹0';
        totalAmount = 0;
        return;
    }
    
    // Calculate total amount
    totalAmount = cart.reduce((sum, item) => sum + (item.sellingPrice * item.quantity), 0);
    totalAmountElement.textContent = `₹${totalAmount}`;
    
    // Render cart items
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.sellingPrice} × ${item.quantity}</div>
                <div class="cart-item-actions">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to cart item buttons
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.quantity-btn').getAttribute('data-id'));
            const item = cart.find(item => item.id === productId);
            if (item) {
                updateQuantity(productId, item.quantity - 1);
            }
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.quantity-btn').getAttribute('data-id'));
            const item = cart.find(item => item.id === productId);
            if (item) {
                updateQuantity(productId, item.quantity + 1);
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.remove-item').getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function toggleMobileMenu() {
    navLinks.classList.toggle('active');
}

// Checkout Form Functions
function showCheckoutForm() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products first!');
        return;
    }
    
    // Update order summary in checkout form
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    itemCountElement.textContent = totalItems;
    subtotalAmountElement.textContent = totalAmount;
    
    // Update total with shipping
    updatePaymentSummary();
    
    // Show checkout modal
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeCart(); // Close cart if open
}

function closeCheckoutForm() {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updatePaymentSummary() {
    const shippingCost = 50;
    const codCharge = document.querySelector('input[name="paymentMethod"][value="cod"]').checked ? 30 : 0;
    const finalTotal = totalAmount + shippingCost + codCharge;
    
    totalWithShippingElement.textContent = finalTotal;
    
    // Update place order button text
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    if (paymentMethod === 'cod') {
        placeOrderBtn.innerHTML = `<i class="fas fa-money-bill-wave"></i> Place Order (COD - ₹${finalTotal})`;
    } else {
        placeOrderBtn.innerHTML = `<i class="fas fa-lock"></i> Proceed to Payment (₹${finalTotal})`;
    }
}

function processOrder(e) {
    e.preventDefault();
    
    // Get customer details from form
    const customerDetails = {
        name: document.getElementById('customerName').value,
        email: document.getElementById('customerEmail').value,
        phone: document.getElementById('customerPhone').value,
        address: document.getElementById('customerAddress').value,
        city: document.getElementById('customerCity').value,
        state: document.getElementById('customerState').value,
        pincode: document.getElementById('customerPincode').value,
        landmark: document.getElementById('customerLandmark').value,
        orderDate: new Date().toISOString(),
        orderId: 'ORD-' + Date.now().toString().slice(-6),
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.sellingPrice,
            total: item.sellingPrice * item.quantity
        })),
        subtotal: totalAmount,
        shipping: 50,
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
        status: 'pending'
    };
    
    // Add COD charge if applicable
    if (customerDetails.paymentMethod === 'cod') {
        customerDetails.codCharge = 30;
        customerDetails.total = totalAmount + 50 + 30;
    } else {
        customerDetails.codCharge = 0;
        customerDetails.total = totalAmount + 50;
    }
    
    currentOrderId = customerDetails.orderId;
    
    // Save order to localStorage (for admin panel to access)
    saveOrderToStorage(customerDetails);
    
    // Process payment based on selected method
    if (customerDetails.paymentMethod === 'razorpay') {
        processRazorpayPayment(customerDetails);
    } else {
        // Cash on Delivery - just show success
        showOrderSuccess(customerDetails);
    }
}

function saveOrderToStorage(orderDetails) {
    // Get existing orders or initialize empty array
    let orders = JSON.parse(localStorage.getItem('krithikaOrders') || '[]');
    
    // Add new order
    orders.push(orderDetails);
    
    // Save back to localStorage
    localStorage.setItem('krithikaOrders', JSON.stringify(orders));
    
    // Also save customer separately for admin panel
    let customers = JSON.parse(localStorage.getItem('krithikaCustomers') || '[]');
    
    // Check if customer already exists
    const existingCustomerIndex = customers.findIndex(c => 
        c.email === orderDetails.email || c.phone === orderDetails.phone
    );
    
    if (existingCustomerIndex === -1) {
        // New customer
        customers.push({
            id: 'CUST-' + Date.now().toString().slice(-6),
            name: orderDetails.name,
            email: orderDetails.email,
            phone: orderDetails.phone,
            address: orderDetails.address,
            city: orderDetails.city,
            pincode: orderDetails.pincode,
            state: orderDetails.state,
            firstOrderDate: orderDetails.orderDate,
            totalOrders: 1,
            totalSpent: orderDetails.total
        });
    } else {
        // Existing customer - update their info
        customers[existingCustomerIndex].totalOrders += 1;
        customers[existingCustomerIndex].totalSpent += orderDetails.total;
        customers[existingCustomerIndex].lastOrderDate = orderDetails.orderDate;
    }
    
    localStorage.setItem('krithikaCustomers', JSON.stringify(customers));
}

function processRazorpayPayment(orderDetails) {
    // Create Razorpay payment options
    var options = {
        "key": "rzp_test_RpXhGgdMGuLUmc", // Test key - replace with your live key in production
        "amount": orderDetails.total * 100, // Convert to paise
        "currency": "INR",
        "name": "Krithika's Home Food",
        "description": "Spice Powder Order",
        "order_id": "", // Leave empty, Razorpay will generate
        "handler": function (response) {
            // Payment successful
            console.log("Payment Successful! Payment ID: " + response.razorpay_payment_id);
            
            // Update order with payment details
            updateOrderWithPayment(response.razorpay_payment_id, response.razorpay_order_id, response.razorpay_signature);
            
            // Show success modal
            showOrderSuccess(orderDetails, response.razorpay_payment_id);
        },
        "prefill": {
            "name": orderDetails.name,
            "email": orderDetails.email,
            "contact": orderDetails.phone
        },
        "notes": {
            "address": orderDetails.address,
            "order_id": orderDetails.orderId
        },
        "theme": {
            "color": "#8B4513"
        }
    };
    
    var rzp1 = new Razorpay(options);
    
    // Handle payment failure
    rzp1.on('payment.failed', function (response) {
        alert("Payment Failed. Please try again. Error: " + response.error.description);
        
        // Update order status to failed
        updateOrderStatus('failed', response.error);
    });
    
    // Open Razorpay checkout
    rzp1.open();
}

function updateOrderWithPayment(paymentId, orderId, signature) {
    let orders = JSON.parse(localStorage.getItem('krithikaOrders') || '[]');
    let orderIndex = orders.findIndex(o => o.orderId === currentOrderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].paymentId = paymentId;
        orders[orderIndex].razorpayOrderId = orderId;
        orders[orderIndex].razorpaySignature = signature;
        orders[orderIndex].paymentStatus = 'paid';
        orders[orderIndex].status = 'confirmed';
        
        localStorage.setItem('krithikaOrders', JSON.stringify(orders));
    }
}

function updateOrderStatus(status, error = null) {
    let orders = JSON.parse(localStorage.getItem('krithikaOrders') || '[]');
    let orderIndex = orders.findIndex(o => o.orderId === currentOrderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = status;
        if (error) {
            orders[orderIndex].paymentError = error;
        }
        
        localStorage.setItem('krithikaOrders', JSON.stringify(orders));
    }
}

function showOrderSuccess(orderDetails, paymentId = null) {
    // Close checkout modal
    closeCheckoutForm();
    
    // Clear cart
    cart = [];
    updateCart();
    
    // Update success modal content
    orderIdDisplay.textContent = orderDetails.orderId;
    
    if (orderDetails.paymentMethod === 'cod') {
        successMessage.innerHTML = `
            Thank you for your order! Your order has been placed successfully.<br>
            <strong>Payment Method:</strong> Cash on Delivery<br>
            <strong>Amount to pay on delivery:</strong> ₹${orderDetails.total}
        `;
    } else {
        successMessage.innerHTML = `
            Thank you for your order! Your payment has been processed successfully.<br>
            <strong>Payment ID:</strong> ${paymentId || 'Not available'}
        `;
    }
    
    // Show success modal
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});