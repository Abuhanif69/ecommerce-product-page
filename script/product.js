// STATE
let quantity = 0;
let currentImage = 0;

// ELEMENTS
const quantityEl = document.getElementById('quantity');
const plusBtn = document.getElementById('plus');
const minusBtn = document.getElementById('minus');
const addToCartBtn = document.getElementById('addToCart');

const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartContent = document.getElementById('cartContent');
const cartCount = document.getElementById('cartCount');

const mainImage = document.getElementById('mainImage');
const thumbs = document.querySelectorAll('.thumb');

// Quantity
plusBtn.onclick = () => updateQuantity(1);
minusBtn.onclick = () => updateQuantity(-1);

function updateQuantity(amount) {
  quantity = Math.max(0, quantity + amount);
  quantityEl.textContent = quantity;
}

// Thumbnails
thumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    setImage(index);
  });
});

function setImage(index) {
  currentImage = index;
  mainImage.src = `./images/image-product-${index + 1}.jpg`;
  thumbs.forEach(t => t.classList.remove('active'));
  thumbs[index].classList.add('active');
}

// Cart
cartBtn.onclick = () => cartModal.classList.toggle('active');

addToCartBtn.onclick = () => {
  if (quantity === 0) return;

  cartCount.textContent = quantity;
  cartCount.style.display = 'block';

  cartContent.innerHTML = `
    <div class="cart-item">
      <img src="./images/image-product-1-thumbnail.jpg" alt="">
      <div>
        <p>Fall Limited Edition Sneakers</p>
        <p>$125.00 x ${quantity} <strong>$${(125 * quantity).toFixed(2)}</strong></p>
      </div>
      <button id="deleteItem">
        <img src="./images/icon-delete.svg" alt="">
      </button>
    </div>
    <button class="checkout">Checkout</button>
  `;

  document.getElementById('deleteItem').onclick = clearCart;
};

function clearCart() {
  cartContent.innerHTML = '<p class="empty">Your cart is empty.</p>';
  cartCount.style.display = 'none';
  quantity = 0;
  quantityEl.textContent = 0;
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const close = document.getElementById('lightboxClose');

mainImage.onclick = () => {
  if (window.innerWidth < 900) return;
  lightbox.classList.add('active');
};

close.onclick = () => lightbox.classList.remove('active');

prev.onclick = () => navigate(-1);
next.onclick = () => navigate(1);

function navigate(step) {
  currentImage = (currentImage + step + 4) % 4;
  lightboxImage.src = `./images/image-product-${currentImage + 1}.jpg`;
}
