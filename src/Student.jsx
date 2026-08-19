// props are read only properties that are shared among components 
// A parent component can send data to child components
function Student(props)
{
  return(
    <div className="student">
      <p>Name: {props.name}</p>
      <p>Age:{props.age}</p>
      <p>Student:{props.isStudent ? "yes" :"No"}</p>
    </div>
  );
}



export default Student