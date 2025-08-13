import { useState } from "react";
import { nanoid } from "nanoid";
const Create = (props) => {

    const arr = props.arr;
    const setarr = props.setarr
      const [task, settask] = useState("")
  let submitHandler = (e) => {
    e.preventDefault();
    let newobj = {
      id: nanoid(),
      task: task,
      isCompleted: false,
    };
    let copy = [...arr];
    copy.push(newobj);
    setarr(copy);
    settask("");
  };
  return (
    <div>
      <h1 style={{color:"green"}}>Create Task</h1>
      <form onSubmit={submitHandler}>
        <input
          onChange={(e) => {
            settask(e.target.value);
          }}
          value={task}
          type="text"
          placeholder="task"
        />
        <br />
        <br />
        <button>Create todo</button>
      </form>
    </div>
  );
};

export default Create;
