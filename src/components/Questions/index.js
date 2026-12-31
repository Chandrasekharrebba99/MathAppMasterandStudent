import {AiFillDelete} from 'react-icons/ai'
import {evaluateQuestion} from '../../utils/questions.mjs'
import './index.css'

const Questions = ({arr, onChange, onClickSave, onClickDelete}) => {
  const {id, QuestionNo, Question, isSaved} = arr
  const invalid = Question.trim() !== '' && evaluateQuestion(Question) === null
  return (
    <div className="QuestionInnerBox">
      <label htmlFor={id}>Q.no: {QuestionNo}</label>
      <input id={id} type="text" className="w3-input w3-border" placeholder="9 plus 6"
        value={Question} onChange={event => onChange(id, event.target.value)} aria-invalid={invalid} />
      <button type="button" className="w3-btns" disabled={evaluateQuestion(Question) === null}
        onClick={() => onClickSave(id)}>{isSaved ? 'Saved' : 'Save'}</button>
      <button type="button" className="btnDelete" aria-label="Delete question"
        onClick={() => onClickDelete(id)}><AiFillDelete className="Deleteicon" /></button>
      {invalid && <p role="alert">Use two digits and plus, minus, times or divided_by. Division by zero is invalid.</p>}
    </div>
  )
}
export default Questions
