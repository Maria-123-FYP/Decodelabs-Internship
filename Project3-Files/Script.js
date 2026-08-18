
let cartCount = 0;
let cartTotal = 0;
let isDarkMode = false;

const themeToggleBtn = document.querySelector('.js-theme-toggle');
const themeIcon = themeToggleBtn.querySelector('.theme-toggle__icon');

themeToggleBtn.addEventListener('click', () => {
  
  isDarkMode = !isDarkMode;

  
  document.body.classList.toggle('is-dark-mode', isDarkMode);
  themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
});

const productCards = document.querySelectorAll('.product-card');

productCards.forEach((card) => {
  const decreaseBtn = card.querySelector('.js-qty-decrease');
  const increaseBtn = card.querySelector('.js-qty-increase');
  const qtyDisplay = card.querySelector('.js-qty-value');

  let quantity = 1;

  decreaseBtn.addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      qtyDisplay.textContent = quantity;
    }
  });

  increaseBtn.addEventListener('click', () => {
    quantity += 1;
    qtyDisplay.textContent = quantity;
  });

  
  const addToCartBtn = card.querySelector('.js-add-to-cart');
  const price = parseInt(card.querySelector('.product-card__price').textContent.replace(/[^0-9]/g, ''), 10);

  addToCartBtn.addEventListener('click', () => {
    
    cartCount += quantity;
    cartTotal += price * quantity;

    
    document.querySelector('.js-cart-count').textContent = cartCount;
    document.querySelector('.js-cart-total').textContent = cartTotal;

    
    const originalLabel = addToCartBtn.textContent;
    addToCartBtn.textContent = 'Added ✓';
    addToCartBtn.classList.add('is-added');

    setTimeout(() => {
      addToCartBtn.textContent = originalLabel;
      addToCartBtn.classList.remove('is-added');
    }, 1000);
  });
});

const faqToggles = document.querySelectorAll('.js-faq-toggle');

faqToggles.forEach((toggleBtn) => {
  toggleBtn.addEventListener('click', () => {
    const faqItem = toggleBtn.closest('.faq-item');
    const answer = faqItem.querySelector('.js-faq-answer');
    const icon = faqItem.querySelector('.js-faq-icon');

  
    answer.classList.toggle('is-open');
    icon.classList.toggle('is-rotated');
  });
});
