// Updating and Accessing Global State 
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";
 
const employeeSlice = createSlice({
  name: "employee",
  initialState: { salary: 30000 },
  reducers: {
    increment(state) {
      state.salary += 2000;
    }
  }
});
 
const store = configureStore({
  reducer: { employee: employeeSlice.reducer }
});
 
function Demo() {
  const salary = useSelector((state) => state.employee.salary);
  const dispatch = useDispatch();
 
  return (
    <>
      <h2>Salary : ₹{salary}</h2>
      <button onClick={() => dispatch(employeeSlice.actions.increment())}>
        Increase Salary
      </button>
    </>
  );
}
 
function Employee() {
  return (
    <Provider store={store}>
        <h1>Updating and Accessing Global State </h1>
      <Demo />
    </Provider>
  );
}
 
export default Employee;
 