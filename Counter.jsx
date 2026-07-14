// Create Redux Store and Reducers 
import { configureStore,createSlice } from "@reduxjs/toolkit";

import { Provider,useSelector } from "react-redux";

const counterSlice=createSlice({
    name:"counter",
    initialState: {count:10},
    reducers:{}
});

const store=configureStore({
    reducer:{counter:counterSlice.reducer}
});
function Demo(){
    const count= useSelector((state) => state.counter.count);
return <h2>Count: {count}</h2>;
}

export default function Counter (){
    return <Provider store={store}>
        <Demo />
    </Provider>;
}
