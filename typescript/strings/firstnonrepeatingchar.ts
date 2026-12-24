// First Non Repeat Character

// create a function called firstnonrepeat and parameter datatype as string and return type as string OR null
function firstnonrepeat(str:string):string|null
{
// create a for loop initialize i value as 0, condition i lessthan equal to length of string and increment it by i++
    for(let i=0; i<=str.length; i++)
    {
// create a varaible called char equal mention str[i]
        const char=str[i]
// create a variable called repeatcount and initialize value as 0
        let repeatcount=0
// create a for loop initialize j value as 0, condition j lessthan equal to length of string and increment it by j++
        for(let j=0; j<=str.length; j++)
        {
// write a if condition (str[j)===char), // repeat the count by repeatcount++
            if(str[j]===char)
            {
                repeatcount++
            }
        }
// write a if condition (repeatcount===1), // return count // else return null
        if(repeatcount===1)
        {
            return char
        }
    }
    return null
}

// call the function by string a argument
console.log(firstnonrepeat("Apple"))
