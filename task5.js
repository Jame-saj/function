// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd
function odd_even(number)
{
  if (number % 2 === 0)
  {
    console.log('This is even number')
    return "even";
  }
  else
  {
    console.log("this  is an odd number");
    return "odd";
  }

}
const display = odd_even(20);
console.log(display);

