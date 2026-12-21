async function init () {
  highlightSidebarLink()
  const pets = await fetchPets()
  displayPetOptions(pets)
  displayBookingForm()
}

init()

const form = document.getElementById('book-appt-form')

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  try {
    await bookAppointment(new FormData(form))
    displayFormSuccess(form, 'Request sent. It stays Pending until the clinic confirms it.', getBookingBackPage())
  } catch (error) {
    displayFormError(form, `Couldn't send the request. ${error.message}`)
  }
})

document.getElementById('pet-select').addEventListener('change', updatePetSelection)
document.getElementById('date-input').addEventListener('change', updateTimeSlots)
