import React, { useState } from 'react'

const Conditional_render = () => {
  const[logged_in,setLogged_in]=useState(false);
  
  return (
    <div>

    
    <p>---------------------------------------------------------------------</p>
    <ul>
      What is Conditional_rendering
    <li>This allows the user to show or hides things based on the conditions, user input and state changes</li>
    <li> We can achieve this through (if statement) , (ternary operator) and (&& operator) </li>
    <li> See agar user login he to show them dashboard or else tell me do the login first</li>
    </ul>

    <h1>WELCOME TO MY FORM AB HOGA POSTMARTUM</h1>
    {logged_in ? (<p>hello ye mera page he 💐💐💐💐💐</p>):
    (<p>bhai login karle 🥺🙇‍♀️🙇‍♀️🙇‍♀️🙇🙏</p>)
    }

    

    <button onClick={()=>setLogged_in(!logged_in)}>
      {logged_in ? "LOGOUT" :"SIGN IN "}
    </button>

    
    </div>


  )
}

export default Conditional_render