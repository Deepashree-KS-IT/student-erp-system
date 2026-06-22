import {useState,useEffect} from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Exams(){

const [exams,setExams]=useState([]);

const [subject,setSubject]=useState("");
const [date,setDate]=useState("");
const [time,setTime]=useState("");

const [editingId,setEditingId]=useState(null);

useEffect(()=>{
fetchExams();
},[]);

const fetchExams = async()=>{
const res = await axios.get(
"http://localhost:5000/api/exams"
);

setExams(res.data);
};

const handleSubmit = async()=>{

if(editingId){

await axios.put(
`http://localhost:5000/api/exams/${editingId}`,
{
subject,
date,
time
}
);

setEditingId(null);

}
else{

await axios.post(
"http://localhost:5000/api/exams",
{
subject,
date,
time
}
);

}

setSubject("");
setDate("");
setTime("");

fetchExams();

};

const editExam=(item)=>{

setEditingId(item._id);

setSubject(item.subject);
setDate(item.date);
setTime(item.time);

};

const deleteExam=async(id)=>{

await axios.delete(
`http://localhost:5000/api/exams/${id}`
);

fetchExams();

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

<h1>Exams</h1>

<input
placeholder="Subject"
value={subject}
onChange={(e)=>setSubject(e.target.value)}
/>

<input
placeholder="Date"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

<input
placeholder="Time"
value={time}
onChange={(e)=>setTime(e.target.value)}
/>

<button onClick={handleSubmit}>
{editingId ? "Update" : "Add"}
</button>

<table border="1" width="100%">
<thead>

<tr>
<th>Subject</th>
<th>Date</th>
<th>Time</th>
<th>Edit</th>
<th>Delete</th>
</tr>

</thead>

<tbody>

{
exams.map((item)=>(

<tr key={item._id}>

<td>{item.subject}</td>

<td>{item.date}</td>

<td>{item.time}</td>

<td>
<button onClick={()=>editExam(item)}>
Edit
</button>
</td>

<td>
<button onClick={()=>deleteExam(item._id)}>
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

export default Exams;