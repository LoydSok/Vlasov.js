const concatenateStrings = (str1, str2) => (str1 + str2).replace(/\s/g, '');


const getStringLength = str => str.length;

const getStringFromTemplate = (firstName, lastName) => `Hello, ${firstName} ${lastName}!`;

const getChar = (str, index) => str[index - 1];

const removeFirstOccurrences = (str, substr) => {
    const index = str.indexOf(substr);
    if (index === -1) {
        return str;
    }
    return str.slice(0, index) + str.slice(index + substr.length);
};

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
