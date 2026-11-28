import React from 'react'

const Child = ({name,email,mobileNumber,mark,isActive,dept}) => {
    return(
    <div>
    <h1>Name: {name}</h1>
    <p>Email: {email}</p>
    <p>MobileNumber: {mobileNumber}</p>
    <h2> Department </h2>
    <p>Programming language:{dept.PL}</p>
    <p>Stack: {dept.Stack}</p>
     {mark.map((m,i)=>
     <p key={i}>{`Mark ${i+1} : ${m}`}</p>
     )}
    <p>Status : {isActive?"Active":"Offline"}</p>
    </div>
  )
}

export default Child