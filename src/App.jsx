
import { nanoid } from "nanoid"
import { useState } from "react"
import Create from "./component/Create"
import Read from "./component/Read"
const App = () => {







  return (
    <div className="w-screen h-screen bg-gray-800 text-white flex p-10">
      <Create/>
          
      <Read />      
    
    </div>
  )
}

export default App
