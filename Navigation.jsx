// Navigation Using The Link Component 
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
 
function Products() {
  return <h2>Product List</h2>;
}
 
function Cart() {
  return <h2>Shopping Cart</h2>;
}
 
function Navigation() {
  return (
    <BrowserRouter>
      <h1>Shopping Application</h1>
 
      <nav>
        <Link to="/products">Products</Link> |{" "}
        <Link to="/cart">Cart</Link>
      </nav>
 
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default Navigation;