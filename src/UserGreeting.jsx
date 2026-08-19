function UserGreeting(props)
{
  if(props.isLoggedIn)
  {
    return <h1 className="h1desc">Welcome {props.username}</h1>
  }
  else
  {
    return <h2 className="h2desc">u are not {props.username} and please dont drive ur age is not above {props.age}</h2>
  }

}
export default UserGreeting