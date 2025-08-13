

const Read = (props) => {
     const arr = props.arr;
    const setarr = props.setarr
      const arrrender = arr.map((ele)=>{
    return <li key={ele.id} style={{color:"green"}}>{ele.task}</li>
  })
  return (
    <div>
          <ol>{arrrender}</ol>
    </div>
  )
}

export default Read