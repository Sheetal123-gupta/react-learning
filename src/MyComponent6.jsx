import react, { useState } from 'react'
import { useEffect } from 'react';
function MyComponent6()
{
const[count,setCount]=useState(0);
const[color,setColor]=useState("red");

useEffect(()=>{
  document.title=`Count : ${count} ${color}`;
},[count,color]);
function addCount()
{
  setCount(c=>c+1);
}
function subtractCount()
{
  setCount(c=>c-1);
}
function changeColor()
{
  setColor(c=>c==="red" ?"red":"green")
}
return(
  <>
  <h1>Count :- {count}</h1>
  <button onClick={addCount}>Addition</button>
  <button onClick={subtractCount}>Subtract</button>
  <button onClick={changeColor}>Change the color</button>
  </>
);
}
export default MyComponent6