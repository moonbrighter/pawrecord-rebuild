let breedsByType = null

async function init() {
  breedsByType = await fetchBreeds()
  await updateDatalist()
}

const form = document.getElementById('add-pet-form')

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  try {
    await addPet(new FormData(form))
    displayFormSuccess(form, 'Pet added successfully')
  } catch (error) {
    displayFormError(form, `Couldn't add pet. ${error.message}`)
  }
})

const typeSelect = document.getElementById('type-select')
const breedList = document.getElementById('breed-list')

typeSelect.addEventListener('change', (event) => {
  updateDatalist()
})

function updateDatalist() {
  breedList.innerHTML = ''

  const type = typeSelect.value
  const breeds = breedsByType[type]

  for (const breed of breeds) {
    const option = createEl('option')
    option.value = breed
    breedList.append(option)
  }
}

init()
