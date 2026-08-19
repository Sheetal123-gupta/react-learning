import React,{useState} from 'react';

function ColorPicker()
{
const [color,setColor]=useState("#ffffff");
function handleColorChange(event)
{
  setColor(event.target.value);
}
  return(
<div className='color-picker-container'>
  <h1>color Picker</h1>

  <div className="color-display">
    <p>Selected color(ye color code yaha update nahi ho raha he kisi wajah se check later) :{color} </p>
    </div>
    <label>Select a Color :-</label>
    <input type="color" value={color} onChange={handleColorChange}/>
  </div>



  );
}
export default ColorPicker