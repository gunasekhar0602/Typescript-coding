// Removing The Duplicates In String

// create a function called removeduplicate with string datatype as parameter and string as the return datatype
function removeduplicate(str:string):string
{
// create a variable called result and assign value as the empty string
    let result=''
// create a for loop initilaize i value as 0, condition i lessthan string length, increment it by i++
    for(let i=0; i<str.length; i++)
    {
// create a varible called char and assign the value as str[i] and create another varible called isseen and assign value as false
        const char=str[i]
        let isseen=false
// create a for loop initilaize j value as 0, condition j lessthan string length, increment it by j++
        for(let j=0; j<str.length; j++)
        {
// write a if condition (if result[j]===char) mention isseen equal to true and break
            if(result[j]===char)
            {
                isseen=true;
                break;
            }
        }
// write a if condition (if not isseen), add the char to result
        if(!isseen)
        {
            result+=char
        }
    }
// retutn result
    return result
}

// call the function by string as argument
console.log(removeduplicate('Apple'))
