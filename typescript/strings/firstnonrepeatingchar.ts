function firstnonrepeat(str:string):string|null
{
    for(let i=0; i<=str.length; i++)
    {
        const char=str[i]
        let repeatcount=0

        for(let j=0; j<=str.length; j++)
        {
            if(str[j]===char)
            {
                repeatcount++
            }
        }
        if(repeatcount===1)
        {
            return char
        }
    }
    return null
    
}
console.log(firstnonrepeat("Apple"))
