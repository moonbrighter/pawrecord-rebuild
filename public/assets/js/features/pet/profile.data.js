let pet = null

async function fetchPet () {
  const params = new URLSearchParams(window.location.search)
  const petId = Number(params.get('id'))

  try {
    const response = await fetch(`${API_BASE}/pets/read_one.php?id=${petId}`)
    const result = await response.json()

    if (!result.success) {
      throw new Error(result.message)
    }
    return result.pet
  } catch (error) {
    const pets = JSON.parse(localStorage.getItem('pets')) ?? []
    const pet = pets.find((p) => p.pet_id === petId) // TODO: doesn't have appointments or records
    if (!pet) throw error
    return pet
  }
}

async function init () {
  pet = await fetchPet()
  displayPet(pet)
}

init()
