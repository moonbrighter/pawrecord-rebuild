function displayPetName(name) {
  const petInput = document.getElementById('pet-input')
  petInput.value = name
} 
function highlightSidebarLink () {
  const params = new URLSearchParams(window.location.search)
  const activePage = params.has('appt') ? 'appointments.html' : 'pets.html'
  document.querySelector(`.sidebar-link[href="${activePage}"]`).setAttribute('aria-current', 'page')
}
