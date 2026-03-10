import React, { Component } from 'react'

export default class Com extends Component {
    constructor(props) {
        super(props)
        this.state = {
            x: 0
        }
    }
    componentDidMount(){
        console.log("Component Did Mount - Com");
    }
    componentDidUpdate(){
        console.log("Component Did update - Com");
    }
    componentWillUnmount(){
        console.log("Component Will Unmount - Com");
    }

    render() {
        return (
            <>
          http://localhost:5173/  <p>Com component</p>
            <p>{this.state.x}</p>
            <button onClick={()=>{
                this.setState({x: this.state.x+1})
            }}>Count</button>
            </>
        )
    }
}
