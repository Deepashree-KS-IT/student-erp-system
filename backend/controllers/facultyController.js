const Faculty = require("../models/Faculty");

// GET
exports.getFaculty = async(req,res)=>{
try{

const faculty = await Faculty.find();

res.json(faculty);

}
catch(error){
res.status(500).json(error);
}
};

// ADD
exports.addFaculty = async(req,res)=>{
try{

const faculty = await Faculty.create(req.body);

res.status(201).json(faculty);

}
catch(error){
res.status(500).json(error);
}
};

// UPDATE
exports.updateFaculty = async(req,res)=>{
try{

const faculty = await Faculty.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true
});

res.json(faculty);

}
catch(error){
res.status(500).json(error);
}
};

// DELETE
exports.deleteFaculty = async(req,res)=>{
try{

await Faculty.findByIdAndDelete(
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