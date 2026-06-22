const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
{
  courseName:{
    type:String,
    required:true
  },

  department:{
    type:String,
    required:true
  },

  credits:{
    type:Number,
    required:true
  }
},
{
  timestamps:true
}
);

module.exports = mongoose.model(
"Course",
courseSchema
);