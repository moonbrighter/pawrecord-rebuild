function displayRecordForm () {
  const params = new URLSearchParams(window.location.search)
  document.getElementById('appt-id-input').value = params.get('appt') ?? ''
  displayPetSelection()
}

function getRecordBackPage () {
  const params = new URLSearchParams(window.location.search)
  if (params.has('appt')) return 'appointments.html'
  if (params.has('id')) return `pet.html?id=${params.get('id')}`
  return 'index.html'
}

function displayMedicationOptions (medications) {
  const select = document.getElementById('medication-select')

  medications.forEach((medication) => {
    const option = createEl('option', '', medication.medication_name)
    option.value = medication.med_id
    select.append(option)
  })
}

function updateMedicationValidity () {
  const recordType = document.getElementById('record-type-select').value
  const medicationSelect = document.getElementById('medication-select')

  medicationSelect.required = recordType !== 'checkup'
  medicationSelect.setCustomValidity(
    medicationSelect.validity.valueMissing ? `Select a medication for a ${recordType}.` : ''
  )
}
