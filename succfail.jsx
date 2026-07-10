// Handle Loading , Success and Failure States 
import { useEffect, useState } from "react";
 
function Loading() {
 
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  useEffect(() => {
 
    async function getUsers() {
 
      try {
 
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
 
        if (!response.ok) {
          throw new Error("Failed to Fetch");
        }
 
        const data = await response.json();
 
        setUsers(data);
 
      } catch (err) {
 
        setError(err.message);
 
      } finally {
 
        setLoading(false);
 
      }
 
    }
 
    getUsers();
 
  }, []);
 
  if (loading) {
    return <h2>Loading...</h2>;
  }
 
  if (error) {
    return <h2>{error}</h2>;
  }
 
  return (
    <div>
     <h1> Handle Loading </h1>
      <h2>User List</h2>
 
      {users.map((user) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
 
    </div>
  );
}
 
export default Loading;
 

