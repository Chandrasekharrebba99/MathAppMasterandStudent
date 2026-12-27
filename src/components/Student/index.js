import {Component} from 'react'
import {gsap} from 'gsap'
import Header from '../Header'
import Footer from '../Footer'
import StudentQuestions from '../StudentQs'
import './index.css'

import {evaluateQuestion, isCorrectAnswer, loadQuestions} from '../../utils/questions.mjs'

class Student extends Component {
  state = {QuestionsList: loadQuestions(localStorage.getItem('myQuestions')), TotalCorrect1: 0, TotalQs: 0}

  componentDidMount() {
    this.animationSidenav()
  }

  animationSidenav = () => {
    gsap.from('.MasterCont', {duration: 1, x: -500})
    gsap.to('.MasterCont', {duration: 1, x: 0})
  }

  onSubmitAns = () => {
    const {QuestionsList} = this.state
    let Correct = 0
    let TotalQs1 = 0
    const newData = QuestionsList.map(obj => {
      const el = document.getElementById(obj.id)
      const ans = el.value
      console.log(obj.Question)

      const QuestionName = evaluateQuestion(obj.Question)
      const status = isCorrectAnswer(ans, QuestionName) ? 'correct' : 'wrong'
      if (status === 'correct') {
        Correct += 1
      }
      TotalQs1 += 1

      return {...obj, Answer: ans, currectAns: QuestionName, Status: status}
    })
    localStorage.setItem('TotalMarks', Correct)
    this.setState({
      QuestionsList: newData,
      TotalCorrect1: Correct,
      TotalQs: TotalQs1,
    })

    console.log(newData)
  }

  render() {
    const {QuestionsList, TotalCorrect1, TotalQs} = this.state
    const MasterName = localStorage.getItem('MasterName')
    console.log(TotalCorrect1)

    return (
      <div className="">
        <Header />
        <div className="StudentView">
          <div className="MasterCont">
            <h3>Exam conducted by {MasterName}</h3>
            <img
              className="ImageMAster"
              alt="Dv"
              src="https://ik.imagekit.io/xycwnyusl/pngwing.com__1_.png?ik-sdk-version=javascript-1.4.3&updatedAt=1678362332429"
            />
            <h4>More Math More Fun +-/*</h4>
          </div>
          <div className="QuestionConttop">
            <h1>Exam Sheet</h1>
            <div className="QuestionCont">
              <h1>Answer All the Questions</h1>
              {QuestionsList.length === 0 && <p>No questions have been posted yet.</p>}
              {QuestionsList.map(Arr => (
                <StudentQuestions Arr={Arr} key={Arr.id} />
              ))}
            </div>
            <div className="MarksCont">
              <button
                type="button"
                className="w3-button w3-blue"
                onClick={this.onSubmitAns}
                disabled={QuestionsList.length === 0}
              >
                Submit
              </button>
              <h1>
                Total Marks:
                {TotalQs > 0 && `${TotalCorrect1} / ${TotalQs}`}
              </h1>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    )
  }
}

export default Student
