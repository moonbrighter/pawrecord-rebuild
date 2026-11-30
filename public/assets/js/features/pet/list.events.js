let pets = []

async function init () {
  pets = await fetchPets()
  displayPets(pets)
}

init()

const petsList = document.getElementById('pets-list')

petsList.addEventListener('click', (event) => {
  const card = event.target.closest('.pet-card')
  if (!card) return

  const selectedPetId = card.dataset.petId
  const pet = pets.find((p) => p.pet_id === Number(selectedPetId))
  renderPetPreview(pet)
})

petsList.addEventListener('dblclick', (event) => {
  const card = event.target.closest('.pet-card')
  if (!card) return

  window.location.href = `pet.html?id=${card.dataset.petId}`
})

const petPreview = document.getElementById('pet-preview-section')

petPreview.addEventListener('click', (event) => {
  const logButton = event.target.closest('[data-action="log-record"]')
  if (!logButton) return

  window.location.href = `log-record.html?id=${logButton.dataset.petId}`
})

const searchBar = document.getElementById('pets-search')

searchBar.addEventListener('input', () => {
  const query = searchBar.value.trim().toLowerCase()

  const filtered = pets.filter((pet) => {
    const fields = [pet.name, pet.species, pet.owner_name]
    return fields.some((field) => (field ?? '').toLowerCase().includes(query))
  })

  displayPets(filtered)
})
