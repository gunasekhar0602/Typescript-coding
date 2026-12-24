// Sorting Array

// create a function called sortedarray with numberarray datatype as parameter and return type as number array
function sortedArray(arr: number[]): number[]
{
// create two for loops for comparing the values with each other
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
// write a if condition for comparing values. //change '>' to '<' for descending order
            if (arr[i] > arr[j])
            {
                const temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }
// return array
    return arr;
}

// create a array and call the function with number array datatype as the argument
const arr = [9, 3, 5, 2];
console.log(sortedArray(arr));
