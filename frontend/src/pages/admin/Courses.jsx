import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Courses() {

const [courses,setCourses]=useState([]);

const [courseName,setCourseName]=useState("");
const [department,setDepartment]=useState("");
const [credits,setCredits]=useState("");

const [editingId,setEditingId]=useState(null);

useEffect(()=>{
fetchCourses();
},[]);

const fetchCourses = async()=>{
const res = await axios.get(
"http://localhost:5000/api/courses"
);

setCourses(res.data);
};

const handleSubmit = async()=>{

if(editingId){

await axios.put(
`http://localhost:5000/api/courses/${editingId}`,
{
courseName,
department,
credits
}
);

setEditingId(null);

}
else{

await axios.post(
"http://localhost:5000/api/courses",
{
courseName,
department,
credits
}
);

}

setCourseName("");
setDepartment("");
setCredits("");

fetchCourses();

};

const editCourse=(item)=>{

setEditingId(item._id);

setCourseName(item.courseName);
setDepartment(item.department);
setCredits(item.credits);

};

const deleteCourse = async(id)=>{

await axios.delete(
`http://localhost:5000/api/courses/${id}`
);

fetchCourses();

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

<h1>Courses</h1>

<input
placeholder="Course Name"
value={courseName}
onChange={(e)=>setCourseName(e.target.value)}
/>

<input
placeholder="Department"
value={department}
onChange={(e)=>setDepartment(e.target.value)}
/>

<input
placeholder="Credits"
value={credits}
onChange={(e)=>setCredits(e.target.value)}
/>

<button onClick={handleSubmit}>
{editingId ? "Update" : "Add"}
</button>

<table border="1" width="100%">
<thead>

<tr>
<th>Course Name</th>
<th>Department</th>
<th>Credits</th>
<th>Edit</th>
<th>Delete</th>
</tr>

</thead>

<tbody>

{
courses.map((item)=>(

<tr key={item._id}>

<td>{item.courseName}</td>

<td>{item.department}</td>

<td>{item.credits}</td>

<td>
<button
onClick={()=>editCourse(item)}
>
Edit
</button>
</td>

<td>
<button
onClick={()=>deleteCourse(item._id)}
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

export default Courses;