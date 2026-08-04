// 404 Not Found 
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
 
function Home() {
  return <h2>Welcome Home</h2>;
}
 
function NotFound() {
  return (
    <>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </>
  );
}
 
function NotFoundPage() {
  return (
    <BrowserRouter>
      <h1>404 Example</h1>
 
      <Link to="/">Home</Link>
 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default NotFoundPage;