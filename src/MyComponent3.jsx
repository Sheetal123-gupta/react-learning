import { useState } from "react"

function MyComponent3()
{
  const[car,setCar]=useState({year:2025,
                              make:"mustang",
                            model:"sheetal"});
  function handleYearChange(event)
  {
    setCar(c=>({...car,year:event.target.value}));

  }
  function handleMakeChange(event)
  {
    setCar(c=>({...car,make:event.target.value}));
  }
  function handleModelChange(event)
  {
    setCar(c=>({...car,model:event.target.value}));
  }
  return(
    <div>
      <hr></hr>
      <p>your favourite car is :{car.year} {car.make} {car.model}</p>
      <input type="number" placeholder= "year"value={car.year} onChange={handleYearChange}/>
      <input type="text" placeholder="make" value={car.make} onChange={handleMakeChange}/>
      <input type="text" placeholder="" value={car.model} onChange={handleModelChange}/>
    </div>
  );
                            
}
export default MyComponent3