import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <div>
      <Child name ="kayal"
      email = "kayal@gmail.com"
      mobileNumber = {"1234567890"}
      mark ={[99,98,97,87,100]}
      dept = {
        {
            PL: "Javascript",
         Stack: "MERN"
        }
      }
      isActive = {true}
      />
        <Child name ="Thrina"
      email = "thrina@gmail.com"
      mobileNumber = {"1234567890"}
      mark ={[99,98,97,87,100]}
      dept = {
        {
            PL: "Java",
        Stack: "MERN"
        }
      }
      isActive = {false}
      />
      </div>
      
  )
}

export default Parent