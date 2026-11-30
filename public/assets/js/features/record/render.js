function displayPetOptions (pets) {
  const select = document.getElementById('pet-select')

  pets.forEach((pet) => {
    const option = createEl('option', '', pet.name)
    option.value = pet.pet_id
    select.append(option)
  })
}

function displayRecordForm() {
  const params = new URLSearchParams(window.location.search)
  const petSelect = document.getElementById('pet-select')

  document.getElementById('appt-id-input').value = params.get('appt') ?? ''

  if (params.has('id')) {
    petSelect.value = params.get('id')
    petSelect.disabled = true
  } else {
    petSelect.required = true
  }

  updatePetSelection()
}

function updatePetSelection () {
  const petSelect = document.getElementById('pet-select')

  document.getElementById('pet-id-input').value = petSelect.value
  document.getElementById('log-record-pid').textContent = petSelect.value ? `PID: ${petSelect.value}` : ''
  petSelect.setCustomValidity(petSelect.validity.valueMissing ? 'Select a pet.' : '')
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

function highlightSidebarLink () {
  const params = new URLSearchParams(window.location.search)
  let activePage = 'index.html'
  if (params.has('appt')) activePage = 'appointments.html'
  else if (params.has('id')) activePage = 'pets.html'
  document.querySelector(`.sidebar-link[href="${activePage}"]`).setAttribute('aria-current', 'page')
}

function displayRecordSuccess () {
  const params = new URLSearchParams(window.location.search)
  const backLink = createEl('a', 'button--primary', 'Go back')
  let backPage = 'index.html'
  if (params.has('appt')) backPage = 'appointments.html'
  else if (params.has('id')) backPage = `pet.html?id=${params.get('id')}`
  backLink.href = backPage

  const result = createEl('div', 'log-record-result',
    createEl('p', 'log-record-result__message', 'Record saved.'),
    backLink
  )
  result.id = 'log-record-result'

  document.getElementById('log-record-form').replaceWith(result)
}

function displayRecordError (message) {
  const backButton = createEl('button', 'button--primary', 'Go back')
  backButton.type = 'button'
  backButton.dataset.action = 'back-to-form'

  const result = createEl('div', 'log-record-result',
    createEl('p', 'log-record-result__message', `Couldn't save the record. ${message}`),
    backButton
  )
  result.id = 'log-record-result'

  document.getElementById('log-record-form').replaceWith(result)
}
