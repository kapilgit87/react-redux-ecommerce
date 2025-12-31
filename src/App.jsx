import { Routes,Route } from "react-router"

import Product from "./Product"
import Home from "./Home"
import About from "./About"
import Cart from "./Cart"
import Contact from "./Contact"

function App() {
  
  return (
    <>

<Routes>
  <Route path="/" element={<Home />}></Route>
  <Route path="/about" element={<About />}></Route>
  <Route path="/products" element={<Product />}></Route>
  <Route path="/cart" element={<Cart />}></Route>
    <Route path="/contact" element={<Contact></Contact>}></Route>
</Routes>



     
    </>
  )
}

export default App
