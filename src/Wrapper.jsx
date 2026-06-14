import { createContext } from "react"
import { useState } from "react";


export const todocontext = createContext(null);

const Wrapper = (props) => {
    // console.log(props.children)
  // return props.App

     const [arr, setarr] = useState( [
    { id:1 , task:"Study",isCompleted:false},
  ])

  
  return(
  <todocontext.Provider value={[arr, setarr]} > 
    {props.children}

  </todocontext.Provider>
  );


}

export default Wrapper
