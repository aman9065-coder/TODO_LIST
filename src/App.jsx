
import { nanoid } from "nanoid"
import { useState } from "react"
import Create from "./component/Create"
import Read from "./component/Read"
const App = () => {
   const [arr, setarr] = useState( [
    { id:1 , task:"Study",isCompleted:false},
  ])






  return (
    <div>
      <Create arr={arr} setarr={setarr}/>
            <hr />
      <Read arr={arr} setarr={setarr}/>      
    
    </div>
  )
}

export default App
