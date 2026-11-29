async function fetchPetName () {
  const params = new URLSearchParams(window.location.search)
  const petId = Number(params.get('id'))

  const pets = JSON.parse(localStorage.getItem('pets')) ?? []
  let pet = pets.find((p) => p.pet_id === petId)
  if (!pet) {
    const response = await fetch(`${API_BASE}/pets/read_one.php?id=${petId}`)
    const result = await response.json()
    pet = result.pet

    if (!result.success) {
      throw new Error(result.message)
    }
  }
  return pet.name
}

async function init () {
  highlightSidebarLink()
  const name = await fetchPetName()
  displayPetName(name)
}

init()
