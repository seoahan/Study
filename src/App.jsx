import { useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function Pomodoro() {
  const initTime = new Date().toLocaleString();
  const [count, setCount] = useState(0)
  const [currentTime, setCurrentTime] = useState(initTime);

  function getCurrentTime() {
    const currentTimeId = setInterval(
        () => {
          fetch('/api/time').then(
            res => res.json()
            ).then(
              data => {setCurrentTime(new Date(data.time * 1000).toLocaleString());}
            )
        }, 1000)
        
        return () => clearInterval(currentTimeId);
  };

  useEffect(getCurrentTime,[])


  return (
    <>
      <section id="center">
        <div> {currentTime} </div>
        <div>
          <h1>Pomodoro Timer</h1>
        </div>
        
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

    </>
  )
}

export default Pomodoro
