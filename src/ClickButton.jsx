//learn more about useState
function ClickButton(){


  return(<button className="clickbutton" onClick={()=> handleClick("sheetal")}>click me smile emoji</button>
);
}
export default ClickButton


/*
first ye try kiya tha 

let count=0;

  const handleClick=(name)=>
    {
      if(count<3)
      {
        count++;
        console.log(`${name} u just clicked me ${count} times!!! why u mutthu swamy`);

      }
      else{
        console.log(`${name}stop clicking me`);
      }
    };
*/