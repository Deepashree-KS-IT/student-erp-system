const Fee = require("../models/Fee");

exports.getFees = async(req,res)=>{
try{

const fees = await Fee.find();

res.json(fees);

}
catch(error){
res.status(500).json(error);
}
};

exports.addFee = async(req,res)=>{
try{

const fee = await Fee.create(req.body);

res.status(201).json(fee);

}
catch(error){
res.status(500).json(error);
}
};

exports.updateFee = async(req,res)=>{
try{

const fee = await Fee.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true
}
);

res.json(fee);

}
catch(error){
res.status(500).json(error);
}
};

exports.deleteFee = async(req,res)=>{
try{

await Fee.findByIdAndDelete(req.params.id);

res.json({
message:"Deleted Successfully"
});

}
catch(error){
res.status(500).json(error);
}
};