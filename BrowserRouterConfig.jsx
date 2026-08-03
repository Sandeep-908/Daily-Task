// Configure Browser Router 
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
 
function Products() {
  return <h2>Products Page</h2>;
}
 
function Orders() {
  return <h2>Orders Page</h2>;
}
 
function BrowserRouterConfig() {
  return (
    <BrowserRouter>
      <h1>BrowserRouter Configuration</h1>
 
      <Link to="/products">Products</Link> |{" "}
      <Link to="/orders">Orders</Link>
 
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default BrowserRouterConfig;