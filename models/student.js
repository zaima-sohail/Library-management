const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    studentId:{
        type:Number,
        required:true,
        unique:true
    },

    department:{
        type:String,
        required:true
    },

    semester:{
        type:String,
        required:true
    },

    phone:{
        type:String,
        required:true
    },

    address:{
        type:String,
        required:true
    }

});

module.exports = mongoose.model("Student",studentSchema);