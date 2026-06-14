import { toast } from "react-toastify";
import style from "./Read.module.css";
import { useContext } from "react";
import { todocontext } from "../Wrapper";

const Read = () => {
  const [arr, setarr] = useContext(todocontext)


  const s = useContext(todocontext);
  // console.log(s)



  
 
  const DeleteHandler = (id) => {
    // console.log("delete");
    // console.log(id);
    const filterarr = arr.filter((ele) => {
      return ele.id != id;
    });
    setarr(filterarr);
    toast.error("Todo deleted!")
  };
  const arrrender = arr.map((ele) => {
    return (
      <li key={ele.id} className="w-[100%]  bg-gray-900 mb-2 p-2 rounded-md flex justify-between items-center">
        {ele.task} {" "}
        <button
        
        className="text-xs hover:cursor-pointer text-pink-400"
          onClick={() => {
            DeleteHandler(ele.id);
          }}
        >
          Delete
        </button>
      </li>
    );
  });
  return (
    <div className="w-[50%] border-none p-5 overflow-hidden">
      <h1 className="text-4xl font-thin text-pink-400 mb-4">Pending Todos</h1>
      <ol className="w-[100%] overflow-auto">{arrrender}</ol>
    </div>
  );
};

export default Read;
