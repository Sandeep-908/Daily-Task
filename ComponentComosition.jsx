function Card(props){
    return(
        <div style={{border: "1px solid black",padding:"10px"}}>
            {props.children}
        </div>
    );
}
function CardExample(){
    return(
        <div>
            <h1>Component Composition</h1>
            <Card >
            <h2>React Training</h2>
            <p>Learn React Step by Step</p>
            </Card >
        </div>
    );
}
export default CardExample;