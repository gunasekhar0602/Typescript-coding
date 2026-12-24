function removeduplicate(arr:number[]):number[]
{

    for(let i=0; i<=arr.length; i++)
    {
        for(let j=i+1; j<=arr.length; j++)
        {
            if(arr[i]===arr[j])
            {
                arr.splice(j, 1)
                j--
            }
        }
    }
    return arr

}
const arr=[1,2,3,22,33,33,44,3,2,2,3]
console.log(removeduplicate(arr))
