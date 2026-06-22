const Notice = require("../models/Notice");

// GET
exports.getNotices = async(req,res)=>{
try{

const notices = await Notice.find();

res.json(notices);

}
catch(error){
res.status(500).json(error);
}
};

// ADD
exports.addNotice = async(req,res)=>{
try{

const notice = await Notice.create(req.body);

res.status(201).json(notice);

}
catch(error){
res.status(500).json(error);
}
};

// UPDATE
exports.updateNotice = async(req,res)=>{
try{

const notice = await Notice.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true
});

res.json(notice);

}
catch(error){
res.status(500).json(error);
}
};

// DELETE
exports.deleteNotice = async(req,res)=>{
try{

await Notice.findByIdAndDelete(req.params.id);

res.json({
message:"Deleted Successfully"
});

}
catch(error){
res.status(500).json(error);
}
};