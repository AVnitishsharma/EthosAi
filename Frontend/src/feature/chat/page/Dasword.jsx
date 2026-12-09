import React , {useEffect} from 'react'
import { useChat } from "../hook/usechat";

const Dasword = () => {
  const chat = useChat();

  useEffect (() =>{
    chat.initlizeSocketConnection();
  }, [])

  return (
    <div>
      <h1>dasword for chat</h1>
    </div>
  )
}

export default Dasword
