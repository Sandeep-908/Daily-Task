// Array Destructuring 
function ArrayDestructuring() {
  const colors = ["Red", "Green", "Blue"];
 
  const [first, second, third] = colors;
 
  return (
    <>
      <h1>Array Destructuring</h1>
 
      <h2>{first}</h2>
      <h2>{second}</h2>
      <h2>{third}</h2>
    </>
  );
}
 
export default ArrayDestructuring;