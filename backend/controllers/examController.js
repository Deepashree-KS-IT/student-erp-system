const Exam = require("../models/Exam");

exports.getExams = async(req,res)=>{
try{

const exams = await Exam.find();

res.json(exams);

}
catch(error){
res.status(500).json(error);
}
};

exports.addExam = async(req,res)=>{
try{

const exam = await Exam.create(req.body);

res.status(201).json(exam);

}
catch(error){
res.status(500).json(error);
}
};

exports.updateExam = async(req,res)=>{
try{

const exam = await Exam.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true
}
);

res.json(exam);

}
catch(error){
res.status(500).json(error);
}
};

exports.deleteExam = async(req,res)=>{
try{

await Exam.findByIdAndDelete(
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