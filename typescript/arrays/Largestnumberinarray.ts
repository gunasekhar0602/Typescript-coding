function printmax(arr:number[]):number
{
    let maxvalue=arr[0]
    let maxindex=0

    for(let i=0; i<arr.length;i++)
    {
        if(arr[i]>maxvalue)
        {
            maxvalue=arr[i]
            maxindex=i
        }
    }
    return maxvalue
}

let arr=[4,4,5,4,1,3,4,5,7]
console.log(printmax(arr))
