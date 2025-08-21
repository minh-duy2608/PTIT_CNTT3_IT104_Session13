import React, { Component } from 'react'
type PropsType ={
  fullName:string
}

export default class Children extends Component<PropsType> {
  render() {
    console.log("gia tri nhan ve tu class cha",this.props);
    
    return (
      <div>
        class con
      </div>
    )
  }
}
