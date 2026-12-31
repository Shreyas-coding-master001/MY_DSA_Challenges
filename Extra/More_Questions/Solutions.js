/**
 * 13. Roman to Integer
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
    const romanMap = new Map([
        ["I", 1],
        ["V", 5],
        ["X", 10],
        ["L", 50],
        ["C", 100],
        ["D", 500],
        ["M", 1000]
    ]);

    let previous = 0, sum = 0;
    for (let i = s.length - 1; i >= 0; i--) {
        let ditto = s[i];
        let num = romanMap.get(ditto);
    
        if (previous > num && i !== s.length-1) sum -= num;
        else sum += num;

        previous = num;
    }
    return sum;
};


var lengthOfLongestSubstring = function(s) {
   
};
