// useState -a react hook that alows the cxcreation of a stateful variable ans a setter function to update its value in the virtual dom.


import React, {useState} from 'react';
function Counter()
{
  const[count,setCount]=useState(0);
  const increment=()=>
  {
    setCount(count+1);
    //setCount(c=>c+1); ye upar wale step ke jagah aisa bhi kar sakte he aisa he 
    
  }
  const decrement=()=>
  {
    setCount(count-1);
  }
  const reset=()=>
  {
    setCount(0);
  }
  return(
    <div className='counter-container'>
      <h2 className='h2count'>{count}</h2>
      <button className='button-inc' onClick={increment}>increment</button>
      <button className='button-inc' onClick={decrement}>decrement</button>
      <button className='button-inc' onClick={reset}>reset</button>
    </div>
  );
}
export default Counter