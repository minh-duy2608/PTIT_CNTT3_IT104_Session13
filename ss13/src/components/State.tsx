// import React, { Component } from 'react'
// type Task={
//     id:number,
//     name:string,
//     completed:boolean
// }
// type InitialState={
//     taskName:string,
//     todos:Task[],
//     fullName:string,
//     isActive:boolean
// }
// export default class State extends Component<object,InitialState> {
//     constructor(props:object){
//         super(props);
//         this.state={
//             taskName:"",
//             todos:[
//                 {
//                     id:1,
//                     name:"học reactjs",
//                     completed:false
//                 },
//                 {
//                     id:2,
//                     name:"học reactjs với state",
//                     completed:false
//                 }
//             ],
//             fullName:"Nguyen Minh Duy",
//             isActive:true
//         }
//     }
//   render() {
//     return (
//       <div>
//         Học về state
//         <p>Tên sinh viên: {this.state.fullName}</p>
//         <p>{this.state.isActive?"hoạt động":"không hoạt động"}</p>
//       </div>
//     )
//   }
// }