// Questions use single digits and the operators shown in the project guide.
export function evaluateQuestion(question) {
  if (typeof question !== 'string') return null
  const match = question.trim().toLowerCase().match(/^([0-9])\s+(plus|minus|times|divided_by)\s+([0-9])$/)
  if (!match) return null
  const left = Number(match[1])
  const right = Number(match[3])
  switch (match[2]) {
    case 'plus': return left + right
    case 'minus': return left - right
    case 'times': return left * right
    case 'divided_by': return right === 0 ? null : Math.floor(left / right)
    default: return null
  }
}

export function isCorrectAnswer(answer, expected) {
  if (typeof answer !== 'string' || answer.trim() === '' || expected === null) return false
  return Number.isFinite(Number(answer)) && Number(answer) === expected
}

export function loadQuestions(stored) {
  try {
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed)
      ? parsed.filter(item => item && typeof item.id === 'string' && typeof item.Question === 'string')
      : []
  } catch {
    return []
  }
}
