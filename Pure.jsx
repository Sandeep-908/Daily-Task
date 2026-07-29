// Understand Pure Components 
import React,{PureComponent} from "react";
class Employee extends PureComponent{
    render (){
      console.log("Employee Component Rendered");
      return(
        <>
        <h1>Employee Name: {this.props.name}</h1>
        
        </>
      )  ;
}
}
class PureExample extends PureComponent{
    state={
        count:0
    };
    render(){
        return(
            <>
            <h1>Pure Component Example</h1>
            <button onClick={()=> this.setState({count:this.state.count +1})}>
                Count :{this.state.count}
            </button>
            <Employee name="Vinay"/>
            </>
        );
    }
}
export default PureExample;
