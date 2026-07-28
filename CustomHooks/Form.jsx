import useForm from "./useForm";

function Form (){
    const {name,handleChange}=useForm();
    return(
        <>
        <h1>Custom HOOK - Form Handling</h1>
        
        <input type="text" 
        placeholder="Enter Name"
        value={name}
        onChange={handleChange}
        
        />
    <h2>Name: {name}</h2>
        </>
    );
}
export default Form;