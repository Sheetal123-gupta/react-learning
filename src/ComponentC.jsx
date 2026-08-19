import ComponentD from "./ComponentD";
function ComponentC(props)
{
return(
  <div className="box">
    <h2>Component C</h2>
    <h3>{`Bye ${props.user}`}</h3>
  </div>
);
}
export default ComponentC