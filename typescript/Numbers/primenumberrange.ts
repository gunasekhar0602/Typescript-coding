// Prime Number Range

// create a function with name isprime and mention paramter with number datatype and return type as boolean
function isprime(num:number):boolean
{
// write a if condition if number is lessthan OR equal to 1, return false (it is not a prime)
    if(num<=1)
    {
        return false
    }
// write a if condition if number is equal to 2, return true (it is prime)
    if(num===2)
    {
        return true
    }
// create a const variable called square and capture the square of the number
    const square=Math.sqrt(num)
// Write a for loop with intializer i value equal to 2, condition i lessthan equal to square, increment it by i++
    for(let i=2; i<=square; i++)
    {
// if num is divided by i equal to zero, return false (it is not a prime)
        if(num%i===0)
        {
            return false
        }
    }
// if num is divided by i is not equal to zero, return true (it is a prime)
    return true
}

// create function with name primenumberrange with parameters as start and end with number as datatype
function primenumberrange(start:number,end:number)
{
// Write a for loop with intializer i value equal to start and condition i lessthan equal to end and increment by i++
    for(let i=start;i<=end;i++)
    {
// write a if condition and mention the isprimenumber function
// if the i is satifying the isprimenumber function
        if(isprimenumber(i))
        {
// print the i number, if the i is satifying the isprimenumber function
            console.log(i)
        }
    }
}

// call the function by passing the arguments number datatype
primenumberrange(1,77)
