import React, { useEffect, useState } from 'react'
import { jwtDecode } from 'jwt-decode';   


function Welcome() {
    const [decoded, setDecoded] = useState(null);
    useEffect(() => {
    
        const token = localStorage.getItem('token_manage').toString();
       
        setDecoded(token ? jwtDecode(token).unique_name : null);
       
    }, []);
  return (
    <div style={{textAlign:"center"}}>
    <h1>Welcome!</h1>
    <h2>Simple JWT Token Demo</h2>
      <p>Email: {decoded ? decoded : ""}</p>
    </div>
  )
}

export default Welcome