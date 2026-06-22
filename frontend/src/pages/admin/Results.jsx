import { useState,useEffect } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Results(){

const [results,setResults]=useState([]);

const [studentName,setStudentName]=useState("");
const [subject,setSubject]=useState("");
const [marks,setMarks]=useState("");

const [editingId,setEditingId]=useState(null);

useEffect(()=>{
fetchResults();
},[]);

const fetchResults = async()=>{
const res = await axios.get(
"http://localhost:5000/api/results"
);

setResults(res.data);
};

const handleSubmit = async()=>{

if(editingId){

await axios.put(
`http://localhost:5000/api/results/${editingId}`,
{
studentName,
subject,
marks
}
);

setEditingId(null);

}
else{

await axios.post(
"http://localhost:5000/api/results",
{
studentName,
subject,
marks
}
);

}

setStudentName("");
setSubject("");
setMarks("");

fetchResults();

};

const editResult=(item)=>{

setEditingId(item._id);

setStudentName(item.studentName);
setSubject(item.subject);
setMarks(item.marks);

};

const deleteResult=async(id)=>{

await axios.delete(
`http://localhost:5000/api/results/${id}`
);

fetchResults();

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

<h1>Results</h1>

<input
placeholder="Student Name"
value={studentName}
onChange={(e)=>setStudentName(e.target.value)}
/>

<input
placeholder="Subject"
value={subject}
onChange={(e)=>setSubject(e.target.value)}
/>

<input
placeholder="Marks"
value={marks}
onChange={(e)=>setMarks(e.target.value)}
/>

<button onClick={handleSubmit}>
{editingId ? "Update" : "Add"}
</button>

<table border="1" width="100%">
<thead>
<tr>
<th>Student</th>
<th>Subject</th>
<th>Marks</th>
<th>Edit</th>
<th>Delete</th>
</tr>
</thead>

<tbody>

{
results.map((item)=>(

<tr key={item._id}>

<td>{item.studentName}</td>

<td>{item.subject}</td>

<td>{item.marks}</td>

<td>
<button
onClick={()=>editResult(item)}
>
Edit
</button>
</td>

<td>
<button
onClick={()=>deleteResult(item._id)}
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

export default Results;