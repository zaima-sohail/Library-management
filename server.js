require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const IssuedBook = require("./models/IssuedBook");
const Book = require("./models/Book");
const Student = require("./models/Student");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/user");

const app = express();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Error:", err);
});

// Home Route
app.get("/", (req, res) => {
    res.send("Library Management Server Running...");
});

// Test Route
app.get("/test", (req, res) => {
    res.send("Test Route Working");
});

// ================= REGISTER =================

app.post("/register", async (req, res) => {

    try {

        const { username, email, password } = req.body;

        // Check if email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const user = new User({
            username,
            email,
            password
        });

        await user.save();

        res.status(201).json({
            message: "Registration Successful"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

});

// ================= LOGIN =================
console.log("Login Route Loaded");
app.post("/login", async (req, res) => {
console.log("Login Route Hit");
console.log(req.body);

    try {

        console.log("Login Request:", req.body);

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.password !== password) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        res.status(200).json({
            message: "Login Successful"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

});
app.post("/addbook", async (req, res) => {

    try {

        const book = new Book(req.body);

        await book.save();

        res.json({
            message: "Book Added Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
app.get("/books", async (req, res) => {

    const books = await Book.find();

    res.json(books);

});
app.put("/books/:id", async (req, res) => {

    try {

        await Book.findByIdAndUpdate(req.params.id, req.body);

        res.json({

            message: "Book Updated Successfully"

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

});
app.delete("/books/:id", async (req, res) => {

    try {

        await Book.findByIdAndDelete(req.params.id);

        res.json({
            message: "Book Deleted Successfully!"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
app.post("/addstudent", async (req, res) => {

    try {

        const { email } = req.body;

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(400).json({
                message: "Student with this email already exists"
            });
        }

        const student = new Student(req.body);

        await student.save();

        res.status(201).json({
            message: `Student Added Successfully. Email: ${student.email} Password: ${student.password}`
        });

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

app.post("/studentlogin", async (req, res) => {

    try {

        const { email, password } = req.body;

        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (student.password !== password) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        res.status(200).json({
            message: "Login Successful",
            student: {
                _id: student._id,
                name: student.name,
                email: student.email,
                studentId: student.studentId
            }
        });

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

app.get("/students",async(req,res)=>{

const students=await Student.find();

res.json(students);

});
app.put("/students/:id",async(req,res)=>{

try{

await Student.findByIdAndUpdate(req.params.id,req.body);

res.json({

message:"Student Updated Successfully"

});

}

catch(err){

res.status(500).json({

message:err.message

});

}

});
app.delete("/students/:id",async(req,res)=>{

try{

await Student.findByIdAndDelete(req.params.id);

res.json({

message:"Student Deleted Successfully"

});

}

catch(err){

res.status(500).json({

message:err.message

});

}

});
app.post("/issuebook", async (req, res) => {

    try {

        const {

            studentId,
            studentName,
            bookId,
            bookTitle,
            isbn,
            issueDate,
            returnDate,
            status

        } = req.body;

        // Find Book
        const book = await Book.findById(bookId);

        if (!book) {

            return res.status(404).json({

                message: "Book not found"

            });

        }

        // Check Quantity
        if (book.quantity <= 0) {

            return res.status(400).json({

                message: "Book Out Of Stock"

            });

        }

        // Save Issue Record
        const issuedBook = new IssuedBook({

            studentId,
            studentName,
            bookId,
            bookTitle,
            isbn,
            issueDate,
            returnDate,
            status

        });

        await issuedBook.save();

        // Reduce Quantity
        book.quantity = book.quantity - 1;

        await book.save();

        res.json({

            message: "Book Issued Successfully"

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

});

// Get All Issued Books
app.get("/issuedbooks", async (req, res) => {

    try {

        const issuedBooks = await IssuedBook.find();

        res.json(issuedBooks);

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

});
app.put("/returnbook/:id", async (req, res) => {

    try {

        const issuedBook = await IssuedBook.findById(req.params.id);

        if (!issuedBook) {

            return res.status(404).json({
                message: "Issued Book Not Found"
            });

        }

        if (issuedBook.status === "Returned") {

            return res.json({
                message: "Book Already Returned"
            });

        }

        const book = await Book.findById(issuedBook.bookId);

        if (book) {

            book.quantity += 1;

            await book.save();

        }

        issuedBook.status = "Returned";

        await issuedBook.save();

        res.json({
            message: "Book Returned Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
app.get("/overduebooks", async (req, res) => {

    try {

        const today = new Date();

        const books = await IssuedBook.find({

            returnDate: { $lt: today },

            status: "Issued"

        });

        res.json(books);

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

});
app.get("/reports", async (req, res) => {

    try {

        const totalBooks = await Book.countDocuments();

        const totalStudents = await Student.countDocuments();

        const issuedBooks = await IssuedBook.countDocuments({
            status: "Issued"
        });

        const overdueBooks = await IssuedBook.countDocuments({
            status: "Issued",
            returnDate: { $lt: new Date() }
        });

        const books = await Book.find().limit(5);

        const students = await Student.find().limit(5);

        const issued = await IssuedBook.find()
            .sort({ issueDate: -1 })
            .limit(5);

        const overdue = await IssuedBook.find({
            status: "Issued",
            returnDate: { $lt: new Date() }
        });

        res.json({

            totalBooks,
            totalStudents,
            issuedBooks,
            overdueBooks,

            books,
            students,
            issued,
            overdue

        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
app.post("/studentlogin", async (req, res) => {

    try {

        const { email, password } = req.body;

        // Email check
        const student = await Student.findOne({ email });

        if (!student) {

            return res.status(404).json({

                message: "Student not found"

            });

        }

        // Password check
        if (student.password !== password) {

            return res.status(401).json({

                message: "Invalid Password"

            });

        }

        // Login Success
        res.status(200).json({

            message: "Login Successful",

            student: {

                _id: student._id,

                name: student.name,

                email: student.email,

                studentId: student.studentId,

                department: student.department,

                semester: student.semester

            }

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

});
app.get("/studentdashboard/:id", async (req, res) => {

    try {

        const studentId = req.params.id;

        const availableBooks = await Book.countDocuments({

            quantity: { $gt: 0 }

        });

        const myIssuedBooks = await IssuedBook.countDocuments({

            studentId: studentId,

            status: "Issued"

        });

        const today = new Date();

        const overdue = await IssuedBook.find({

            studentId: studentId,

            status: "Issued",

            returnDate: { $lt: today }

        });

        let myFine = 0;

        overdue.forEach(book => {

            const lateDays = Math.floor(

                (today - new Date(book.returnDate)) /

                (1000 * 60 * 60 * 24)

            );

            myFine += lateDays * 50;

        });

        const issuedBooks = await IssuedBook.find({

            studentId: studentId

        }).sort({ issueDate: -1 });

        res.json({

            availableBooks,

            myIssuedBooks,

            myOverdueBooks: overdue.length,

            myFine,

            issuedBooks

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

});
// ==========================
// Student Issued Books
// ==========================

app.get("/studentissuedbooks/:id", async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const books = await IssuedBook.find({
            studentId: student.studentId
        }).sort({ issueDate: -1 });

        res.json(books);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});


// ==========================
// Student Overdue Books
// ==========================

app.get("/studentoverdue/:id", async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const books = await IssuedBook.find({
            studentId: student.studentId,
            status: "Issued"
        });

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const overdue = [];

        books.forEach(book => {

            const returnDate = new Date(book.returnDate);
            returnDate.setHours(0, 0, 0, 0);

            if (returnDate < today) {

                const lateDays = Math.floor(
                    (today - returnDate) / (1000 * 60 * 60 * 24)
                );

                overdue.push({

                    _id: book._id,
                    studentName: book.studentName,
                    studentId: book.studentId,
                    bookTitle: book.bookTitle,
                    isbn: book.isbn,
                    issueDate: book.issueDate,
                    returnDate: book.returnDate,
                    lateDays: lateDays,
                    fine: lateDays * 50,
                    status: "Overdue"

                });

            }

        });

        res.json(overdue);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
app.get("/studentprofile/:id", async(req,res)=>{

    try{

        const student = await Student.findById(req.params.id);

        res.json(student);

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }

});
app.put("/studentprofile/:id", async(req,res)=>{

    try{

        await Student.findByIdAndUpdate(

            req.params.id,

            req.body

        );

        res.json({

            message:"Profile Updated Successfully"

        });

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }

});app.put("/changepassword/:id", async (req, res) => {

    try {

        const { currentPassword, newPassword } = req.body;

        const student = await Student.findById(req.params.id);

        if (!student) {

            return res.status(404).json({

                message: "Student not found"

            });

        }

        if (student.password !== currentPassword) {

            return res.status(400).json({

                message: "Current password is incorrect"

            });

        }

        student.password = newPassword;

        await student.save();

        res.json({

            message: "Password changed successfully"

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

});

app.get("/dashboard", async (req, res) => {

    const totalBooks = await Book.countDocuments();

    const totalStudents = await Student.countDocuments();

    const issuedBooks = await IssuedBook.countDocuments({
        status: "Issued"
    });

    const returnedBooks = await IssuedBook.countDocuments({
        status: "Returned"
    });

    const overdueBooks = await IssuedBook.countDocuments({
        status: "Overdue"
    });

    // Calculate total fine from overdue records
    const overdue = await IssuedBook.find({
        status: "Overdue"
    });

    const totalFine = overdue.reduce((sum, b) => {
        const fineVal = typeof b.fine === 'number' ? b.fine : (typeof b.lateDays === 'number' ? b.lateDays * 50 : 0);
        return sum + fineVal;
    }, 0);

    res.json({

        totalBooks,
        totalStudents,
        issuedBooks,
        returnedBooks,
        overdueBooks,
        totalFine

    });

});
app.post("/assistant", async (req, res) => {

    try {

        const question = (req.body.question || "").trim();

        if (!question) {
            return res.json({
                reply: "Please type a question or say hello. I can help with book recommendations, authors, categories, and library topics."
            });
        }

        const greetingRegex = /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/i;
        const recommendRegex = /\b(recommend|suggest|what should i read|suggestion|best books|recommendations|books to read)\b/i;
        const authorRegex = /\b(author|written by|who (wrote|is author)|writer|by whom)\b/i;
        const fineRegex = /\b(fine|penalty|due amount|late fee|late charge|how much do i owe)\b/i;

        if (greetingRegex.test(question)) {
            return res.json({
                reply: "Hello! I’m your Library Assistant. Ask me to recommend books, search by title or author, or explore categories."
            });
        }

        if (fineRegex.test(question)) {
            return res.json({
                reply: "I can help you find books and authors. For your exact fine amount, please check your student profile or overdue section because I need account details to calculate it."
            });
        }

        // Search books in MongoDB
        const books = await Book.find({

            $or: [

                { title: { $regex: question, $options: "i" } },

                { author: { $regex: question, $options: "i" } },

                { category: { $regex: question, $options: "i" } }

            ]

        });

        if (books.length === 0) {
            const suggestions = await Book.find({ quantity: { $gt: 0 } }).sort({ quantity: -1 }).limit(5);

            if (recommendRegex.test(question) && suggestions.length) {
                const suggestedText = suggestions.map((book, index) =>
                    `${index + 1}) ${book.title} by ${book.author} (${book.category}) - ${book.quantity} copies available`
                ).join("\n");

                return res.json({
                    reply: `I couldn't find an exact match for that search, so here are a few recommended books currently available:\n\n${suggestedText}`
                });
            }

            return res.json({
                reply: "I didn't find any books that match that phrase. Try asking for a book title, author name, or category like \"recommend books\"."
            });
        }

        const topBooks = books.slice(0, 5);
        let reply = "";

        if (recommendRegex.test(question)) {
            reply = "Here are some book recommendations based on your request:\n\n";
            reply += topBooks.map((book, index) =>
                `${index + 1}) ${book.title} by ${book.author} (${book.category}) - ${book.quantity} copies available`
            ).join("\n");
        } else if (authorRegex.test(question)) {
            reply = "I found these authors and books:\n\n";
            reply += topBooks.map((book, index) =>
                `${index + 1}) ${book.author} — \"${book.title}\" (${book.category})`
            ).join("\n");
        } else {
            reply = "I found these books that match your search:\n\n";
            reply += topBooks.map((book, index) =>
                `${index + 1}) \"${book.title}\" by ${book.author} (${book.category}) - ${book.quantity} copies`
            ).join("\n");
        }

        return res.json({ reply });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            reply: "Sorry, something went wrong. Please try again."
        });
    }
});
// ==========================
// Start Server
// ==========================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});