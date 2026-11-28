function displayGreeting () {
  const user = JSON.parse(localStorage.getItem('user'))
  const greeting = document.getElementById('greeting-name')
  greeting.textContent = user.name
}

function createFact (label, ...value) {
  return createEl('div', 'fact',
    createEl('dt', '', label),
    createEl('dd', '', ...value.map((v) => v ?? '—'))
  )
}
