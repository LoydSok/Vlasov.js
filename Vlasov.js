const containsChar = (str, char) => str.includes(char);

// Примеры вызова:
console.log(containsChar('hello', 'e')); // true
console.log(containsChar('world', 'z')); // false
console.log(containsChar('Hello', 'h')); // false


const reverse = (str) => str.split('').reverse().join('')

// Примеры вызова:
console.log(reverse('listen')); // 'netsil'
console.log(reverse('hello')); // 'olleh'


const wordsToRegister = (str) => {

    let result = '';
    let charCount = 0;

    for (let i = 0; i < str.length; i++)
    {
        const char = str[i];

        if (char === ' ')
        {
            result += ' ';
        }
        else
        {
            if (charCount % 2 === 0)
            {
                result += char.toLowerCase();
            }
            else
            {
                result += char.toUpperCase();
            }
            charCount++;
        }
    }
    return result;
}

// Примеры вызова:
console.log(wordsToRegister('hello')); // 'hElLo'
console.log(wordsToRegister('test test')); // 'tEsT tEsT'


const sumOfDigitsInString = (str) => {
    let sum = 0;
    for (let char of str)
    {
        if (/\d/.test(char))
        {
            sum += parseInt(char, 10);
        }
    }
    return sum;
}

// Примеры вызова:
console.log(sumOfDigitsInString('abc123')); // 6
console.log(sumOfDigitsInString('5 apples and 3 oranges')); // 8


const checkChars = (str, targetChar, replacementChar) => {
    if (!str.includes(targetChar))
    {
        return 'Error';
    }
    return str.split(targetChar).join(replacementChar);
}

// Примеры вызова:
console.log(checkChars('Test!', '!', '?')); // 'Test?'
console.log(checkChars('Hello world', 'a', 'b')); // 'Error'
console.log(checkChars('hexlet', 'e', 'o')); // 'hoxlot'
