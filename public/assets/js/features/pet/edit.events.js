async function init () {
  const pet = await fetchPet()
  displayEditPet(pet)
}

init()
