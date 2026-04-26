import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Home from "./Components/Home";


function App() {
  return (
    <div >
      <BrowserRouter>
        <Routes>
          <Route  path="/home"  element={<Home/>}/>
           <Route  path="/register"  element={<Register/>}/>
            <Route  path="/"  element={<Login/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
