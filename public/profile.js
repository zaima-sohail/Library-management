const student = JSON.parse(localStorage.getItem("student"));

const form = document.getElementById("profileForm");

const name = document.getElementById("name");
const email = document.getElementById("email");
const studentId = document.getElementById("studentId");
const department = document.getElementById("department");
const semester = document.getElementById("semester");
const phone = document.getElementById("phone");
const address = document.getElementById("address");

const message = document.getElementById("message");

async function loadProfile(){

    const response = await fetch("/studentprofile/" + student._id);

    const data = await response.json();

    name.value = data.name;
    email.value = data.email;
    studentId.value = data.studentId;
    department.value = data.department;
    semester.value = data.semester;
    phone.value = data.phone;
    address.value = data.address;

}

form.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const payload = {

        name:name.value,

        email:email.value,

        department:department.value,

        semester:semester.value,

        phone:phone.value,

        address:address.value

    };

    const response = await fetch("/studentprofile/" + student._id,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(payload)

    });

    const result = await response.json();

    message.style.color="lime";

    message.textContent=result.message;

});

loadProfile();