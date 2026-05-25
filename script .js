

const products = [

{
  id:1,
  name:"Nike Shoes",
  price:2999,
  image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
  id:2,
  name:"Smart Watch",
  price:4599,
  image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
},

{
  id:3,
  name:"Headphones",
  price:3499,
  image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},

{
  id:4,
  name:"Gaming Mouse",
  price:1999,
  image:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"
}

];

let cart = [];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");


// SHOW PRODUCTS

function showProducts(){

  products.forEach(product => {

    productsContainer.innerHTML += `

      <div class="card">

        <img src="${product.image}">

        <div class="content">

          <h2>${product.name}</h2>

          <div class="price">
            ₹${product.price}
          </div>

          <button class="add-btn"
          onclick="addToCart(${product.id})">

            Add To Cart

          </button>

        </div>

      </div>

    `;

  });

}


// ADD TO CART

function addToCart(id){

  const item = cart.find(p => p.id === id);

  if(item){

    item.qty++;

  }else{

    const product = products.find(p => p.id === id);

    cart.push({...product, qty:1});

  }

  updateCart();

}


// UPDATE CART

function updateCart(){

  cartItems.innerHTML = "";

  if(cart.length === 0){

    cartItems.innerHTML = `
      <div class="empty">
        Cart Is Empty 😢
      </div>
    `;

    total.innerText = 0;
    return;

  }

  let grandTotal = 0;

  cart.forEach(item => {

    grandTotal += item.price * item.qty;

    cartItems.innerHTML += `

      <div class="cart-item">

        <img src="${item.image}">

        <div class="details">

          <h3>${item.name}</h3>

          <p>₹${item.price}</p>

          <div class="qty">

            <button onclick="decrease(${item.id})">-</button>

            <span>${item.qty}</span>

            <button onclick="increase(${item.id})">+</button>

            <button class="delete"
            onclick="removeItem(${item.id})">

              🗑

            </button>

          </div>

        </div>

      </div>

    `;

  });

  total.innerText = grandTotal;

}


// INCREASE

function increase(id){

  const item = cart.find(p => p.id === id);

  item.qty++;

  updateCart();

}


// DECREASE

function decrease(id){

  const item = cart.find(p => p.id === id);

  if(item.qty > 1){

    item.qty--;

  }else{

    removeItem(id);

  }

  updateCart();

}


// REMOVE ITEM

function removeItem(id){

  cart = cart.filter(item => item.id !== id);

  updateCart();

}


showProducts();

