const Attendance = require("../models/Attendance");

// GET
exports.getAttendance = async (req,res)=>{
try{

const data = await Attendance.find();

res.json(data);

}
catch(error){
res.status(500).json(error);
}
};

// ADD
exports.addAttendance = async(req,res)=>{
try{

const attendance = await Attendance.create(req.body);

res.status(201).json(attendance);

}
catch(error){
res.status(500).json(error);
}
};

// UPDATE
exports.updateAttendance = async(req,res)=>{
try{

const attendance = await Attendance.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true
});

res.json(attendance);

}
catch(error){
res.status(500).json(error);
}
};

// DELETE
exports.deleteAttendance = async(req,res)=>{
try{

await Attendance.findByIdAndDelete(req.params.id);

res.json({
message:"Deleted Successfully"
});

}
catch(error){
res.status(500).json(error);
}
};