function removeduplicates(str:string):string
{
    let result='';

    for(let i=0; i<str.length;i++)
    {
        const ch=str[i]
        let alreadyseen=false;

        for(let j=0; i<=str.length; j++)
        {
            if(result[j]===ch)
            {
                alreadyseen=true
                break
            }
        }

        if(!alreadyseen)
        {
            result+=ch
        }
        
    }
    return result
}

console.log(removeduplicates("Apple"))
