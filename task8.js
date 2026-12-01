let students = [];


function addStudent(student) {
    students.push(student);
}


function listAll() {
    students.forEach(student => {
        console.log(`ID: ${student.id}, Name: ${student.name}, Year: ${student.year}`);
    });
}


function removeById(id) {

    students = students.filter(student => student.id !== id);
}




addStudent({ id: 1, name: "Anong", year: 2 });
addStudent({ id: 2, name: "Somchai", year: 3 });
addStudent({ id: 3, name: "Malee", year: 1 });


removeById(2);


listAll();

/* 
💡 LIMITATION COMMENT :
DATABASE IS NOT GONE BUT RAM DOES WHEN SOMETHING BAD HAPPENS
*/
