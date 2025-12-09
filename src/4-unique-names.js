const uniqueNames = (names) => {
 const seen = new Set();         
const result = [];
  for (let i = 0; i < names.length; i++) {
    const originalName = names[i];
    const lower = originalName.toLowerCase();


    if (!seen.has(lower)) {
      seen.add(lower);           
      result.push(originalName); 
    }
  }

  return result;

};

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));


console.log(uniqueNames(["ALEX", "Alex", "alex", "AlEx"]));

