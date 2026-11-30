async function fetchMedications () {
  try {
    const response = await fetch(`${API_BASE}/medications/read.php`)
    const result = await response.json()

    if (!result.success) {
      throw new Error(result.message)
    }

    localStorage.setItem('medications', JSON.stringify(result.medications))
    return result.medications
  } catch (error) {
    const cached = localStorage.getItem('medications')
    if (cached) return JSON.parse(cached)
    throw error
  }
}
