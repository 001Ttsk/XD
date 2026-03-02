import { useEffect, useState } from "react"

export default function App(){

  const [session, setSession] = useState(false)

  useEffect(()=> {
    if(!session && !! sessionStorage.getItem('token')){
      setSession(true);
    }
  }, [session]);

  return(session ? (
    <AuthRouter setSession={setSession}/>
  ) : (
    <PublicRouter setSession={setSession}/>
  )
  );
}