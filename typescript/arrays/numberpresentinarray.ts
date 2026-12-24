// Number Present In Array

// create a function called numberpresentORnot with parameter as numberarray datatype and return type as boolean
function numberpresentORnot(arr:number[]):boolean
{
// create a variable called findnum and assign value
    let findnum:number=3;
// create for of loop and verify each num in the array with findnum. 
    for(const num of arr)
    {
// write a if condition. if findnum===num. (if it is present), return true, else retrun false
        if(findnum===num)
        {
            return true
        }
    }
    return false 
}

// create a array and call the function with number array datatype as the argument
const arr=[1,2,3,4,5]
console.log(`the element 3 ${numberpresentORnot(arr)? "is there":"is not there"}`)
