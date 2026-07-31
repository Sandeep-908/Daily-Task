// Conditional Rendering Within List 
function ConditionalList() {
  const students = [
    { id: 1, name: "Sandeep", present: true },
    { id: 2, name: "Rahul", present: false },
    { id: 3, name: "Kiran", present: true }
  ];
 
  return (
    <>
      <h2>Attendance</h2>
 
      {students.map((student) =>
        student.present ? (
          <h3 key={student.id}>{student.name}</h3>
        ) : null
      )}
    </>
  );
}
 
export default ConditionalList;