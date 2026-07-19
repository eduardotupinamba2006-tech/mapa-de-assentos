const ROWS = ['A', 'B', 'C', 'D', 'E'];
const SEATS_PER_ROW = 8;
const SEAT_PRICE = 32;

const OCCUPIED = ['A3', 'A4', 'B6', 'C1', 'C2', 'D8', 'E5'];

const seatMapEl = document.getElementById('seat-map');
const selectedListEl = document.getElementById('selected-list');
const totalPriceEl = document.getElementById('total-price');
const confirmBtn = document.getElementById('confirm-btn');

let selectedSeats = new Set();

function formatMoney(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function render() {
  seatMapEl.innerHTML = ROWS.map(row => {
    const seats = Array.from({ length: SEATS_PER_ROW }, (_, i) => {
      const seatId = `${row}${i + 1}`;
      const isOccupied = OCCUPIED.includes(seatId);
      const isSelected = selectedSeats.has(seatId);
      const cls = isOccupied ? 'occupied' : isSelected ? 'selected' : 'available';
      return `<div class="seat ${cls}" data-seat="${seatId}" title="${seatId}"></div>`;
    }).join('');
    return `<div class="seat-row"><span class="row-label">${row}</span>${seats}</div>`;
  }).join('');

  seatMapEl.querySelectorAll('.seat.available, .seat.selected').forEach(seatEl => {
    seatEl.addEventListener('click', () => toggleSeat(seatEl.dataset.seat));
  });

  updateSummary();
}

function toggleSeat(seatId) {
  if (selectedSeats.has(seatId)) selectedSeats.delete(seatId);
  else selectedSeats.add(seatId);
  render();
}

function updateSummary() {
  const seats = [...selectedSeats].sort();
  selectedListEl.textContent = seats.length > 0 ? seats.join(', ') : 'Nenhum';
  totalPriceEl.textContent = formatMoney(seats.length * SEAT_PRICE);
}

confirmBtn.addEventListener('click', () => {
  if (selectedSeats.size === 0) {
    alert('Selecione ao menos um assento.');
    return;
  }
  alert(`Compra confirmada! Assentos: ${[...selectedSeats].sort().join(', ')}`);
  selectedSeats.clear();
  render();
});

render();
