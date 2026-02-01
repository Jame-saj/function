// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function number(num)
{
  if (num % 2 === 1)
  {
    const numbs = num * 2;
    return numbs;
  }
  else
  {
    const numbs = num / 2;
    return numbs;
    
  }
}
const category = number(11);
console.log(category);