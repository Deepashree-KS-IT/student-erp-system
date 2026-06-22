import {useState,useEffect} from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Attendance(){

const [records,setRecords]=useState([]);

const [name,setName]=useState("");
const [subject,setSubject]=useState("");
const [percentage,setPercentage]=useState("");

const [editingId,setEditingId]=useState(null);

useEffect(()=>{
fetchAttendance();
},[]);

const fetchAttendance=async()=>{
const res=await axios.get(
"http://localhost:5000/api/attendance"
);

setRecords(res.data);
};

const handleSubmit=async()=>{

if(editingId){

await axios.put(
`http://localhost:5000/api/attendance/${editingId}`,
{
name,
subject,
percentage
}
);

setEditingId(null);

}
else{

await axios.post(
"http://localhost:5000/api/attendance",
{
name,
subject,
percentage
}
);

}

setName("");
setSubject("");
setPercentage("");

fetchAttendance();

};

const editAttendance=(item)=>{
setEditingId(item._id);

setName(item.name);
setSubject(item.subject);
setPercentage(item.percentage);
};

const deleteAttendance=async(id)=>{

await axios.delete(
`http://localhost:5000/api/attendance/${id}`
);

fetchAttendance();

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

<h1>Attendance</h1>

<input
placeholder="Student Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Subject"
value={subject}
onChange={(e)=>setSubject(e.target.value)}
/>

<input
placeholder="Attendance %"
value={percentage}
onChange={(e)=>setPercentage(e.target.value)}
/>

<button onClick={handleSubmit}>
{editingId ? "Update" : "Add"}
</button>

<table border="1" width="100%">
<thead>

<tr>
<th>Name</th>
<th>Subject</th>
<th>Percentage</th>
<th>Edit</th>
<th>Delete</th>
</tr>

</thead>

<tbody>

{
records.map((item)=>(

<tr key={item._id}>

<td>{item.name}</td>

<td>{item.subject}</td>

<td>{item.percentage}%</td>

<td>
<button
onClick={()=>editAttendance(item)}
>
Edit
</button>
</td>

<td>
<button
onClick={()=>deleteAttendance(item._id)}
>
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

export default Attendance;