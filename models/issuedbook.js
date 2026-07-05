const mongoose = require("mongoose");

const issuedBookSchema = new mongoose.Schema({

    studentId:{
        type:Number,
        required:true
    },

    studentName:{
        type:String,
        required:true
    },

    bookId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Book",
        required:true
    },

    bookTitle:{
        type:String,
        required:true
    },

    isbn:{
        type:String,
        required:true
    },

    issueDate:{
        type:Date,
        required:true
    },

    returnDate:{
        type:Date,
        required:true
    },

    status:{
        type:String,
        default:"Issued"
    }

});

module.exports=mongoose.model("IssuedBook",issuedBookSchema);