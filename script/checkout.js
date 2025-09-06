import { getProduct, products } from "./products.js";
import { cart, addToCart, calculateCartQuantity, removeFromCart } from "./cart.js";

// Renders the checkout header with cart quantity
function renderCheckoutHeader() {
    const cartQuantity = calculateCartQuantity();
    
    const checkoutHeaderHtml = `
    <div class="header-content">
      <div class="checkout-header-left-section">
        <a href="index.html">
          <img class="lucas-logo" src="icons/logo-removebg-preview.png">
        </a>
      </div>
      <div class="checkout-header-middle-section">
      Checkout (<a class="js-return-to-home-link" href="product.html">${cartQuantity} items</a>)
      </div>
      <div class="checkout-header-right-section">
        <img src="images/checkout-lock-icon.png">
      </div>
    </div>
    `;
    
    document.querySelector('.js-checkout-header').innerHTML = checkoutHeaderHtml;
}

// Updates the cart quantity in the header
function updateCartQuantity() {
    const cartQuantity = calculateCartQuantity();
    document.querySelector('.js-return-to-home-link').textContent = `${cartQuantity} items`;
}

// Update individual product quantity display
function updateProductQuantity(productId, quantity) {
    const quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);
    if (quantityLabel) {
        quantityLabel.textContent = quantity;
    }
}

// Event delegation for quantity buttons
function setupCartEventListeners() {
    // Remove existing event listeners to prevent duplicates
    document.querySelector('.js-order-summary').replaceWith(document.querySelector('.js-order-summary').cloneNode(true));
    
    // Use event delegation for quantity buttons
    document.querySelector('.js-order-summary').addEventListener('click', (event) => {
        // Handle increase quantity
        if (event.target.classList.contains('js-update-link')) {
            const productId = event.target.dataset.productId;
            addToCart(productId);
            updateCartQuantity();
            
            // Update the specific product quantity
            const cartItem = cart.find(item => item.productId === productId);
            if (cartItem) {
                updateProductQuantity(productId, cartItem.quantity);
            }
        }
        
        // Handle decrease quantity
        if (event.target.classList.contains('js-delete-link')) {
            const productId = event.target.dataset.productId;
            removeFromCart(productId);
            updateCartQuantity();
            
            // Update or remove the product display
            const cartItem = cart.find(item => item.productId === productId);
            if (cartItem) {
                updateProductQuantity(productId, cartItem.quantity);
            } else {
                // If product removed, re-render the whole summary
                renderOrderSummary();
            }
        }
    });
}

// Renders the order summary section
function renderOrderSummary() {
    let cartSummaryHtml = '';

    // Loop through each item in the cart
    cart.forEach((cartItem) => {
        // Get the product ID from the cart item
        const productId = cartItem.productId;

        // Find the matching product details with error handling
        const matchingProduct = getProduct(productId);
        
        // Skip if product not found (to prevent errors)
        if (!matchingProduct) {
            console.error(`Product with ID ${productId} not found`);
            return;
        }

        // Build the HTML for each cart item
        cartSummaryHtml += `
        <div class="cart-item-container js-cart-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="cart-item-details-grid">
                <div class="product-image">
                    <img src="${matchingProduct.image}" alt="${matchingProduct.name}">
                </div>
                <div class="cart-item-details">
                    <div class="product-name">
                        ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                        &#x20A6;${Number(matchingProduct.price).toLocaleString()}
                    </div>
                    <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                        <span>
                            Quantity: <button class="update-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">-
                            </button> <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span> 
                            <button class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">+
                            </button>
                        </span>
                    </div>
                </div>
            </div>
        </div>
        `;
    });
    
    // Handle empty cart case
    if (cart.length === 0) {
        cartSummaryHtml = '<div class="empty-cart-message">Your cart is empty</div>';
    }
    
    // Insert the generated HTML into the order summary section
    document.querySelector('.js-order-summary').innerHTML = cartSummaryHtml;
    
    // Update the checkout header
    renderCheckoutHeader();
    
    // Set up event listeners
    setupCartEventListeners();
}

// Initial render of the order summary
renderOrderSummary();