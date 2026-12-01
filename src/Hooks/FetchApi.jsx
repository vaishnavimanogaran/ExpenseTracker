import React,{useState,useEffect} from 'react'

const FetchApi = () => {
    const [users,setUsers]=useState([]);
    const [count,setCount]=useState(0);
    // useEffect(()=>{
    //     fetch("https://jsonplaceholder.typicode.com/users")
    //         .then((res)=>res.json())
    //         .then((data)=>{
    //             setUsers(data);
    //         })
    //         .catch((err)=>{
    //             console.error(err);
    //         })
    // },[])

    useEffect(()=>{
        const run =setInterval(()=>{
            setCount( prev => prev+1);
        }, 2000);
        return()=>clearInterval(run)
      
        
    },[count])

  return (
    <div>
        <h1>Count : {count}</h1>
        {users.map((user,index) => (
          <div key={user.id}>
            <p>{user.name}</p>
            <p>{user.userName}</p>
          </div>
        ))}
    
    </div>
  )
}

export default FetchApi