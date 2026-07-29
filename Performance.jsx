// Performance optimization bu UseCases 

import React, { Component, PureComponent } from "react";
 
class Employee extends PureComponent {
  render() {
    console.log("Employee Component Rendered");
 
    return (
      <>
        <h2>Employee Name: Sandeep</h2>
      </>
    );
  }
}
 
class PerformanceExample extends Component {
 
  state = {
    count: 0
  };
 
  render() {
    return (
      <>
        <h1>Performance Optimization Example</h1>
 
        <button
          onClick={() =>
            this.setState({ count: this.state.count + 1 })
          }
        >
          Count : {this.state.count}
        </button>
 
        <Employee />
      </>
    );
  }
}
 
export default PerformanceExample;
 