import { useState } from "react";

import './App.css'
import Navbar from "./components/navbar/navbar";
function App(){
    const [count, setCount] = useState(0)

    return(
        <>
        <p>heyyyyyyyyy</p>
        <Navbar/>
        </>
    )
}
export default App