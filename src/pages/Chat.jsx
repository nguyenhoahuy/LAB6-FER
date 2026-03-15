import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import ChatInterface from "../components/ChatInterface";

export default function Chat(){

const [user,setUser] = useState(null)

useEffect(()=>{

supabase.auth.getUser().then(({data})=>{
setUser(data.user)
})

},[])

if(!user){
return <div>Loading...</div>
}

return <ChatInterface user={user}/>

}