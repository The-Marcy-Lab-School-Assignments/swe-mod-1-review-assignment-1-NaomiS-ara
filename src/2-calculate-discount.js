/* 
Analyze the following code. Identify the bug and fix it. Then, below, explain what the bug was using scope terminology.

<discountRate was declared using const inside the if/else blocks.
Variables declared with const (or let) are block scoped, meaning they only exist inside the { } where they are declared.
Outside the block, the name discountRate is not defined at all. So it fails because discountRate is not in the local scope, not in an outer scope, and not global → it is undefined.
>


*/
const calculateDiscount = (price) => {
  let discountRate;
  if (price > 100) {
    discountRate = 0.1;
  } else {
    discountRate = 0.05;
  }

  const discount = price * discountRate;
  return price - discount;
};

console.log(calculateDiscount(150)); // This should print 135
