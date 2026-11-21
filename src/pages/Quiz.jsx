import { useState } from "react";
import { Header } from "../components/Header";
import asksData from "./../data/asks.json";
import "./../styles/Quiz.css";

export const Quiz = () => {
  const [points, setPoints] = useState(0);
  const [askNumber, setAskNumber] = useState(0);
  const [tof, setTof] = useState(null);
  const [dissabled, setDissabled] = useState(false);

  function userChoice(index) {
    if (index === asksData[askNumber].true) {
      setTof(true);
      setPoints((prev) => prev + 1);
    } else {
      setTof(false);
    }

    setDissabled(true);
  }

  return (
    <>
      <Header />
      <main>
        <div className="container">
        {askNumber !== 30 && (
          <div className="quiz">
            <div className="statistic">
              <h2 className="asks-counter">Питання {askNumber + 1} з 30</h2>
              <h2 className="points-counter">Бали: {points}</h2>
            </div>
            <div className="quiz-wrap">
              <h2 className="quiz-ask">{asksData[askNumber].ask}</h2>
              <div className="quiz-variants-wrap">
                {asksData[askNumber].options.map((askVariant, index) => (
                  <button
                    className="quiz-variant"
                    disabled={dissabled}
                    onClick={() => userChoice(index)}
                  >
                    {askVariant}
                  </button>
                ))}
              </div>
              {tof !== null && (
                <p className="fact">
                  {tof ? asksData[askNumber].fact : "Відповідь не вірна!"}
                </p>
              )}

              {tof !== null && (
                <button
                  className="nextBtn"
                  onClick={() => {
                    setAskNumber(askNumber + 1);
                    setDissabled(false);
                    setTof(null);
                  }}
                >
                  Next
                </button>
              )}
            </div>
          </div>
        )}
        {askNumber === 30 && (
          <div className="resulsts">
            <h2 className="result-text">Ваш результат</h2>
            <h1 className="result-value">{points} з 30</h1>
            <button
              onClick={() => {
                setAskNumber(0);
                setPoints(0);
              }}
              className="restart"
            >
              Почати заново
            </button>
          </div>
        )}
        </div>
      </main>
    </>
  );
};
