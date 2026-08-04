// Access route Parameters Using useParams 
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
 
function ProductDetails() {
  const { id } = useParams();
 
  return (
    <>
      <h1>Product Details</h1>
      <h3>Selected Product ID: {id}</h3>
      <p>Price: ₹500</p>
      <p>Stock: Available</p>
    </>
  );
}
 
function UseParams() {
  return (
    <BrowserRouter>
      <h1>useParams Example</h1>
 
      <Link to="/product/101">Product 101</Link> |{" "}
      <Link to="/product/102">Product 102</Link>
 
      <Routes>
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default UseParams;