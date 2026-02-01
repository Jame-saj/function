// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.
let sum = 0;
function make_avg(num)
{
  const size = num.length;
  for (const numbers of num)
  { 
     sum = sum + numbers;
  }
   const average = sum / size;
  return average;

}
const array = [1,1,1,1,1,1];
const display = make_avg(array);
console.log(display);