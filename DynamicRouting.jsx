// Implement Dynamic Routes using Route parameters 
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
 
function Product() {
  return (
    <>
      <h1>Product Details</h1>
      <p>Product ID will be displayed here.</p>
    </>
  );
}
 
function DynamicRoutes() {
  return (
    <BrowserRouter>
      <h1>Dynamic Routing</h1>
 
      <Link to="/product/101">Product 101</Link> |{" "}
      <Link to="/product/102">Product 102</Link>
 
      <Routes>
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default DynamicRoutes;