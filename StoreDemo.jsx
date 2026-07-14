// Configure Redux Store 

import { configureStore,createSlice } from "@reduxjs/toolkit";
import { Provider,useSelector } from "react-redux";

const studentSlice=createSlice({
    name:"student",
    initialState:{
        name:"Sandeep"
    },
    reducers:{}

});

const store=configureStore({
    reducer:{
        student:studentSlice.reducer
    }
});

function Demo(){
    const student=useSelector((state) =>state.student.name);
    return <h2>{student} </h2>;
}

function StoreDemo(){
    return(
        <Provider store={store}>
            <h1>Store Demo</h1>
            <Demo />
        </Provider>
    )
}
export default StoreDemo;









