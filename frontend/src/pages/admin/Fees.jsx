import {useState,useEffect} from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Fees(){

const [fees,setFees]=useState([]);

const [name,setName]=useState("");
const [amount,setAmount]=useState("");
const [status,setStatus]=useState("");

const [editingId,setEditingId]=useState(null);

useEffect(()=>{
fetchFees();
},[]);

const fetchFees=async()=>{
const res=await axios.get(
"http://localhost:5000/api/fees"
);

setFees(res.data);
};

const handleSubmit=async()=>{

if(editingId){

await axios.put(
`http://localhost:5000/api/fees/${editingId}`,
{
name,
amount,
status
}
);

setEditingId(null);

}
else{

await axios.post(
"http://localhost:5000/api/fees",
{
name,
amount,
status
}
);

}

setName("");
setAmount("");
setStatus("");

fetchFees();

};

const editFee=(item)=>{

setEditingId(item._id);

setName(item.name);
setAmount(item.amount);
setStatus(item.status);

};

const deleteFee=async(id)=>{

await axios.delete(
`http://localhost:5000/api/fees/${id}`
);

fetchFees();

};

return(

<div style={{display:"flex"}}>

<Sidebar/>

<div style={{
width:"100%",
padding:"30px",
background:"#f1f5f9",
minHeight:"100vh"
}}>

<h1>Fee Management</h1>

<input
placeholder="Student Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<input
placeholder="Status"
value={status}
onChange={(e)=>setStatus(e.target.value)}
/>

<button onClick={handleSubmit}>
{editingId ? "Update" : "Add"}
</button>

<table border="1" width="100%">
<thead>

<tr>
<th>Name</th>
<th>Amount</th>
<th>Status</th>
<th>Edit</th>
<th>Delete</th>
</tr>

</thead>

<tbody>

{
fees.map((item)=>(

<tr key={item._id}>

<td>{item.name}</td>

<td>{item.amount}</td>

<td>{item.status}</td>

<td>
<button onClick={()=>editFee(item)}>
Edit
</button>
</td>

<td>
<button onClick={()=>deleteFee(item._id)}>
Delete
</button>
</td>

</tr>

))
}

</tbody>

</table>

</div>

</div>

);

}

export default Fees;