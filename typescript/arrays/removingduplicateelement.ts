// Remove Duplicate Values In The Array

// create a function and assign parameter datatype as numberarray and return type as numberarray
function removeduplicate(arr:number[]):number[]
{
// create two for loops, compare two loops
    for(let i=0; i<=arr.length; i++)
    {
        for(let j=i+1; j<=arr.length; j++)
        {
// write a if condition if arr[i]===arr[j], splice 1 element at index j
            if(arr[i]===arr[j])
            {
                arr.splice(j, 1)
            }
            j++
        }
    }
    return arr
}

// create a array and call the function with number array datatype as the argument
const arr=[1,2,3,22,33,33,44,3,2,2,3]
console.log(removeduplicate(arr))
