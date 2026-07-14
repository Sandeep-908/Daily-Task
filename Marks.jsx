// Actions And Dispatch Methods 
import { configureStore,createSlice } from "@reduxjs/toolkit";

import { Provider,useDispatch,useSelector } from "react-redux";

const marksSlice=createSlice({
    name:"marks",
    initialState :{ marks: 80},
    reducers:{
        increase(state){
            state.marks +=5;
        }
    }
});
const store =configureStore({
    reducer:{marks:
        marksSlice.reducer
    }
});

function Memo(){
    const marks=useSelector((state)=> state.marks.marks);
    const dispatch=useDispatch();
    return(
        <>
        <h1>Marks: {marks}</h1>
        <button onClick={()=>dispatch(marksSlice.actions.increase())}>
            Increase
        </button>
        
        
        
        </>
    );
}

function Marks(){
    return(
        <Provider store={store}>
            <Memo />
        </Provider>
    );
}
export default Marks;


