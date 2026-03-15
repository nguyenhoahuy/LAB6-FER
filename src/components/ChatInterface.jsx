import { useState } from "react";

export default function ChatInterface(){

const [message,setMessage] = useState("")

return(

<div>

<h2>Chat</h2>

<input
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button>
Send
</button>

</div>

)

}