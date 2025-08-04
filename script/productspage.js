import { products } from "./products.js";
import { cart, addToCart, calculateCartQuantity } from "./cart.js";

// const HTML = document.querySelector('.js-products');
function renderProducts(){
  let productHtml = '';

  products.forEach((product) =>{
    productHtml += `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image"
          src="${product.image}">
      </div>

      <button class="product-add-button add-btn" data-product-id="${product.id}">
        <i class="uil uil-plus"></i>
      </button>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-price">
        Price: &#x20A6 ${(product.price).toLocaleString()}
      </div>

      <div  class="product-size">
        <span>Size: </span>
        <select class="choose-sizes">
          <option></option>
          <option class="options" value="40">40</option>
          <option class="options" value="41">41</option>
          <option class="options" value="42">42</option>
          <option class="options" value="43">43</option>
          <option class="options" value="44">44</option>
          <option class="options" value="45">45</option>
        </select>
      </div>

    </div>
    `;
  });
  return productHtml;

}

document.querySelector('.js-products').innerHTML = renderProducts();


  function updateCartQuantity(){
    
    const cartQuantity = calculateCartQuantity();

    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;

  }
  updateCartQuantity();

  document.querySelectorAll('.add-btn')
  .forEach((button) =>{
    button.addEventListener('click', () =>{
      const productId = (button.dataset.productId);
      addToCart(productId);
      updateCartQuantity();
      button.classList.add('btn-color');
      setTimeout(() =>{
        button.classList.remove('btn-color');
      }, 1000);
    });
  });