// OBject Destructuring 

function ObjectDestructuring() {
  const student = {
    name: "Sandeep",
    age: 25
  };
 
  const { name, age } = student;
 
  return (
    <>
      <h1>Object Destructuring</h1>
 
      <h2>{name}</h2>
      <h2>{age}</h2>
    </>
  );
}
 
export default ObjectDestructuring;