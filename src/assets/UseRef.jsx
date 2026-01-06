// // import React,{useRef} from 'react'

// // const Display = () => {

// //     let a=useRef()
// //     let b=useRef()
// //     let c=useRef()
// //     let d=useRef()

// //        function hai(){
// //         let name=a.current.value  
// //         console.log(name);
        
// //        }

// //   return (
// //     <div>
      
// //       <>
// //       <input ref={a} type='text' placeholder='Enter Name'/>
// //             <input ref={b} type='text' placeholder='Enter Age'/>
// //                   <input ref={c} type='text' placeholder='Enter Email'/>
// //                         <input ref={d} type='text' placeholder='Enter Password'/>
// //                         <button onClick={hai}>submit</button>
// //       </>
// //     </div>
// //   )
// // }

// // export default Display

// // import React from 'react'
// // import { useState } from 'react'

// // const Add = () => {

// //     const [state,setState]=useState("")
// //     const [items,setItems]=useState([])
// //     const [edit,setEdit]=useState([])

// //     function display(){
// //         if(state.trim()=== "")
// //             return;

// //         if(edit !==null){
// //             const 
// //         } 

// //     }
// //   return (
// //     <div>
// //       <input type='text' placeholder='Enter Name' value={state} onChange={(e) => setState(e.target.value)}/>
// //       <button onClick={display}>Submit</button>
// //     </div>
// //   )
// // }

// // export default Add

// // import React, { useState } from "react";

// // const App = () => {
// //   const [text, setText] = useState("");
// //   const [items, setItems] = useState([]);
// //   const [editIndex, setEditIndex] = useState(null);

// //   // Add item
// //   const addItem = () => {
// //     setItems([...items, text]);
// //     setText("");
// //   };

// //   // Delete item
// //   const deleteItem = (i) => {
// //     setItems(items.filter((_, index) => index !== i));
// //   };

// //   // Start editing
// //   const editItem = (i) => {
// //     setText(items[i]);     // load old value into input
// //     setEditIndex(i);       // store which item to edit
// //   };

// //   // Save edited item
// //   const updateItem = () => {
// //     const newList = [...items];
// //     newList[editIndex] = text;  // replace old value
// //     setItems(newList);

// //     setEditIndex(null);
// //     setText("");
// //   };

// //   return (
// //     <div style={{ textAlign: "center" }}>
// //       <h2>Simple CRUD</h2>

// //       <input 
// //         value={text} 
// //         onChange={(e) => setText(e.target.value)}
// //         placeholder="Enter something"
// //       />

// //       {editIndex === null ? (
// //         <button onClick={addItem}>Add</button>
// //       ) : (
// //         <button onClick={updateItem}>Update</button>
// //       )}

// //       <ul>
// //         {items.map((item, index) => (
// //           <li key={index}>
// //             {item}
// //             <button onClick={() => editItem(index)}>Edit</button>
// //             <button onClick={() => deleteItem(index)}>Delete</button>
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // };

// // export default App;

// import React, { useState } from "react";

// const App = () => {
//   const [input, setInput] = useState("");
//   const [items, setItems] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);

//   // Add or Update
//   const handleAdd = () => {
//     if (input.trim() === "") return;

//     if (editIndex !== null) {
//       // Update existing item
//       const updated = items.map((item, index) =>
//         index === editIndex ? input : item
//       );
//       setItems(updated);
//       setEditIndex(null);
//     } else {
//       // Add new item
//       setItems([...items, input]);
//     }

//     setInput("");
//   };

//   // Delete item
//   const handleDelete = (index) => {
//     const filtered = items.filter((_, i) => i !== index);
//     setItems(filtered);
//   };

//   // Put item value into input for editing
//   const handleUpdate = (index) => {
//     setInput(items[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "40px", background: "#a7d2e6", height: "100vh" }}>
//       <h2>Todo CRUD App</h2>

//       <input
//         type="text"
//         placeholder="Enter text"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         style={{ padding: "8px", width: "300px" }}
//       />

//       <button onClick={handleAdd}> 
//         {editIndex !== null ? "Save" : "Add"} 
//       </button>

//       <table style={{ margin: "30px auto", fontSize: "20px" }}>
//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>Update</th>
//             <th>Delete</th>
//           </tr>
//         </thead>

//         <tbody>
//           {items.map((value, index) => (
//             <tr key={index}>
//               <td>{value}</td>
//               <td>
//                 <button onClick={() => handleUpdate(index)}>Update</button>
//               </td>
//               <td>
//                 <button onClick={() => handleDelete(index)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default App;






