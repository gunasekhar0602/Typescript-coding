// Largest Number In The Array

// create a function and assign parameter datatype as number array and return type as number and undefined
function maxvalueinarray(arr:number[]):number|undefined
{
// if length of array is 0, return undefined
    if(arr.length===0)
    {
        return undefined
    }
// create a variable called maxvalue and assign value as arr[0] - first element
    let maxvalue=arr[0]
// create for of loop and verify each num in the array with maxvalue. 
    for(let num of arr)
    {
// If num is greater than maxvalue. then assign num value as maxvalue. retrun maxvalue
        if(num>maxvalue)
        {
            maxvalue=num;
        }
    }
    return maxvalue
}

// create a array and call the function with number array datatype as the argument
let arr:number[]=[7,8,6,9,7,6,5]
console.log(maxvalueinarray(arr))
