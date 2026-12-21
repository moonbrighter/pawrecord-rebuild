const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00']

function displayBookingForm () {
  setMinBookingDate()
  displayTimeSlots()
  displayPetSelection()
}

function getBookingBackPage () {
  const params = new URLSearchParams(window.location.search)
  return params.has('id') ? 'pets.html' : 'index.html'
}

function isPastSlot (date, slot) {
  return new Date(`${date}T${slot}`) <= new Date()
}

function toDateValue (date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function setMinBookingDate () {
  const minDate = new Date()
  if (isPastSlot(toDateValue(minDate), TIME_SLOTS.at(-1))) {
    minDate.setDate(minDate.getDate() + 1)
  }
  document.getElementById('date-input').min = toDateValue(minDate)
}

function displayTimeSlots () {
  const container = document.getElementById('time-slots')

  for (const slot of TIME_SLOTS) {
    const input = createEl('input')
    input.type = 'radio'
    input.name = 'time'
    input.value = slot
    input.required = true
    container.append(createEl('label', 'time-chip', input, formatTime(`2000-01-01 ${slot}`)))
  }
}

function updateTimeSlots () {
  const date = document.getElementById('date-input').value

  for (const input of document.querySelectorAll('#time-slots input')) {
    input.disabled = date !== '' && isPastSlot(date, input.value)
    if (input.disabled) input.checked = false
  }
}
