import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Login from "../pages/Login";
import ChatInterface from "./ChatInterface";

export default function AuthGate() {

  const [session, setSession] = useState(null);

  useEffect(() => {

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
      });

    return () => {
      listener.subscription.unsubscribe();
    };

  }, []);

  if (!session) {
    return <Login />;
  }

  return <ChatInterface session={session} />;
}
