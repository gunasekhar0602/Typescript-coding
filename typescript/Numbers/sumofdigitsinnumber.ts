function sumofnum(num:number):number
{
    let sum=0;
    let temp=num

    while(temp>0)
    {
        let digit=temp%10
        sum+=digit
        temp=Math.floor(temp/10)
    }
    return sum
}

console.log(sumofnum(919191))
