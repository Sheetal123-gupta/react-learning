function Food()
{
  const food1="orange"
  const food2="banana"

  return(
    <ol>
      <li>apple</li>
      <li>pears</li>
      <li>{food1}</li>
      <li>{food2.toUpperCase()}</li>
      
    </ol>
    
  );
}
export default Food