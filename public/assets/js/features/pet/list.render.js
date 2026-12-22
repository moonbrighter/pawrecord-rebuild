function displayPets(pets) {
    const petsList = document.getElementById('pets-list')
    petsList.innerHTML = ''

    for (const pet of pets) {
        petsList.append(createEl('li', '', createPetCard(pet)))
    }
}

function createPetCard(pet) {
    const breed = createEl('span', 'pet-card__breed', pet.breed)
    const title = createEl('h3', 'pet-card__name', pet.name, ' · ', breed)
    const details = createEl('div', 'pet-card__details', title)

    const user = JSON.parse(localStorage.getItem('user'))
    if (user.role !== 'owner') {
        const owner = createEl('p', 'pet-card__owner', `Owner: ${pet.owner_name ?? '—'}`)
        details.append(owner)
    } else if (pet.scheduled_at !== null) {
        const visit = createEl('p', '', `Visit ${formatDate(pet.scheduled_at)} · ${pet.appt_status}`)
        details.append(visit)
    }

    const card = createEl('article', 'pet-card card', details)
    card.dataset.petId = pet.pet_id
    return card
}

function renderPetPreview(pet) {
    const preview = document.getElementById('pet-preview-section')
    preview.innerHTML = ''

    preview.append(createPreviewSummary(pet), createPreviewActions(pet), createPreviewFacts(pet))

    const user = JSON.parse(localStorage.getItem('user'))
    if (user.role !== 'owner') {
        preview.append(createLatestRecord(pet))
    } else {
        preview.append(createUpcomingAppointment(pet))
    }

    preview.hidden = false
}

function createPreviewSummary(pet) {
    const avatar = createEl('div', 'pet-preview__avatar', '🐾')
    avatar.setAttribute('aria-hidden', 'true')

    const name = createEl('h2', 'pet-preview__name', pet.name)
    name.id = 'pet-preview-name'

    const breed = createEl('p', 'pet-preview__breed', [pet.breed, pet.species].filter(Boolean).join(' · '))

    const pid = createEl('p', 'pet-preview__pid', `PID: ${pet.pet_id}`)

    const info = createEl('div', 'pet-preview__info', name, breed, pid)
    return createEl('div', 'pet-preview__summary', avatar, info)
}

function createPreviewFacts(pet) {
    const user = JSON.parse(localStorage.getItem('user'))
    const sex = createFact('Sex', formatLabel(pet.sex))
    const age = getAge(pet.birth_date)
    const birthdate = formatDate(pet.birth_date)
    const booster = [formatDate(pet.next_booster)]

    if (user.role === 'owner') {
        return createEl('dl', 'pet-preview__facts',
            sex,
            createFact('Age', age),
            createFact('Birthdate', birthdate),
            createFact('Next booster', ...booster)
        )
    }

    if (pet.next_booster) {
        booster.push(createEl('div', '', createEl('span', 'status-pill', formatLabel(pet.booster_status))))
    }

    return createEl('dl', 'pet-preview__facts',
        sex,
        createFact('Age', age, createEl('p', '', `Born ${birthdate}`)),
        createFact('Owner', pet.owner_name),
        createFact('Next booster', ...booster)
    )
}

function createLatestRecord(pet) {
    const heading = createEl('h3', 'pet-preview__section-title', 'Latest record')

    if (pet.record_id === null) {
        return createEl('div', 'pet-preview__latest', heading, createEl('p', '', 'No records yet.'))
    }

    const title = createEl('h4', 'record-card__title', pet.medication_name ?? formatLabel(pet.record_type))
    const lastVisit = createEl('p', '', `Last visit: ${formatDate(pet.administered_at)}`)

    const tags = createEl('ul', 'record-card__tags', createEl('li', 'tag', formatLabel(pet.record_type)))
    if (pet.booster_status) {
        tags.append(createEl('li', 'tag', formatLabel(pet.booster_status)))
    }

    const card = createEl('article', 'record-card', title, lastVisit)
    if (pet.next_booster) {
        card.append(createEl('p', '', 'Next booster: ', createEl('strong', '', formatDate(pet.next_booster))))
    }
    card.append(tags)
    card.dataset.recordId = pet.record_id

    return createEl('div', 'pet-preview__latest', heading, card)
}

function createUpcomingAppointment(pet) {
    const heading = createEl('h3', 'pet-preview__section-title', 'Upcoming visit')

    if (!pet.appt_id) {
        return createEl('div', 'pet-preview__latest', heading, createEl('p', '', 'No upcoming appointments yet.'))
    }

    const title = createEl('h4', 'record-card__title', formatLabel(pet.appt_reason))
    const date = pet.scheduled_at ?? pet.requested_at
    const dateLabel = pet.scheduled_at ? 'Scheduled for' : 'Requested for'
    const time = createEl('p', '', `${dateLabel}: ${formatDate(date)} · ${formatTime(date)}`)
    const vet = createEl('p', '', pet.vet_name ?? 'No vet assigned yet')
    const status = createEl('p', '', createEl('span', 'status-pill', formatLabel(pet.appt_status)))

    const card = createEl('article', 'record-card', title, time, vet, status)
    card.dataset.apptId = pet.appt_id

    return createEl('div', 'pet-preview__latest', heading, card)
}

function createPreviewActions(pet) {
    const user = JSON.parse(localStorage.getItem('user'))
    const actions = createEl('div', 'pet-preview__actions')

    let link = null;
    if (user.role !== 'owner') {
        link = createEl('a', 'button--primary', 'Log a record')
        link.href = `log-record.html?id=${pet.pet_id}`
    } else {
        link = createEl('a', 'button--primary', 'Book a visit')
        link.href = `book-appt.html?id=${pet.pet_id}`
    }
    actions.append(link)

    const profileLink = createEl('a', 'button--secondary', 'View full profile')
    profileLink.href = `pet.html?id=${pet.pet_id}`
    actions.append(profileLink)

    return actions
}
