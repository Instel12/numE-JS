const dictionary = [
    "a","b","c","d","e","f","g","h","i","j","k","l","m",
    "n","o","p","q","r","s","t","u","v","w","x","y","z",
    "0","1","2","3","4","5","6","7","8","9",
    "!","@","#","$","%","^","&","*","(",")",
    "-","_","=","+","[","]","{","}","|","\\",
    ":",";","'","\"",",",".","/","?","<",">",
    "~","`"," ",
    "§","±","µ","¢","£","¥","€","°","©","®",
    "™","¿","¡","•","…","‹","›","¶","ß","þ",
    "ð","ø","å","æ","œ","ƒ","∂","∆","∞","√",
    "≈","≠","≤","≥","÷","×","¤"
];

// zerostuff function
function zerostuff(n) {
    const s = n.toString();
    return s.length > 1 ? s : "0" + s;
}

function encode(str) {
    let current = "";
    for (const char of str) {
        const index = dictionary.indexOf(char);
        if (index === -1) throw new Error(`Character "${char}" not in dictionary`);
        current += zerostuff(index);
    }
    return current;
}

function decode(str) {
    let decoded = "";
    for (let i = 0; i < str.length; i += 2) {
        const chunk = str.slice(i, i + 2);
        const index = parseInt(chunk, 10);
        decoded += dictionary[index];
    }
    return decoded;
}
