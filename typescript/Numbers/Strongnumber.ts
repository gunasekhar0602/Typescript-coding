// create a function factorial
function factorial(n:number)
{
// if number is 1 we need to return 1
  if(n===1)
  {
    return 1
  }
  
// create a variable called result and assign value as 1 
  let result=1

// write a for loop initialize i=2 and until i<=number and increment it by 1
  for(let i=2; i<=n; i++)
  {
    // add result*i for result
    result=result*i
  }
  // retrun result
  return result
}

// create another function called strong number, return boolean datatype
  function strongnumber(num:number):boolean
  {
    // if num is lessthan OR equal to zero it should retrun false
    if(num<=0)
    {
      return false
    }

    // create a variable called sum and assign value as 0
    // create temp varaible and assign num as value
    let sum=0
    let temp=num

    // untill temp is lessthan 0 the loop should continue
    while(temp>0)
    {
      // create the digit variable and extract each digit from the number
      const digit=temp%10
      // add factotrial of the digit to the sum
      sum+=factorial(digit)
      // Removing the last digit of the number
      temp=Math.floor(temp%10)
    }
    return sum=num
  }
console.log(strongnumber(1))
