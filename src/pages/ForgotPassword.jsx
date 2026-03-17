import React, { useState } from "react"
import "../styles/login.css"

function ForgotPassword(){

const [email,setEmail] = useState("")
const [msg,setMsg] = useState("")

const handleSubmit=(e)=>{

e.preventDefault()

setMsg("Password reset link sent (Demo)")

}

return(

<div className="login-page">

<div className="login-card">

<h2>Reset Password</h2>

<form onSubmit={handleSubmit}>

<input
type="email"
placeholder="Enter your email"
onChange={(e)=>setEmail(e.target.value)}
required
/>

<button type="submit">Send Link</button>

</form>

{msg && <p>{msg}</p>}

</div>

</div>

)

}

export default ForgotPassword