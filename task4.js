// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

function count_zero(number) {
  let count = 0;
  for (const num of number) {
    if (num ==='0') {
      count++;
    }
    else {
      continue;
    }
  }
    return count;
}
const str ='11110011';
const str1 = count_zero(str);
  console.log(str1);
