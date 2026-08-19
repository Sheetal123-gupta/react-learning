function List()
{
  const fruits=[{id:1,name:"custard-apple" , calories:70},
    {id:2,name:"apple" , calories:20},
    {id:3,name:"banana",calories:30} ,
    {id:4,name:"orange",calories:40} ,
    {id:5,name:"orange",calories:50}];
//fruits.sort((a,b)=>a.name.localeCompare(b.name)); // will arrange all alphabetically in terms of names
//fruits.sort((a,b)=> b.name.localeCompare(a.name)); // arrange into decreasing format in terms of name
//fruits.sort((a,b)=>a.calories-b.calories); //numerical arrangement based on calories in increasing order
//fruits.sort((a,b)=>b.calories-a.calories);  // numerical arrangement based on calories in decreasing order

//conditional checking 
const flowers=[{naming:"jasmine",price:100},{naming:"rose",price:80},{naming:"lotus",price:20}];
const checker=flowers.map(flower=><li key={flower.naming}> <b>{flower.price}</b></li>);

//doubt he check later 
  const listItems=fruits.map(fruit =><li key={fruit.id}>
    {fruit.name}:&nbsp;
    <b>{fruit.calories}</b></li>);

const lowprice=flowers.filter(flower=>flower.price<20);

  return(<ul>{listItems}</ul>);

}
export default List