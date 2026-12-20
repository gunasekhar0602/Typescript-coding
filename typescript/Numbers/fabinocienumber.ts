// Fabinocie Number

// create a function with fabinocie with number as parameter and return type as number
function fabinocie(num:number):number
{
// if number is lessthan 1, return 0
    if(num<1)
    {
        return 0
    }
// if number is equal to 1, return 1
    if(num===1)
    {
        return 1
    }
// create varaibles and assign values. Previous equal to 0, current equal to 1
    let pre=0;
    let current=1;
// create a for loop initialize i value equal to 1, condition is i lessthan equal to number and incremeni it by i++
    for(let i=2; i<=num; i++ )
    {
// create variable called next and value as previous + current
        const next=pre+current
// assign current to previous and next to current
        pre=current
        current=next
    }
// return current
    return current
}

// call the function with number datatype as argument
console.log(fabinocie(2))
