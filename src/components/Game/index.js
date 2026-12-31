import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import Questions from '../Questions'
import {updateDraft, saveDraft, canPublish} from '../../utils/drafts.mjs'
import './index.css'

class Game extends Component {
  state = {isPosted: false, nextNumber: 1, questions: []}

  addQuestion = () => {
    this.setState(({nextNumber, questions}) => ({
      questions: [...questions, {id: uuidv4(), QuestionNo: nextNumber, Question: '', isSaved: false}],
      nextNumber: nextNumber + 1, isPosted: false,
    }))
  }

  changeQuestion = (id, text) => {
    this.setState(({questions}) => ({questions: updateDraft(questions, id, text), isPosted: false}))
  }

  saveQuestion = id => {
    this.setState(({questions}) => ({questions: saveDraft(questions, id), isPosted: false}))
  }

  deleteQuestion = id => {
    this.setState(({questions}) => ({questions: questions.filter(q => q.id !== id), isPosted: false}))
  }

  postQuestions = () => {
    const {questions} = this.state
    if (!canPublish(questions)) return
    localStorage.setItem('myQuestions', JSON.stringify(questions))
    this.setState({isPosted: true})
  }

  render() {
    const {questions, isPosted} = this.state
    return (
      <div className="GameTopCont">
        <h1>Post Your Questions Here</h1>
        <div className="QuestionBox">
          <div className="Question">
            {questions.map(question => (
              <Questions key={question.id} arr={question} onChange={this.changeQuestion}
                onClickSave={this.saveQuestion} onClickDelete={this.deleteQuestion} />
            ))}
          </div>
          <button type="button" className="w3-button w3-circle w3-black" onClick={this.addQuestion}
            aria-label="Add question">+</button>
        </div>
        <button className="w3-button w3-blue" type="button" disabled={!canPublish(questions)}
          onClick={this.postQuestions}>{isPosted ? 'Successfully Posted' : 'Post'}</button>
      </div>
    )
  }
}
export default Game
