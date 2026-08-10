import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Mainroutes from "./routes/Mainroutes.jsx";
import { useDispatch } from "react-redux";
import { asyncCurrentUser } from "./store/actions/userAction.jsx";
import { asyncLoadProducts } from "./store/actions/productAction.jsx";
const App = () => {

  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(asyncCurrentUser())
    dispatch(asyncLoadProducts())
  },[])

  return (
    <div className="text-white font-thin w-screen h-screen bg-gray-800">
      
      <Nav />
      <Mainroutes />
    </div>
  )
}

export default App