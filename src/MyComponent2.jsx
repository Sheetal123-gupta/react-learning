//this onchange u can try for name,number,textarea,select radio 
import React,{useState} from 'react'
function MyComponent2()
{
  const [name,setName]=useState("");
  const[payment,setPayment]=useState(" ");
  const[shipping,setShipping]=useState("");
  function handleNameChange(event)
  {
    setName(event.target.value);
  }

  function handlePaymentChange(event)
  {
    setPayment(event.target.value);
  }
  function handleShippingChange(event)
  {
    setShipping(event.target.value);
  }
  return (
    <div>
      <input value={name} onChange={handleNameChange}></input>
      <h3>Name:- {name}</h3>
      <hr></hr>

      <select value={payment} onChange={handlePaymentChange}>
        <option value=" ">Chhose ur payment option</option>
        <option>cash</option>
        <option>card</option>
        <option>daya ki loan</option>

      </select>
      <h5>the selected payment mode is :- {payment}</h5>

      <hr></hr>

      <label>
        <input type="radio" value="pick up" checked={shipping==="pick-up" }onChange={handleShippingChange}></input>pick up 
      </label>
<br/>
      <label>
        <input type="radio" value="Delivery" checked={shipping==="Delivery" }onChange={handleShippingChange}></input>Delivery 
      </label>
<p>Shipping : {shipping}</p>
    </div>
  );
}
export default MyComponent2