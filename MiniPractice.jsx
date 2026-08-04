
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  Navigate,
} from "react-router-dom";
 
const isLoggedIn = false;
 
function Home() {
  return (
    <>
      <h1>Mini React Router Project</h1>
 
      <Link to="/product/101">Product 101</Link> <br />
      <Link to="/product/102">Product 102</Link> <br />
      <Link to="/dashboard">Dashboard</Link>
    </>
  );
}
 
function Product() {
  const { id } = useParams();
 
  return (
    <>
      <h1>Product Details</h1>
      <p>Product ID : {id}</p>
      <p>Price : ₹500</p>
    </>
  );
}
 
function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <p>Welcome User</p>
      <p>Your Orders : 5</p>
    </>
  );
}
 
function Login() {
  return <h1>Please Login</h1>;
}
 
function NotFound() {
  return <h1>404 - Page Not Found</h1>;
}
 
function MiniProject() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default MiniProject;