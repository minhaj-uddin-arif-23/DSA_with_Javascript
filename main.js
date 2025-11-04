// lookup table
const students = [
  { id: "stu_001", name: "Aisha Rahman", age: 14 },
  { id: "stu_002", name: "Rafiul Hasan", age: 15 },
  { id: "stu_003", name: "Mitu Akter", age: 13 },
  { id: "stu_004", name: "Jamil Ahmed", age: 16 },
  { id: "stu_005", name: "Sneha Roy", age: 14 },
];
// o(n)
const lookupTable = students.reduce((table, student) => {
  table[student.id] = student;

  return table;
}, {});
// console.log(lookupTable);
//  less efficient
const findSingleStudent = students.find((value) => value.id === "stu_001");
// console.log(findSingleStudent);

// efficient way to find the single data
const findOneStudent = lookupTable["stu_004"];
// console.log(findOneStudent);
for (let i in lookupTable) {
  console.log(lookupTable[i]);
}
// aggregate the data
