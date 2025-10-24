let cart = [];
 
  function showScreen(screenId) {
    const screens = ['home-screen', 'menu-screen', 'cart-screen', 'checkout-screen', 'confirmation-screen'];
    screens.forEach(id => {
      document.getElementById(id).classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
    if (screenId === 'cart-screen') updateCart();
  }
 
  function changeQuantity(button, delta) {
    const input = button.parentElement.querySelector('input[type="text"]');
    let val = parseInt(input.value);
    val += delta;
    if (val < 1) val = 1;
    input.value = val;
  }
 
  function addToCart(name, price, button) {
    const quantityInput = button.parentElement.querySelector('input[type="text"]');
    const quantity = parseInt(quantityInput.value);
 
    // Verificar se já existe no carrinho
    let item = cart.find(i => i.name === name);
    if (item) {
      item.quantity += quantity;
    } else {
      cart.push({ name, price, quantity });
    }
 
    alert(`Adicionado ${quantity}x ${name} ao carrinho!`);
  }
 
  function updateCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalDiv = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
 
    cartItemsDiv.innerHTML = '';
    if (cart.length === 0) {
      cartItemsDiv.innerHTML = '<p>Seu carrinho está vazio.</p>';
      cartTotalDiv.textContent = '';
      checkoutBtn.disabled = true;
      return;
    }
 
    let total = 0;
    cart.forEach(item => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
 
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.textContent = `${item.quantity}x ${item.name}`;
      const priceSpan = document.createElement('span');
      priceSpan.textContent = `R$ ${itemTotal.toFixed(2)}`;
      div.appendChild(priceSpan);
      cartItemsDiv.appendChild(div);
    });
 
    cartTotalDiv.textContent = `Total: R$ ${total.toFixed(2)}`;
    checkoutBtn.disabled = false;
  }
 
  function confirmOrder() {
    const name = document.getElementById('name').value.trim();
    const address = document.getElementById('address').value.trim();
    const phone = document.getElementById('phone').value.trim();
 
    if (!name || !address || !phone) {
      alert('Por favor, preencha todos os campos.');
      return;
    }
 
    document.getElementById('confirmation-msg').textContent = `Obrigado, ${name}! Seu pedido será entregue em até 30 minutos.`;
    showScreen('confirmation-screen');
  }
 
  function resetOrder() {
    cart = [];
    document.getElementById('name').value = '';
    document.getElementById('address').value = '';
    document.getElementById('phone').value = '';
    showScreen('home-screen');
  }
 
  // Inicializar na tela home
  showScreen('home-screen');