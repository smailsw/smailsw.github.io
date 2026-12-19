{
  const people = document.querySelector('#people');
  const party = document.querySelector('#party');
  const tickets = document.querySelector('#tickets');
  const formula = document.querySelector('#formula');
  const ticketPrice = 50;

  function updateFare() {
    const count = people.valueAsNumber;
    party.value = count;
    tickets.textContent = count * ticketPrice + ' MAD';
    formula.textContent = count + ' × ' + ticketPrice + ' MAD per person';
  }

  people.addEventListener('input', updateFare);
  updateFare();
  people.disabled = false;
}
