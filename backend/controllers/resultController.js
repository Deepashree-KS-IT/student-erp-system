const Result = require("../models/Result");

// GET
exports.getResults = async(req,res)=>{
try{

const results = await Result.find();

res.json(results);

}
catch(error){
res.status(500).json(error);
}
};

// ADD
exports.addResult = async(req,res)=>{
try{

const result = await Result.create(req.body);

res.status(201).json(result);

}
catch(error){
res.status(500).json(error);
}
};

// UPDATE
exports.updateResult = async(req,res)=>{
try{

const result = await Result.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true
});

res.json(result);

}
catch(error){
res.status(500).json(error);
}
};

// DELETE
exports.deleteResult = async(req,res)=>{
try{

await Result.findByIdAndDelete(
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