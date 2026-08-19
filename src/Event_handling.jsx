import React,{useState} from 'react'


const Event_handling = () => {
  const[text,setText]=useState("");
  const[alert_func,setAlert]=useState("");

  const handleChange=()=>
  {
    setText("🔄️ click hua 🧗‍♀️");
  }

  const alert_handle=()=>
  {
    alert("acha hua🤘🤘")
  }

  return (
    <>
    <ol>
<h1>---------- Event handling Practicing -------------</h1>
<li>
   Responding to user actions — like clicks, typing, form submissions, mouse movements, key presses, etc
</li>
    </ol>
    
    <button onClick={handleChange}>try me </button>
    <br/>

    <button style={{color:'purple',backgroundColor:'yellow',border:'2px solid black',margin:'2px'
      ,padding:'5px'
    }} onClick={alert_handle}>Click me too😡😡

    </button>
    </>
  )
}

export default Event_handling