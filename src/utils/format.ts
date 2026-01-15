export const formatValue = (value: string) => {
  if (!value) {
    return 'Unknown'
  }

  const normalized = value.toLowerCase()

  if (normalized === 'unknown' || normalized === 'n/a') {
    return 'Unknown'
  }

  return value
}
