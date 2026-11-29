function displayEditPet (pet) {
  document.getElementById('edit-pet-pid').textContent = `PID: ${pet.pet_id}`
  document.getElementById('pet-name-input').value = pet.name
  document.getElementById('species-select').value = pet.species
  document.getElementById('breed-input').value = pet.breed
  document.getElementById('sex-select').value = pet.sex ?? ''
  document.getElementById('birth-date-input').value = pet.birth_date
  document.getElementById('owner-input').value = pet.owner_name
  document.getElementById('notes-input').value = pet.notes ?? ''
  document.getElementById('cancel-link').href = `pet.html?id=${pet.pet_id}`
}
