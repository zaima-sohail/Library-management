const form=document.getElementById("studentForm");

const tableBody=document.getElementById("studentTableBody");

const search=document.getElementById("search");

const nameInput=document.getElementById("name");
const emailInput=document.getElementById("email");
const passwordInput=document.getElementById("password");
const studentIdInput=document.getElementById("studentId");
const departmentInput=document.getElementById("department");
const semesterInput=document.getElementById("semester");
const phoneInput=document.getElementById("phone");
const addressInput=document.getElementById("address");

let students=[];

let editingId=null;

form.addEventListener("submit",saveStudent);

async function saveStudent(e){

e.preventDefault();

const student={

name:nameInput.value,

email:emailInput.value,

password:passwordInput.value || (editingId ? students.find(s=>s._id===editingId)?.password || "" : ""),

studentId:studentIdInput.value,

department:departmentInput.value,

semester:semesterInput.value,

phone:phoneInput.value,

address:addressInput.value

};

let response;

if(editingId){

response=await fetch("/students/"+editingId,{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(student)

});

editingId=null;

document.querySelector("button").textContent="Add Student";

}

else{

response=await fetch("/addstudent",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(student)

});

}

const result=await response.json();

alert(result.message);

form.reset();

loadStudents();

}

async function loadStudents(){

const response=await fetch("/students");

students=await response.json();

renderStudents(students);

}

function renderStudents(data){

tableBody.innerHTML="";

data.forEach((student,index)=>{

tableBody.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${student.name}</td>

<td>${student.studentId}</td>

<td>${student.email}</td>

<td>${student.phone}</td>

<td>${student.department}</td>

<td>${student.semester}</td>

<td>${student.address}</td>

<td>

<button class="edit" data-id="${student._id}">Update</button>

<button class="delete" data-id="${student._id}">Delete</button>

</td>

</tr>

`;

});

}

tableBody.addEventListener("click",async(e)=>{

const id=e.target.dataset.id;

if(e.target.classList.contains("edit")){

const student=students.find(s=>s._id===id);

editingId=id;

nameInput.value=student.name;

emailInput.value=student.email;

passwordInput.value=student.password || "";

studentIdInput.value=student.studentId;

departmentInput.value=student.department;

semesterInput.value=student.semester;

phoneInput.value=student.phone;

addressInput.value=student.address;

document.querySelector("button").textContent="Update Student";

}

if(e.target.classList.contains("delete")){

if(!confirm("Delete Student?")) return;

await fetch("/students/"+id,{

method:"DELETE"

});

loadStudents();

}

});

if(search){
search.addEventListener("keyup",()=>{

const keyword=search.value.toLowerCase();

const filtered=students.filter(student=>

student.name.toLowerCase().includes(keyword)||

student.studentId.toString().includes(keyword)||

student.email.toLowerCase().includes(keyword)||

student.department.toLowerCase().includes(keyword)

);

renderStudents(filtered);

});
}

loadStudents();