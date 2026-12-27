import test from 'node:test'
import assert from 'node:assert/strict'
import {evaluateQuestion, isCorrectAnswer, loadQuestions} from '../src/utils/questions.mjs'

test('evaluates supported questions and preserves floor division', () => {
  for (const [question, answer] of [['9 plus 6', 15], ['2 minus 7', -5], ['3 times 4', 12], [' 8 divided_by 3 ', 2]]) {
    assert.equal(evaluateQuestion(question), answer)
  }
})

test('rejects malformed questions and division by zero', () => {
  for (const question of ['', 'hello', '9 divided_by 0', '12 plus 1', null]) {
    assert.equal(evaluateQuestion(question), null)
  }
})

test('blank answers never receive credit for zero', () => {
  assert.equal(isCorrectAnswer('', 0), false)
  assert.equal(isCorrectAnswer('  ', 0), false)
  assert.equal(isCorrectAnswer('0', 0), true)
  assert.equal(isCorrectAnswer('5', null), false)
})

test('missing or malformed stored questions are safe to render', () => {
  assert.deepEqual(loadQuestions(null), [])
  assert.deepEqual(loadQuestions('{'), [])
  assert.deepEqual(loadQuestions('{}'), [])
  assert.deepEqual(loadQuestions('[null,{"id":"a","Question":"1 plus 2"}]'), [{id:'a', Question:'1 plus 2'}])
})
