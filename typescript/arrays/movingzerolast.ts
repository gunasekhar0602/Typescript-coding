// movezerotoend

// create a function called movezerotoend with array datatype and return type as array
function movezerotoend(arr:number[]):number[]
{
// create a varailble temp and assign value as 0
    let temp=0
// create a for loop initialize i value as 0 and condition i lessthan array length and increment by i++
    for(let i=0; i<arr.length; i++)
    {
// write a if condition if arr[i] is not equal to 0, arr[temp] will equal to arr[i] and increase temp++
        if(arr[i]!==0)
        {
            arr[temp]=arr[i]
            temp++
        }
    }
// create a for loop initialize j value as temp and condition j lessthan array length and increment by j++
    for(let j=temp; j<arr.length; j++)
    {
// arr[j] equal to 0
        arr[j]=0
    }
// return arr
    return arr
}

// create a array and call the function.
const arr=[1,2,30,3,0,6,4,0,7]
console.log(movezerotoend(arr))
