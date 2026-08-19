import Header from "./Header.jsx"
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Button from "./Button.jsx";
import Block from "./Block/Block.jsx";
import Student from "./Student.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";
import ClickButton from "./ClickButton.jsx";
import MyComponent  from "./MyComponent.jsx";
import Counter from "./Counter.jsx";
import MyComponent2 from "./MyComponent2.jsx";
import ColorPicker from "./ColorPicker.jsx";
import MyComponent3 from "./MyComponent3.jsx";
import MyComponent4 from "./MyComponent4.jsx";
import MyComponent5 from "./MyComponent5.jsx";
import MyComponent6 from "./MyComponent6.jsx";
import ComponentA from "./ComponentA.jsx";

import NetflixSeries from "./NetflixSeries.jsx";

import Trial from "./Trial.jsx";
import Counter_usestate from "./Counter_usestate.jsx";
import Usestate_prac from "./Usestate_prac.jsx";
import Conditional_render from "./Conditional_render.jsx";
import Event_handling from "./Event_handling.jsx";
import UseEffectMount from "./UseEffectMount.jsx";
import Main from "./redux-pract/Main.jsx";

function App()
{
/*
const emp=[{id: 10,name:"sheetal"}, {id: 12,name:"shashi"}];
  return (<List items={emp} category="Empl")
*/
return(
  <>
  /*
  <Header/>
  <Food/>
  <Card/>
  <Card/>
  <Card/>
  <Button/> 
  <Block/>
  
  <ClickButton/>
  
  <MyComponent/>
  
  <Footer/>

  <Student name="sheetal" age={21} isStudent={true}/>
  <Student age={28} name="shubham" isStudent={false}/>
  <Student isStudent={false} name="shashi" age={19}/>
  
  <UserGreeting isLoggedIn={false} username="Sheetal" age={25}/>

  <List/>

  <Counter/>
  <MyComponent2/>
  <ColorPicker/>
  <MyComponent3/>
  <MyComponent4/>
  <MyComponent5/>
  <MyComponent6/>

  
  <NetflixSeries/>

  <div>
    <h2>use of props is </h2>
    <Trial name="Roshan amar Singh"/>
  </div> 
  <Counter_usestate/>
  <Usestate_prac/>
  <Conditional_render/>
  <Event_handling/>
  <UseEffectMount/>

  <Main/>
  </>
  
  
);


}
export default App
