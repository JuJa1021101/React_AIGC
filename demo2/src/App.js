import {useState} from 'react'
import './App.css'
function Counter() {
  const [count,setCount] = useState(0)

  return(
    <div className='container'>
      <h1>计数器:{count}</h1>
      <button onClick={() => setCount(count+1)} className='bt1'>+</button>
      <button onClick={() => setCount(count -1)} className='bt2'>-</button>
    </div>
  )
}

export default Counter;
