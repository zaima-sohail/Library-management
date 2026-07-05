const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    name: String,

    email: String,

    password: String,

    studentId: String,

    department: String,

    semester: String,

    phone: String,

    address: String

});

module.exports = mongoose.model("Student", studentSchema);