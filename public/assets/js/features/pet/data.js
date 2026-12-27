async function fetchBreeds () {
  const data = await fetch(`${ASSETS_BASE}/data/breeds.json`)
  const result = await data.json()
  return result;
}

async function fetchPets() {
  try {
    const response = await fetch(`${API_BASE}/pets/read.php`)
    const result = await response.json()

    if (!result.success) {
      throw new Error(result.message)
    }

    localStorage.setItem('pets', JSON.stringify(result.pets))
    return result.pets
  } catch (error) {
    const cached = localStorage.getItem('pets')
    if (cached) return JSON.parse(cached)
    throw error
  }
}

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

async function addPet(data) {
  const response = await fetch(`${API_BASE}/pets/creat.php`, {
    method: 'POST',
    body: data
  })
  const result = await response.json()

  if (!result.success) {
    throw new Error(result.message)
  }

  return result;
}
