import React,{useState} from 'react';
function MyComponent5()
{
  const[cars,setCars]=useState([]);
  const[carYear,setCarYear]=useState(new Date().getFullYear());
  const[carMake,setCarMake]=useState("");
  const[carModel,setCarModel]=useState("");

  function handleAddCar(index)
  {
    const newCar={year:carYear,make:carMake,model:carModel};
    setCars(c=>[...c,newCar]);
    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");
  }
  function handleRemoveCar(event)
  {
    setCars((c) => c.filter((_,i)=>i!==index));
  }
  function handleYearChange(event)
  {
    setCarYear(event.target.value);
  }
  function handleMakeChange(event)
  {
    setCarMake(event.target.value);
  }
  function handleModelChange(event)
  {
    
    setCarModel(event.target.value);
  }
  return (
  <div>
<h1>my cars</h1>
<ul>
{cars.map((car,index)=>
<li key ={index} onClick={handleRemoveCar(index)}>
{car.year}{car.make}{car.model}
</li>)}
</ul>
<input type="number" value={carYear} onChange={handleYearChange}/><br/>
<input type="text" placeholder="make" value={carMake} onChange={handleMakeChange}/><br/>
<input type="text" placeholder="Model" value={carModel} onChange={handleModelChange}/><br/>
<button onClick={handleAddCar} >Submit</button>
  </div>
  );
}
export default MyComponent5