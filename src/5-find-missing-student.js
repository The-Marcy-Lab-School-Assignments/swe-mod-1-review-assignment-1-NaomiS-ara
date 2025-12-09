const findMissingStudent = (yesterday, today) => {
   const todaySet = new Set(today);

  
  for (let i = 0; i < yesterday.length; i++) {
    const student = yesterday[i];
    if (!todaySet.has(student)) {
      return student; 
    }
  }

  
  return "";
};

console.log(findMissingStudent(
  ["Maya", "Reuben", "Sarah", "James"],
  ["Maya", "Sarah", "James"]
));


console.log(findMissingStudent(
  ["Alex", "Jordan"],
  ["Jordan", "Alex"]
));

