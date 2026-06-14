
import { nanoid } from "nanoid";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { todocontext } from "../Wrapper";
const Create = () => {

  const [arr, setarr] = useContext(todocontext)

    // const arr = props.arr;
    // const setarr = props.setarr
      // const [task, settask] = useState("")

      const{
        register,
        handleSubmit,
        reset,
        formState:{errors},

      }=useForm();
  let submitHandler = (data) => {
    
    data.isCompleted=false,
    data.id=nanoid();
    // console.log(data);
    let copy=[...arr];
    copy.push(data);
    setarr(copy);
    toast.success("Todo created!")
    reset();
 
    // let newobj = {
    //   id: nanoid(),
    //   task: task,
    //   isCompleted: false,
    // };
    // let copy = [...arr];
    // copy.push(newobj);
    // setarr(copy);
    // settask("");
  };
  // console.log(errors);
  return (
    <div className="w-[50%] border-none p-5">
      <h1 className="text-4xl font-thin mb-2">Set <span className="text-red-400">Remainder</span> for tasks</h1>
      <form onSubmit={handleSubmit(submitHandler)}>
        <input
        className="text-base border-b w-[100%] p-1 font-medium focus:outline-none"
          // // // onChange={(e) => {
          // // //   settask(e.target.value);
          // // }}
          // value={task}
          {...register("task",{required:"task can not be empty"})}
          type="text"
          placeholder="Add your task"
        />
        {/* {errors && errors.task && errors.task.message && (
          <small>{errors.task.message}</small>
        )} */}
        <small className="font-thin text-red-400">{errors?.task?.message}</small>
        
        <br />
        <br />
        <button className="border rounded-md px-4 py-1 hover:cursor-pointer">Create todo</button>
      </form>
    </div>
  );
};

export default Create;
