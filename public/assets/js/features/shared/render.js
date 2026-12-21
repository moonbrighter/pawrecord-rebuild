function displayGreeting () {
  const user = JSON.parse(localStorage.getItem('user'))
  const greeting = document.querySelector('.greeting-name')
  greeting.textContent = user.name
}

function createFact (label, ...value) {
  return createEl('div', 'fact',
    createEl('dt', '', label),
    createEl('dd', '', ...value.map((v) => v ?? '—'))
  )
}

function displayPetOptions (pets) {
  const select = document.getElementById('pet-select')

  pets.forEach((pet) => {
    const option = createEl('option', '', pet.name)
    option.value = pet.pet_id
    select.append(option)
  })
}

function displayPetSelection () {
  const params = new URLSearchParams(window.location.search)
  const petSelect = document.getElementById('pet-select')

  petSelect.value = params.get('id') ?? ''
  if (petSelect.selectedIndex === -1) petSelect.value = ''
  petSelect.disabled = petSelect.value !== ''
  petSelect.required = !petSelect.disabled

  updatePetSelection()
}

function updatePetSelection () {
  const petSelect = document.getElementById('pet-select')

  document.getElementById('pet-id-input').value = petSelect.value
  document.getElementById('selected-pet-pid').textContent = petSelect.value ? `PID: ${petSelect.value}` : ''
  petSelect.setCustomValidity(petSelect.validity.valueMissing ? 'Select a pet.' : '')
}

function highlightSidebarLink () {
  const params = new URLSearchParams(window.location.search)
  let activePage = 'index.html'
  if (params.has('appt')) activePage = 'appointments.html'
  else if (params.has('id')) activePage = 'pets.html'
  document.querySelector(`.sidebar-link[href="${activePage}"]`).setAttribute('aria-current', 'page')
}

function displayFormSuccess (form, message, backPage) {
  const backLink = createEl('a', 'button--primary', 'Go back')
  backLink.href = backPage

  form.replaceWith(createFormResult(message, backLink))
}

function displayFormError (form, message) {
  const backButton = createEl('button', 'button--primary', 'Go back')
  backButton.type = 'button'

  const result = createFormResult(message, backButton)
  backButton.addEventListener('click', () => result.replaceWith(form))

  form.replaceWith(result)
}

function createFormResult (message, backControl) {
  const text = createEl('p', 'form-result__message', message)
  text.setAttribute('role', 'status')
  return createEl('div', 'form-result', text, backControl)
}
