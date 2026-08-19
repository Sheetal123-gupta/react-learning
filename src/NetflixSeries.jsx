import React from 'react'
import Data from "./api/Data.json"
const NetflixSeries = () => {
  return (
    <>
    <div>
    <h2>Name:{Data[0].first_name}</h2>
    <h5>phone_Number :{Data[0].phone_number}</h5>
    <h1>project: 
      <img src={Data[0].project_pic}alt="not loaded"
      width="150px" height="100px"/> </h1>
    </div>
    <div>
      <h1>Name :{Data[1].first_name}{Data[1].last_name}</h1>
      <h2>Roll Number: {Data[1].roll_no}</h2>
      <h3>Address :{Data[1].add.room_no}</h3>
      <p>Details: <img src={Data[1].project_pic} alt="issue" width="100px" height="158px"/></p>
    </div>
    </>
  )
}

export default NetflixSeries