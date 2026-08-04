// Passing Data Between Routes 
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
 
function Student() {
  const location = useLocation();
 
  return (
    <>
      <h1>Student Details</h1>
      <h3>Name: {location.state.name}</h3>
      <h3>Course: {location.state.course}</h3>
    </>
  );
}
 
function PassData() {
  return (
    <BrowserRouter>
      <h1>Pass Data Between Routes</h1>
 
      <Link
        to="/student"
        state={{ name: "Sandeep", course: "React JS" }}
      >
        View Student
      </Link>
 
      <Routes>
        <Route path="/student" element={<Student />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default PassData;