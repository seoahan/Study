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
  const POMODORO_MILISECONDS = 15000;
  const BREAK_MILISECONDS = 30000;
  const initTime = new Date().toLocaleString();
  const [currentTime, setCurrentTime] = useState(initTime);
  const [pomodoroCount, setPomodoroCount] = useState(0);


  const [timerStart, setTimerStart] = useState(0);
  const [timerRemaining, setTimerRemaining] = useState(POMODORO_MILISECONDS);
  const [timerElapsed, setTimerElapsed] = useState(0);
  const [phase, setPhase] = useState("pomodoro");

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
    setTimerElapsed(0);
    setTimerRemaining(POMODORO_MILISECONDS);
    setTimerActive(false);
  }


  function clickTimer(pausedDate) {
    setTimerElapsed(pausedDate-timerStart)
    setTimerActive(!timerActive);
    setTimerStart(new Date());
  };

  function startTimer(){
    let timer_time = POMODORO_MILISECONDS;
    if (phase == "break") {
      timer_time = BREAK_MILISECONDS;
    }
  
    if (!timerActive) {
      console.log("TIMER PAUSED");
      return;
    }
    const timerId = setInterval(
      () => {
        setTimerRemaining(timerRemaining - (new Date() - timerStart));
        setTimerElapsed(new Date() - timerStart);
        if (new Date() - timerStart >= timer_time) {
          setTimerElapsed(0);
          
          if (phase == "pomodoro") {
            setPomodoroCount(pomodoroCount + 1);
            setTimerRemaining(BREAK_MILISECONDS);
            setPhase("break")
          }
          else{
            setTimerRemaining(POMODORO_MILISECONDS);
            setPhase("pomodoro")
          }
          //setTimerRemaining(timer_time);
          //setTimerActive(false);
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

  useEffect(startTimer, [timerActive, phase]);


  return (
    <>
      <section id="center">
        <div> {currentTime} </div>
        <div>
          <h1>Pomodoro Timer {timerActive}</h1>
        </div>

        <div>
          <h2> {formatMiliseconds(timerRemaining)} </h2>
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
