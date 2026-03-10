import React, { useState } from 'react'

const Contact = () => {
  //  const [data , setData] = useState(0);
    const [data, setData] = useState({
        name: 'Vijay',
    });
    console.log(data);
    
  return (
    <div>
        <button onClick={()=>{
            setData(data + 1);
        }}>
            Click
        </button>
        <p>{data.name}</p>
    </div>
  )
}

export default Contact