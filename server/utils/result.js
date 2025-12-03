function createResult(error, data) {
  if (error) return createErrorResult(error)
  return createSuccessResult(data)
}

function createSuccessResult(data) {
  return { status: 'success', data }
}

function createErrorResult(error) {
  // keep error as string for frontend compatibility
  const message =
    typeof error === 'string'
      ? error
      : error?.message
      ? error.message
      : JSON.stringify(error)

  return { status: 'error', error: message }
}

module.exports = { createResult, createErrorResult, createSuccessResult }
