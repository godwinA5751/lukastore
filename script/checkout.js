import { getProduct, products } from "./products.js";
import { cart, addToCart, calculateCartQuantity } from "./cart.js";

console.log(cart)
console.log(getProduct())
console.table(products)
function renderOrderSummary() {
  let cartSummaryHtml = '';

  cart.forEach((cartItem) =>{

    const productId = cartItem.productId;

    const matchingProduct = getProduct(productId);

    cartSummaryHtml += `
      
      <div class="cart-item-container 
        js-cart-item-container
        js-cart-item-container-${matchingProduct.id}">
        
        <div class="cart-item-details-grid">
          <div class="product-image">
            <img src="${matchingProduct.image}">
          </div>

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>
            <div class="product-price">
              ${matchingProduct.price}
            </div>
            <div class="product-quantity
              js-product-quantity-${matchingProduct.id}">
              <span>
                Quantity: <span class="update-quantity-link link-primary js-delete-link 
              js-delete-link-${matchingProduct.id}"
              data-product-id="${matchingProduct.id}">
                -
              </span> <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span> 
              <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">
                +
              </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  return cartSummaryHtml;
}

document.querySelector('.js-order-summary').innerHTML = renderOrderSummary();


function renderCheckoutHeader(){
  let cartQuantity = 0;
  
  cart.forEach((cartItem) =>{
    cartQuantity += cartItem.quantity;
  });

  const checkoutHeaderHtml = `
  <div class="header-content">
    <div class="checkout-header-left-section">
      <a href="index.html">
        <img class="lucas-logo" src="icons/logo-removebg-preview.png">
      </a>
    </div>

    <div class="checkout-header-middle-section">
    Checkout (<a class="js-return-to-home-link" href="product.html">${cartQuantity}</a>)
    </div>

    <div class="checkout-header-right-section">
      <img src="images/icons/checkout-lock-icon.png">
    </div>
  </div>
  `;

  return checkoutHeaderHtml;

}
document.querySelector('.js-checkout-header').innerHTML = renderCheckoutHeader();

function updateCartQuantity(){
    
  const cartQuantity = calculateCartQuantity();

  document.querySelector('.js-return-to-home-link').innerHTML = `${cartQuantity} items`;

}
updateCartQuantity();

document.querySelectorAll('.js-update-link').forEach((button) =>{
  button.addEventListener('click', () =>{
    const productId = (button.dataset.productId);
    addToCart(productId);
    updateCartQuantity();

  })
});