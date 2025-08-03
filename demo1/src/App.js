import {useState} from 'react'
// function App() {
//   const [count,setCount] = useState(0)

//   return (
//     <div>
//       <h1>计数器:{count}</h1>
//       <button onClick={() => setCount(count+1)}>+</button>
//       <button onClick={() => setCount(count > 0 ? count - 1:0) }>-</button>
//     </div>
//   )
// }//计数器


// function App(){
//   const [inputValue,setInputValue] = useState('');
  
//   const handleSumit = (e) => {
//     e.preventDefault();
//     console.log('用户输入',inputValue);
//     setInputValue('')
    
//   }
  
//   return (
//     <form onSubmit={handleSumit}>
//       <input 
//         type='text'
//         value={inputValue}
//         onChange={(e) => setInputValue(e.target.value)}
//         placeholder='请输入内容'></input>
//         <button type='submit'>提交</button>
//     </form>
//   )
// }//受控组件



function App(){
  const [task,setTask] = useState('');
  const [tasks,setTasks] = useState([])

  const addTask = () =>{
    if(task.trim() === '') return;
    setTasks([...tasks,task])
    setTask('')
  }

  const deleteTask = (index) =>{
    setTasks(tasks.filter((_,i) => i !== index));
  }
  return(
    <div>
      <h1>Todo List</h1>
      <input
        type='text'
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder='请输入任务'/>
      <button onClick={addTask}>添加任务</button>

      <ul>
        {tasks.map((t,index) =>(
          <li key={index}>
            {t} <button onClick={() => deleteTask(index)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;

