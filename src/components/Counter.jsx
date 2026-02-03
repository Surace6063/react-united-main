import { useState } from 'react'
import './Counter.css'

const Counter = () => {
    // useState -> react hooks that lets you add state (data that can change) in a component, re-render ui when state change
    // count -> current value
    // setCount -> function to update the value
    // 0 -> initial value of the state
    const [count,setCount] = useState(0)
    const [username,setUsername] = useState("John")
    const [on,setOn] = useState(false)


    // function to add
    const add = () => setCount(count + 1)
    
    // function to subtract
    const subtract = () => {
        setCount(count - 1)
    }

    const reset = () => {
        setCount(0)
    }

    const incrementByValue = (value) => {
        setCount(count + value)
    }

  return (
    <div className="box">
        <p className="result">{count}</p>

        <div className="btn-list">
            <button onClick={() => setCount(count + 1)}>add</button>
            <button onClick={subtract}>subtract</button>
            <button onClick={reset}>reset</button>
            <button onClick={()=>incrementByValue(10)}>
                increment by value
            </button>
        </div>
       
       <hr />
        <div>
            <p>The username is {username}.</p>
            <button onClick={()=>setUsername('Alice')}>
                change username
            </button>
        </div>

        <br />
        <hr />
        <div>
            {
                on ? <p>Switch is on.</p> : <p>Switch is off.</p>
            }
            <button onClick={()=>setOn(!on)}>toogle switch</button>
        </div>
    </div>
  )
}
export default Counter