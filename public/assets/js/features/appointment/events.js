let appointments = []

async function init () {
  appointments = await fetchAppointments()
  displayAppointments(appointments)
}

init()

const apptList = document.getElementById('appt-list')

apptList.addEventListener('click', (event) => {
  const card = event.target.closest('.appt-card')
  if (!card) return

  const selectedApptId = card.dataset.apptId
  const appointment = appointments.find((a) => a.appt_id === Number(selectedApptId))
  renderAppointmentInfo(appointment)
})

const apptsSearch = document.getElementById('appts-search')

apptsSearch.addEventListener('input', () => {
  const query = apptsSearch.value.trim().toLowerCase()

  const filtered = appointments.filter((appointment) => {
    const fields = [appointment.pet_name, appointment.species, appointment.owner_name, formatLabel(appointment.reason)]
    return fields.some((field) => (field ?? '').toLowerCase().includes(query))
  })

  displayAppointments(filtered)
})
