import React,{useState} from 'react'

const Counter_usestate = () => {
const[count,setCount]=useState(1);
  
  return (
    <>
    <div>Counter_usestate</div>
<div>
    <h1>counter ka issue is </h1>
    <h2>counter is :- {count}</h2>
    <button onClick={() =>setCount(count*10)}>Multiply</button>
    </div>
</>
  );
};

export default Counter_usestate;