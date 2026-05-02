import { useState } from 'react'
import { useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let buttonRef = useRef("Почати");
  let [backgroundColor, setBackgroundColor] = useState("white");
  let [click,setClick] = useState(null);

  const hendleClick = () => {
    console.log("Зачекай");
        let randomTime = Math.round(Math.random(2)*(3))
    setTimeout(() => {
      console.log("Тисни!!!")
      setClick(true);

    }, 1000*randomTime);
  } 

  const hendleDark = () => {
    setBackgroundColor("black");
    console.log(backgroundColor);
  }

  const hendleWhite = () => {
    setBackgroundColor("white");
    console.log(backgroundColor);
  }

        let countMileSeconds = 0
        if(click === true){
      setInterval(() => {
        countMileSeconds +=1
        
      }, 1);
    }


    

  return (
    <div className="container" style={{backgroundColor: `${backgroundColor}`}}>
      <header>
      <button className='doDark' onClick={hendleDark}>Dark</button>
      <button className='doWhite' onClick={hendleWhite}>White</button>
    </header>
    <button onClick={hendleClick}>{buttonRef.current}</button>
    {!click==false&&(
      <button onClick={()=>{
        setClick(false)
        alert(`Ти натиснув за ${countMileSeconds*10} мілесекунд`)
        countMileSeconds = 0
        stop();
      }}>Тисни</button>
    )}
    </div>
  )
}

export default App
