const guests = document.getElementById('guests');
const total = document.getElementById('total');

function updateTotal() {
  total.value = guests.validity.valid ? ' · $' + guests.valueAsNumber * 35 + ' CAD' : '';
}

guests.addEventListener('input', updateTotal);
window.addEventListener('pageshow', updateTotal);
updateTotal();
