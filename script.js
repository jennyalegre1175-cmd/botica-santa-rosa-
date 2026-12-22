// EDITA LOS PRECIOS Y EL CONTENIDO DEL KIT EN ESTE ÚNICO BLOQUE.
const CONFIG = {
  kitPrice: 79.90,
  kitContents: [
    'Bloqueador FPS 50 x 200 ml',
    'Suero de rehidratación oral x 500 ml',
    'Repelente spray x 120 ml',
    'Gel de aloe vera x 200 g'
  ],
  separatePrice: 86.30,
  shipping: {
    surco: 5,
    surcoFreeFrom: 120,
    otherDistricts: ['Barranco', 'Chorrillos', 'San Borja'],
    otherDistrictPrice: 8
  },
  whatsappNumber: '51999999999'
};

const money = value => `S/ ${value.toFixed(2)}`;
const quantityInput = document.getElementById('quantity');
const districtSelect = document.getElementById('district');
const districtGroup = document.getElementById('district-group');
const summary = document.getElementById('summary');
const reviewButton = document.getElementById('review-button');
const pickupRadio = document.getElementById('pickup');
const deliveryRadio = document.getElementById('delivery');

function renderKit() {
  document.querySelector('.price').textContent = money(CONFIG.kitPrice);
  document.getElementById('kit-items').innerHTML = CONFIG.kitContents.map(item => `<li>${item}</li>`).join('');
  document.getElementById('separate-price').textContent = money(CONFIG.separatePrice);
  document.getElementById('saving-amount').textContent = money(CONFIG.separatePrice - CONFIG.kitPrice);
}

function setQuantity(value) {
  const quantity = Math.min(10, Math.max(1, Number(value) || 1));
  quantityInput.value = quantity;
  quantityInput.setAttribute('aria-valuenow', quantity);
}

function selectedDelivery() {
  return deliveryRadio.checked ? 'delivery' : 'pickup';
}

function updateDeliveryUI() {
  const isDelivery = selectedDelivery() === 'delivery';
  districtGroup.hidden = !isDelivery;
  document.querySelectorAll('.delivery-option').forEach(option => {
    option.classList.toggle('selected', option.querySelector('input').checked);
  });
  if (!isDelivery) districtSelect.value = '';
}

function calculateOrder() {
  const quantity = Number(quantityInput.value);
  const subtotal = quantity * CONFIG.kitPrice;
  let shipping = 0;
  let deliveryDescription = 'Recojo en tienda';
  const district = districtSelect.value;

  if (selectedDelivery() === 'delivery') {
    if (!district) {
      districtSelect.focus();
      districtSelect.setCustomValidity('Elige tu distrito para calcular el envío.');
      districtSelect.reportValidity();
      return null;
    }
    districtSelect.setCustomValidity('');
    deliveryDescription = `Delivery a ${district}`;
    if (district === 'Santiago de Surco') {
      shipping = subtotal >= CONFIG.shipping.surcoFreeFrom ? 0 : CONFIG.shipping.surco;
    } else if (CONFIG.shipping.otherDistricts.includes(district)) {
      shipping = CONFIG.shipping.otherDistrictPrice;
    }
  }

  return { quantity, subtotal, shipping, total: subtotal + shipping, deliveryDescription, district };
}

function showSummary() {
  setQuantity(quantityInput.value);
  const order = calculateOrder();
  if (!order) return;

  document.getElementById('summary-quantity').textContent = `${order.quantity} ${order.quantity === 1 ? 'kit' : 'kits'}`;
  document.getElementById('summary-subtotal').textContent = money(order.subtotal);
  document.getElementById('summary-delivery-label').textContent = `Envío · ${order.deliveryDescription}`;
  document.getElementById('summary-shipping').textContent = order.shipping === 0 ? 'Gratis' : money(order.shipping);
  document.getElementById('summary-total').textContent = money(order.total);
  document.getElementById('free-shipping-message').hidden = !(order.district === 'Santiago de Surco' && order.shipping === 0);

  const message = `Hola Rosa, quiero pedir ${order.quantity} ${order.quantity === 1 ? 'Kit' : 'Kits'} Verano Protegido. Entrega: ${order.deliveryDescription}. Referencia total: S/ ${order.total.toFixed(2)}.`;
  document.getElementById('whatsapp-button').href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  summary.hidden = false;
  summary.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById('decrease').addEventListener('click', () => setQuantity(Number(quantityInput.value) - 1));
document.getElementById('increase').addEventListener('click', () => setQuantity(Number(quantityInput.value) + 1));
quantityInput.addEventListener('change', () => setQuantity(quantityInput.value));
quantityInput.addEventListener('input', () => { summary.hidden = true; });
document.querySelectorAll('input[name="delivery"]').forEach(input => input.addEventListener('change', () => { updateDeliveryUI(); summary.hidden = true; }));
districtSelect.addEventListener('change', () => { districtSelect.setCustomValidity(''); summary.hidden = true; });
reviewButton.addEventListener('click', showSummary);

renderKit();
updateDeliveryUI();
