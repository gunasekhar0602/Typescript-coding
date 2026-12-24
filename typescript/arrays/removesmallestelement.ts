// Remove Smallest Element In An Array

// create a function and assign parameter datatype as numberarray and return type as number
function removesmallestnumber(arr1:number[]):number[]
{
// create a variable minvalue and assign value as first element in the array
    let minvalue=arr1[0]
// create a variable minindex and assign value as first element index in the array
    let minindex=0
// create a loop and initilize i value as 0 and condition of until i less than length of the array, increment it by i++
    for(let i=0;i<arr1.length;i++)
    {
// Write a if condition. if arr[i] lessthan minvalue
        if(arr1[i]<minvalue)
        {
// then assign minvalue=arr[i]
            minvalue=arr1[i]
// then assign i index as minindex
            minindex=i
        }
    }
// remove / splice(minindex value ) from array
    arr1.splice(minindex,1)
// retrun the arr
    return arr1

}

// create a array and call the function with number array datatype as the argument
const numberss=[1,2,3,4,-5]
console.log(removesmallestnumber(numberss))
