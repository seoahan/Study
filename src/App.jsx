import { useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function formatMiliseconds(ms) {
  const minutes = Math.floor(ms / 60000); // Get whole minutes
  const seconds = Math.floor((ms % 60000) / 1000); // Get remaining seconds
  
  // Pad with a leading zero if seconds is less than 10
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};



function Pomodoro() {
  const POMODORO_MILISECONDS = 1500000;
  const initTime = new Date().toLocaleString();
  const [currentTime, setCurrentTime] = useState(initTime);
  const [pomodoroCount, setPomodoroCount] = useState(0);
  
  const [pomodoroBreak, setPomodoroBreak] = useState(300000); //5 minutes

  const [pomodoroStart, setPomodoroStart] = useState(0);
  const [pomodoroRemaining, setPomodoroRemaining] = useState(POMODORO_MILISECONDS);
  const [pomodoroElapsed, setPomodoroElapsed] = useState(0);

  const [timerActive, setTimerActive] = useState(false);

  function getCurrentTime() {
    const currentTimeId = setInterval(
        () => {
          fetch('/api/time').then(
            res => res.json()
            ).then(
              data => {setCurrentTime(new Date(data.time * 1000).toLocaleString());}
            )
        }, 1000);
        
    return () => clearInterval(currentTimeId);
  };

  function reset() {
    setPomodoroElapsed(0);
    setPomodoroRemaining(POMODORO_MILISECONDS);
    setTimerActive(false);
  }


  function clickTimer(pausedDate) {
    setPomodoroElapsed(pausedDate-pomodoroStart)
    setTimerActive(!timerActive);
    setPomodoroStart(new Date());
  };

  function startTimer(){
    if (!timerActive) {
      console.log("TIMER PAUSED");
      return;
    }
    const timerId = setInterval(
      () => {
        setPomodoroRemaining(pomodoroRemaining - (new Date() - pomodoroStart));
        setPomodoroElapsed(new Date() - pomodoroStart);
        if (new Date() - pomodoroStart >= POMODORO_MILISECONDS) {
          
          setPomodoroCount(pomodoroCount + 1);
          setPomodoroElapsed(0);
          setPomodoroRemaining(POMODORO_MILISECONDS);
          setTimerActive(false);
          return () => {
            clearInterval(timerId);
          };
          
        }
      },100);
    return () => {
      clearInterval(timerId);
    };
  };


  useEffect(getCurrentTime,[]);

  useEffect(startTimer, [timerActive])


  return (
    <>
      <section id="center">
        <div> {currentTime} </div>
        <div>
          <h1>Pomodoro Timer {timerActive}</h1>
        </div>

        <div>
          <h2> {formatMiliseconds(pomodoroRemaining)} </h2>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => {clickTimer(new Date())}}
          >
          Start/Stop
        </button>
          <button
          type="button"
          className="counter"
          onClick={reset}
          >
          Reset
        </button>
        
        <p>You have completed {pomodoroCount} Pomodoros. </p>
      </section>

    </>
  )
}

export default Pomodoro
