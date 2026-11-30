async function init () {
  highlightSidebarLink()
  updateMedicationValidity()
  const pets = await fetchPets()
  displayPetOptions(pets)
  displayRecordForm()
  const medications = await fetchMedications()
  displayMedicationOptions(medications)
}

init()

const form = document.getElementById('log-record-form')
//
form.addEventListener('submit', async (event) => {
  event.preventDefault()

  const formData = new FormData(form)

  try {
    const response = await logRecord(formData)
    if (response.success) displayRecordSuccess()
  } catch (error) {
    displayRecordError(error.message)
  }
})

document.getElementById('pet-select').addEventListener('change', updatePetSelection)
document.getElementById('record-type-select').addEventListener('change', updateMedicationValidity)
document.getElementById('medication-select').addEventListener('change', updateMedicationValidity)

const recordSection = document.getElementById('log-record-section')

recordSection.addEventListener('click', (event) => {
  const backButton = event.target.closest('[data-action="back-to-form"]')
  if (!backButton) return

  document.getElementById('log-record-result').replaceWith(form)
})
