import test from 'node:test'
import assert from 'node:assert/strict'
import {updateDraft, saveDraft, canPublish} from '../src/utils/drafts.mjs'
test('requires every question to be valid and saved', () => {
  let questions = [{id:'a', Question:'9 plus 6', isSaved:false}]
  assert.equal(canPublish(questions), false)
  questions = saveDraft(questions, 'a')
  assert.equal(canPublish(questions), true)
  questions = updateDraft(questions, 'a', '9 divided_by 0')
  assert.equal(canPublish(saveDraft(questions, 'a')), false)
  assert.equal(canPublish([]), false)
})
