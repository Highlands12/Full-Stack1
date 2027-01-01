import axios from "./util/axios.custiomzie";
import { useEffect } from "react";

function App() {

  useEffect(() => {
    const fetchHelloWord = async () => {
      const res = await axios.get(`/api/v1`)
      console.log(">>> check res : ", res);
    }

    fetchHelloWord()
  }, [])

  return (
    <>
      hello word
    </>
  )
}

export default App
