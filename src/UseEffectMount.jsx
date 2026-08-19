import React, { useEffect,useState } from 'react'

const UseEffectMount = () => {
  const[text,setText]=useState("Mounting ....... ")

  useEffect(
    ()=>{
      console.log("🆗component got clicked acha");
      setText("Component got clicked ,..... ")
    },[]);

  return (
    <>
<h1>Hooks allow functions to have access to state and other React features without using classes. </h1>
  <ul>
    <li>Hooks can only be called inside React function components.
Hooks can only be called at the top level of a component.
Hooks cannot be conditional</li>
<li>useState	Manages component state (data that changes)	Counters, toggles, forms</li>

<li>useEffect	Runs side effects (after render)	API calls, event listeners React </li>

<li>useContext	Accesses global data (context)	Theme, user data, settings</li>

<li>useRef	References DOM elements or stores values that persist without re-render	Focusing inputs, storing previous values </li>

<li>useReducer	Manages complex state logic	Multiple related states (like Redux) </li>
<li>
useMemo	Memoizes values (optimization)	Expensive calculations</li>

<li>useCallback	Memoizes functions	Prevents unnecessary re-renders
</li>

  </ul>

    <h3>USE EFFECT using mount{text}</h3>
    </>
  );
};

export default UseEffectMount;