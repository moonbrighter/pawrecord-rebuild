let pet = null

async function init () {
  pet = await fetchPet()
  displayPet(pet)
}

init()

const tabList = document.querySelector('.pet-activity__tabs')
const tabs = [...tabList.querySelectorAll('[role="tab"]')]

function selectTab (selectedTab) {
  for (const tab of tabs) {
    const isSelected = tab === selectedTab
    tab.setAttribute('aria-selected', isSelected)
    tab.tabIndex = isSelected ? 0 : -1
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !isSelected
  }
}

tabList.addEventListener('click', (event) => {
  const tab = event.target.closest('[role="tab"]')
  if (tab) selectTab(tab)
})

tabList.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return

  const step = event.key === 'ArrowRight' ? 1 : -1
  const index = tabs.indexOf(document.activeElement)
  const nextTab = tabs[(index + step + tabs.length) % tabs.length]
  nextTab.focus()
  selectTab(nextTab)
})

const petProfile = document.getElementById('pet-profile-section')

petProfile.addEventListener('click', (event) => {
  const logButton = event.target.closest('[data-action="log-record"]')
  if (!logButton) return

  window.location.href = `log-record.html?id=${logButton.dataset.petId}`
})

const recordsSearch = document.getElementById('records-search')

recordsSearch.addEventListener('input', () => {
  const query = recordsSearch.value.trim().toLowerCase()

  const filtered = (pet?.records ?? []).filter((record) => {
    const fields = [record.medication_name, formatLabel(record.record_type), formatLabel(record.booster_status)]
    return fields.some((field) => (field ?? '').toLowerCase().includes(query))
  })

  displayRecords(filtered)
})

const petApptsSearch = document.getElementById('pet-appts-search')

petApptsSearch.addEventListener('input', () => {
  const query = petApptsSearch.value.trim().toLowerCase()

  const filtered = (pet?.appointments ?? []).filter((appointment) => {
    const fields = [formatLabel(appointment.reason), formatLabel(appointment.status), appointment.vet_name, appointment.description]
    return fields.some((field) => (field ?? '').toLowerCase().includes(query))
  })

  displayPetAppointments(filtered)
})
