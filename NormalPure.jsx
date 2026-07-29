// Normal And Pure Components 

import React, { Component, PureComponent } from "react";
 
class NormalEmployee extends Component {
  render() {
    console.log("Normal Component Rendered");
 
    return <h2>Normal Employee : {this.props.name}</h2>;
  }
}
 
class PureEmployee extends PureComponent {
  render() {
    console.log("Pure Component Rendered");
 
    return <h2>Pure Employee : {this.props.name}</h2>;
  }
}
 
class CompareComponent extends Component {
 
  state = {
    count: 0
  };
 
  render() {
    return (
      <>
        <h1>Normal vs Pure Component</h1>
 
        <button
          onClick={() =>
            this.setState({ count: this.state.count + 1 })
          }
        >
          Count : {this.state.count}
        </button>
 
        <NormalEmployee name="Sandeep" />
 
        <PureEmployee name="Sandeep" />
      </>
    );
  }
}
 
export default CompareComponent;
 