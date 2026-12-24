// Remove Largest Element In An Array

// create a function and assign parameter datatype as numberarray and return type as number
function removelargestelement(arr:number[]):number[]
{
// create a variable maxvalue and assign value as first element in the array
    let maxvalue=arr[0];
// create a variable maxindex and assign value as first element index in the array
    let maxindex=0
// create a loop and initilize i value as 0 and condition of until i less than length of the array, increment it by i++
    for(let i=0; i<arr.length;i++)
    {
// Write a if condition if first value is greater than maxvalue
        if(arr[i]>maxvalue)
        {
// then assign first index value to max value
            maxvalue=arr[i]
// then assign i index as minindex
            maxindex=i
        }
    }
// remove / splice(maxindex value) from array
    arr.splice(maxindex,1)  
// return array
    return arr
}

// create a array and call the function with number array datatype as the argument
const arr=[1,2,3,35,3,5]
console.log(removelargestelement(arr))
