import React ,{useState} from 'react'

const Usestate_prac = () => {
  //define the state in parent component
  const[message,setMessage]=useState('');
  const[query,setQuery]=useState('');


  return (
    <>
    <h1>============= Usestate & State Lifting practice ============== </h1>
    <h3>what is state lifting?</h3>
      <p>Moving state from child component to common parent componentand the reason behind doing this is to share the state between common components and we do this by storing the state in parent and passing it down the props</p>
    <h3>Eg is how we are writing the articles on notion or medium and waha par preview hota he , jo bhi humlog likh rahe he wo dikhta he </h3>
<br>
</br>
{
/*create the components using state lifting*/
}
<MessageInput message={message} setMessage={setMessage}/>
<MessagePreview message={message}/>

<MessageQueryInput query={query} setQuery={setQuery}/>
<MessageOutput query={query}/>
 
    </>
  );
};

//the one which is updating the parent state
function MessageInput({message,setMessage})
{
  return(
    <div>
      <input type="text" placeholder='type the message here ....'
      value={message} onChange={(e) =>setMessage(e.target.value)}></input>
    </div>
  )
}

function MessageQueryInput({query,setQuery})
{
  return(
    <div>
      <input type="number" placeholder='ur number ..... ' value={query} onChange={(e) => setQuery(e.target.value)}>
      </input>
    </div>
  )
}
//child for displaying the content
function MessagePreview({message})
{
  return (
    <div>
      <p>PREVIEW WINDOW ........ </p>
      <p>{message}</p>
    </div>
  )
}
function MessageOutput({query})
{
  return(
    <div>
      <p>
      check Here</p>
      <h5>{query}</h5>
    </div>
  )
}


export default Usestate_prac;