// Component Composition And Reusability 

function Card(props){
    return(
        <>
        <h2>  {props.title} </h2>
        <p> {props.content} </p>
        </>
    )
}
export default Card;