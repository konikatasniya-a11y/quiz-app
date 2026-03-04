import React, { useRef, useState } from "react";
import "./Quiz.css";
import { QUESTION_SETS } from "../assets/questions"; // ✅ named export

export default function Quiz() {
  const topicNames = Object.keys(QUESTION_SETS); // ✅ correct variable name

  const [topic, setTopic] = useState(topicNames[0]);
  const data = QUESTION_SETS[topic];

  const [index, setIndex] = useState(0);
  const question = data[index]; // ✅ no question state needed

  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);

  const option_array = [Option1, Option2, Option3, Option4];

  const clearOptions = () => {
    option_array.forEach((option) => {
      option.current?.classList.remove("Incorrect");
      option.current?.classList.remove("Correct");
    });
  };

  const checkAns = (e, ans) => {
    if (lock === true) return;

    if (question.ans === ans) {
      e.target.classList.add("Correct");
      setScore((prev) => prev + 1);
    } else {
      e.target.classList.add("Incorrect");
      option_array[question.ans - 1].current?.classList.add("Correct");
    }

    setLock(true);
  };

  const next = () => {
    if (lock === false) return;

    // last question
    if (index === data.length - 1) {
      setResult(true);
      return;
    }

    clearOptions();
    setIndex((prev) => prev + 1); // ✅ safe update
    setLock(false);
  };

  const reset = () => {
    clearOptions();
    setIndex(0);
    setResult(false);
    setScore(0);
    setLock(false);
  };

  const changeTopic = (newTopic) => {
    setTopic(newTopic);
    reset(); // ✅ use your reset
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      {/* Topic Picker */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        {topicNames.map((name) => (
          <button
            key={name}
            onClick={() => changeTopic(name)}
            className={name === topic ? "topic-btn active" : "topic-btn"}
          >
            {name}
          </button>
        ))}
      </div>

      {!result ? (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>

          <ul>
            <li ref={Option1} onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
            <li ref={Option2} onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
            <li ref={Option3} onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
            <li ref={Option4} onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
          </ul>

          <button className="btn btn-outline-primary" onClick={next}>
            Next
          </button>

          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      ) : (
        <>
       
          <h3 className="score text-center">
            <b>Congratulations!</b> 
            <br></br>
            You Scored {score} out of {data.length}
              </h3>
          
        
          <button className="btn btn-outline-primary" onClick={reset}>
            Play Again
          </button>
        </>
      )}
    </div>
  );
}