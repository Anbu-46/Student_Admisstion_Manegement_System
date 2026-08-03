const form = document.querySelector('form');


const studentName = document.getElementById('studentName');
const email = document.getElementById('email');
const DateofBirth = document.getElementById('DateofBirth');
const gender = document.getElementById('gender');
const PhoneNumber = document.getElementById('PhoneNumber');
const guardianName = document.getElementById('guardianName');
const parentPhoneNumber = document.getElementById('parentPhoneNumber');
const age = document.getElementById('age');
const Department = document.getElementById('Department');

form.addEventListener('submit', function(event) {

  event.preventDefault();



    if (studentName.value.trim() === '') {
    alert('Please enter the student name.');
    studentName.focus();
    return;
  }
  if (email.value.trim() === '') {
    alert('Please enter the email.');
    email.focus();
    return;
  }
  if (DateofBirth.value.trim() === '') {
    alert('Please enter the date of birth.');
    DateofBirth.focus();
    return;
  }
  if (gender.value.trim() === '') {
    alert('Please select the gender.');
    gender.focus();
    return;
  }
  if (PhoneNumber.value.trim() === '') {
    alert('Please enter the phone number.');
    PhoneNumber.focus();
    return;
  }       
  if (!/^\d+$/.test(PhoneNumber.value)) {
    alert('Phone Number must contain only digits.');
    PhoneNumber.focus();
    return;
  }

  if (PhoneNumber.value.length !== 10) {
    alert("Phone Number must contain exactly 10 digits");
    PhoneNumber.focus();
    return;
  }
  if (guardianName.value.trim() === '') {
    alert('Please enter the guardian name.');
    guardianName.focus();
    return;
  }
  if (parentPhoneNumber.value.trim() === '') {
    alert('Please enter the parent\'s phone number.');
    parentPhoneNumber.focus();
    return;
  }
  if (age.value.trim() === '') {
    alert('Please enter the age.');
    age.focus();
    return;
  }
  if (Department.value.trim() === '') {
    alert('Please select the department.');
    Department.focus();
    return;
  }

  const student = {
      studentName: studentName.value,
      email: email.value,
      dateOfBirth: DateofBirth.value,
      gender: gender.value,
      phoneNumber: PhoneNumber.value,
      guardianName: guardianName.value,
      parentPhoneNumber: parentPhoneNumber.value,
      age: age.value,
      department: Department.value
  };

console.log(student);

fetch('http://localhost:3000/students', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(student)
})
.then(function(response) {
  return response.json();
})
.then(function(data) {
  console.log(data);
  alert(data.message);
});
});