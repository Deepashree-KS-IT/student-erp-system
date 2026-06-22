import {useState,useEffect} from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Faculty(){

const [faculty,setFaculty]=useState([]);

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [department,setDepartment]=useState("");

const [editingId,setEditingId]=useState(null);

useEffect(()=>{
fetchFaculty();
},[]);

const fetchFaculty=async()=>{

const res=await axios.get(
"http://localhost:5000/api/faculty"
);

setFaculty(res.data);

};

const handleSubmit=async()=>{

if(editingId){

await axios.put(
`http://localhost:5000/api/faculty/${editingId}`,
{
name,
email,
department
}
);

setEditingId(null);

}
else{

await axios.post(
"http://localhost:5000/api/faculty",
{
name,
email,
department
}
);

}

setName("");
setEmail("");
setDepartment("");

fetchFaculty();

};

const editFaculty=(item)=>{

setEditingId(item._id);

setName(item.name);
setEmail(item.email);
setDepartment(item.department);

};

const deleteFaculty=async(id)=>{

await axios.delete(
`http://localhost:5000/api/faculty/${id}`
);

fetchFaculty();

};

return(

<div style={{display:"flex"}}>

<Sidebar/>

<div
style={{
width:"100%",
padding:"30px",
background:"#f1f5f9",
minHeight:"100vh"
}}
>

<h1>Faculty Management</h1>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Department"
value={department}
onChange={(e)=>setDepartment(e.target.value)}
/>

<button onClick={handleSubmit}>
{editingId ? "Update" : "Add"}
</button>

<table border="1" width="100%">
<thead>

<tr>
<th>Name</th>
<th>Email</th>
<th>Department</th>
<th>Edit</th>
<th>Delete</th>
</tr>

</thead>

<tbody>

{
faculty.map((item)=>(

<tr key={item._id}>

<td>{item.name}</td>
<td>{item.email}</td>
<td>{item.department}</td>

<td>
<button onClick={()=>editFaculty(item)}>
Edit
</button>
</td>

<td>
<button onClick={()=>deleteFaculty(item._id)}>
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

export default Faculty;