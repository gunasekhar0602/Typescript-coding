// create a function reversingarray with array datatype as parameter and return type as array
function reversingarray(arr1:number[]):number[]
{
    // write a if condition, array length is equal to 1, then return array
    if(arr1.length===1)
    {
        return arr1
    }
// create a variable left and assign value as 0 and create another variable right as assign value as array length-1
    var left=0;
    var right=arr1.length-1
// create a while condition (left<right), write the below condition and return array
    while(left<right)
    {
        [arr1[left],arr1[right]] = [arr1[right], arr1[left]]
        left++
        right--
    }
    return arr1
}

// call the function with array as argument
var arr1=[1,2,3,4,5,6]
console.log(reversingarray(arr1))
