
import { nanoid } from "nanoid"
import { useState } from "react"
const App = () => {
   const [arr, setarr] = useState( [
    { id:1 , task:"Study",isCompleted:false},
  ])

  const arrrender = arr.map((ele)=>{
    return <li key={ele.id}>{ele.task}</li>
  })
  const [task, settask] = useState("")

  let submitHandler = (e)=>{
    e.preventDefault();
    let newobj = {
      id:nanoid(),
      task:task,
      isCompleted:false
    }
    let copy = [...arr]
    copy.push(newobj)
    setarr(copy)
    settask("")
  }

  return (
    <div>
      <h1>Create Task</h1>
      <form onSubmit={submitHandler}>
        <input 
        onChange={(e)=>{settask(e.target.value)}}
        value={task}
        type="text" placeholder="task"/>
        <br /><br />
        <button>Create todo</button>

        <hr />

        <ol>{arrrender}</ol>
      </form>
    </div>
  )
}

export default App
