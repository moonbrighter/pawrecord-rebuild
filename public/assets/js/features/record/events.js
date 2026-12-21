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

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  try {
    await logRecord(new FormData(form))
    displayFormSuccess(form, 'Record saved.', getRecordBackPage())
  } catch (error) {
    displayFormError(form, `Couldn't save the record. ${error.message}`)
  }
})

document.getElementById('pet-select').addEventListener('change', updatePetSelection)
document.getElementById('record-type-select').addEventListener('change', updateMedicationValidity)
document.getElementById('medication-select').addEventListener('change', updateMedicationValidity)
