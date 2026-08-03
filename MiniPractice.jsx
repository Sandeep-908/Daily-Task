import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
 
function Home() {
  return <h2>Welcome to Home Page</h2>;
}
 
function About() {
  return <h2>Welcome to About Page</h2>;
}
 
function Services() {
  return <h2>Welcome to Services Page</h2>;
}
 
function Contact() {
  return <h2>Welcome to Contact Page</h2>;
}
 
function HomeAboutContact() {
  return (
    <BrowserRouter>
      <div>
        <h1>React Router Demo</h1>
 
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/services">Services</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>
 
        <hr />
 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
 
export default HomeAboutContact;