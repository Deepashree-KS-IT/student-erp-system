const Course = require("../models/Course");

// GET
exports.getCourses = async(req,res)=>{
try{

const courses = await Course.find();

res.json(courses);

}
catch(error){
res.status(500).json(error);
}
};

// ADD
exports.addCourse = async(req,res)=>{
try{

const course = await Course.create(req.body);

res.status(201).json(course);

}
catch(error){
res.status(500).json(error);
}
};

// UPDATE
exports.updateCourse = async(req,res)=>{
try{

const course = await Course.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true
});

res.json(course);

}
catch(error){
res.status(500).json(error);
}
};

// DELETE
exports.deleteCourse = async(req,res)=>{
try{

await Course.findByIdAndDelete(
req.params.id
);

res.json({
message:"Deleted Successfully"
});

}
catch(error){
res.status(500).json(error);
}
};