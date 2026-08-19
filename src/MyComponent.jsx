import React,{useState} from 'react';
function MyComponent()
{
  const[name,setName]=useState();
  const[plus,setPlus]=useState(0);
  const[minus,setMinus]=useState(10);
  const[mult,setMult]=useState(20);
  const[divide,setDivide]=useState(30);
  const[isEmployed,setEmployes]=useState(false);



  const updateName=()=>{
    setName("dhanashree");
  }

  const updatePlus=()=>
  {
    setPlus(plus+2);
  }
  const updateMinus=()=>{
    setMinus(minus-2);
  }
  const updateMult=()=>
  {
    setMult(mult*2);
  }
  const updateDivide=()=>{
    setDivide(divide/2);
  }

  const toggleEmployeeStatus=()=>
  {
    setEmployes(!isEmployed);
  }
  return(

    <div>

      <p>Name:- {name}</p>
      <button onClick={updateName}>Set Name</button>
      

      <h1>plus = {plus}</h1>
      <button className='plus' onClick={updatePlus}>PLUS + 2 </button>



      <button onClick={updateMinus}>minus from 10</button>
      <h2>minus={minus}</h2>
      <br></br>

<button onClick={updateMult}>multiply with 2</button>
<h3>multiply = {mult} </h3>

<p>divide={divide}</p>
<button onClick={updateDivide}>Divide with 2</button>

<h3>status={isEmployed ? "yes":"NO"}</h3>
<button onClick={toggleEmployeeStatus}>check the status</button>
    </div>
    
  );
}
export default MyComponent