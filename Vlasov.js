const concatenateStrings = (str1, str2) => (str1 + str2).replace(/\s/g, '');


const getStringLength = str => str.length;

const getStringFromTemplate = (firstName, lastName) => `Hello, ${firstName} ${lastName}!`;

const getChar = (str, index) => str[index - 1];

const removeFirstOccurrences = (str, substr) => {
    
    let start = str.indexOf(substr);
    let end = start + substr.length;

    // Если перед и после пробел
    if ((start > 0 && str[start - 1] === ' ') && (end < str.length && str[end] === ' ')) {
        start--; // то выбираем индекс с пробелом (можно и end++;)       
    }
    return str.slice(0, start) + str.slice(end);
}
console.log(removeFirstOccurrences('To be or not to be', 'not'));

const getRectangleString = (width, height) => {
    if (width < 1 || height < 1) {
        return '';
    }
    
    let result = '';
    
    for (let row = 0; row < height; row++) {
        if (row === 0 || row === height - 1) {
            result += '*'.repeat(width) + '\n';
        } else {
            if (width === 1) {
                result += '*\n';
            } else {
                result += '*' + ' '.repeat(width - 2) + '*\n';
            }
        }
    }
    
    return result.trim();
};
