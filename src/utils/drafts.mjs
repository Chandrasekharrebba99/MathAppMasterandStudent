import {evaluateQuestion} from './questions.mjs'
export function updateDraft(questions, id, text) {
  return questions.map(q => q.id === id ? {...q, Question: text, isSaved: false} : q)
}
export function saveDraft(questions, id) {
  return questions.map(q => q.id === id && evaluateQuestion(q.Question) !== null
    ? {...q, Question: q.Question.trim(), isSaved: true} : q)
}
export function canPublish(questions) {
  return questions.length > 0 && questions.every(q => q.isSaved && evaluateQuestion(q.Question) !== null)
}
