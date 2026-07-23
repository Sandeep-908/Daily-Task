import { useState, useEffect } from "react";
 
function User() {
  return <h2>Data Loaded Successfully</h2>;
}
 
function withLoading(Component) {
  return function () {
    const [loading, setLoading] = useState(true);
 
    useEffect(() => {
      setTimeout(() => {
        setLoading(false);
      }, 3000);
    }, []);
 
    if (loading) {
      return <h2>Loading...</h2>;
    }
 
    return <Component />;
  };
}
 
const UserWithLoading = withLoading(User);
 
function LoadingHoc() {
  return (
    <div>
      <h1>Higher Order Component</h1>
      <UserWithLoading />
    </div>
  );
}
 
export default LoadingHoc;
 