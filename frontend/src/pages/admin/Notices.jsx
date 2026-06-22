import {useState,useEffect} from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Notices(){

const [notices,setNotices]=useState([]);

const [title,setTitle]=useState("");
const [description,setDescription]=useState("");
const [date,setDate]=useState("");

const [editingId,setEditingId]=useState(null);

useEffect(()=>{
fetchNotices();
},[]);

const fetchNotices=async()=>{
const res=await axios.get(
"http://localhost:5000/api/notices"
);

setNotices(res.data);
};

const handleSubmit=async()=>{

if(editingId){

await axios.put(
`http://localhost:5000/api/notices/${editingId}`,
{
title,
description,
date
}
);

setEditingId(null);

}
else{

await axios.post(
"http://localhost:5000/api/notices",
{
title,
description,
date
}
);

}

setTitle("");
setDescription("");
setDate("");

fetchNotices();

};

const editNotice=(item)=>{

setEditingId(item._id);

setTitle(item.title);
setDescription(item.description);
setDate(item.date);

};

const deleteNotice=async(id)=>{

await axios.delete(
`http://localhost:5000/api/notices/${id}`
);

fetchNotices();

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

<h1>Notices</h1>

<input
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>

<input
placeholder="Date"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

<button onClick={handleSubmit}>
{editingId ? "Update" : "Add"}
</button>

<table border="1" width="100%">

<thead>

<tr>
<th>Title</th>
<th>Description</th>
<th>Date</th>
<th>Edit</th>
<th>Delete</th>
</tr>

</thead>

<tbody>

{
notices.map((item)=>(

<tr key={item._id}>

<td>{item.title}</td>

<td>{item.description}</td>

<td>{item.date}</td>

<td>
<button
onClick={()=>editNotice(item)}
>
Edit
</button>
</td>

<td>
<button
onClick={()=>deleteNotice(item._id)}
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

export default Notices;