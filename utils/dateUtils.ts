// utils/dateUtils.ts
export const formatNewsDate = (utcDate?: string | undefined) => {
  if (!utcDate) return ''
  
  const date = new Date(utcDate)
  
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Или если нужно время тоже
export const formatNewsDateTime = (utcDate: string) => {
  const date = new Date(utcDate)
  
  return date.toLocaleString('ru-RU', {
    year: 'numeric',
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}