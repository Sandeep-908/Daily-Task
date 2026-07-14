import Child from "./Child"
function Parent (props){
    return (
        <div>
            <h1>Redux (props Drilling )</h1>
       <Child location = {props.location} />
        </div>
    )
}
export default Parent;