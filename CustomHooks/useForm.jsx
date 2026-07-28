// Custom Hook for Form Handling 
import { useState } from "react";
function useForm (){
    const [name,setName]=useState("");
function handleChange(event){
    setName(event.target.value);
}
return{name,handleChange};
}
export default useForm
