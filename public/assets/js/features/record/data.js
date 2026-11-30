async function logRecord (data) {
  const response = await fetch(`${API_BASE}/records/create.php`, {
    method: 'POST',
    body: data
  })
  const result = await response.json()

  if (!result.success) {
    throw new Error(result.message)
  }

  return result
}
