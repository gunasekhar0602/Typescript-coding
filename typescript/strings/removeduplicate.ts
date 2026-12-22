// create a function called removeduplicates with string as parameter and return type as string
function removeduplicates(str:string):string
{
// create a variable called result
    let result='';
// create a for loop initialize i equal to 0, condition i lessthan length of the string and increament by i++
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
