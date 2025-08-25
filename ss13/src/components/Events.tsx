// import React, { Component } from 'react'

// type InitialState={
//     fullName:string
//     students:Student[]
// }

// type Student={
//     id:number,
//     name:string,
// }

// export default class Events extends Component<{},InitialState> {
//     constructor(props:{}){
//         super(props)
//         this.state={
//             fullName:"lan ngoc",
//             students:[
//                 {
//                     id:1,
//                     name:"hoa"
//                 },
//                 {
//                     id:2,
//                     name:"duy"
//                 },{
//                     id:3,
//                     name:"huy"
//                 }
//             ]
//         }
//     }
//     changeName=()=>{
//         console.log("dang goi event click");
//         this.setState({fullName:"ngoc lan"})
//     }
//   render() {
//     return (
//       <div>
//         hoc ve Events
//         <p>ten sinh vien:{this.state.fullName} </p>
//         <button onClick={this.changeName}>change name</button>
//         <h1>danh sach sinh vien</h1>
//         <ul>
//             {this.state.map()=>(item,idex)=>
            
            
//             }
//         </ul>
//       </div>
//     )
//   }
// }
