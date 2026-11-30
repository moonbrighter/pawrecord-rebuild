function displayRecordForm(pet) {
  const params = new URLSearchParams(window.location.search)

  document.getElementById('log-record-pid').textContent = `PID: ${pet.pet_id}`
  document.getElementById('pet-input').value = pet.name
  document.getElementById('pet-id-input').value = pet.pet_id
  document.getElementById('appt-id-input').value = params.get('appt') ?? ''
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
  const activePage = params.has('appt') ? 'appointments.html' : 'pets.html'
  document.querySelector(`.sidebar-link[href="${activePage}"]`).setAttribute('aria-current', 'page')
}

function displayRecordSuccess () {
  const params = new URLSearchParams(window.location.search)
  const backLink = createEl('a', 'button--primary', 'Go back')
  backLink.href = params.has('appt') ? 'appointments.html' : `pet.html?id=${params.get('id')}`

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
