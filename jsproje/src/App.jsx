
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Cart from "./components/Cart";
import { Router } from "./Routes/Router";



function App() {
  return (
    <div>
       <Navbar /> 
       
       <Router />
    </div>
  );
}

export default App;