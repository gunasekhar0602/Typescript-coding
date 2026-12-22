function removeduplicate(str:string):string
{
    let result=''

    for(let i=0; i<str.length; i++)
    {
        const char=str[i]
        let isseen=false

        for(let j=0; j<str.length; j++)
        {
            if(result[j]===char)
            {
                isseen=true;
                break;
            }
        }

        if(!isseen)
        {
            result+=char
        }
    }

    return result
}
console.log(removeduplicate('Apple'))
