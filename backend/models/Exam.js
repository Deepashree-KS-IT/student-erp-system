const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
{
    subject:{
        type:String,
        required:true
    },

    date:{
        type:String,
        required:true
    },

    time:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});

module.exports = mongoose.model(
"Exam",
examSchema
);