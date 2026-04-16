function stringLengthFrequency(arr) {
    // Check array
    if (!arr || arr.length === 0) {
        return [];
    }
    const map = {};
    for (const str of arr){
        const strLen = str.length;
        // check length of each string and count how many time it was seen
        if (map[strLen] === undefined) { // 1st time
            map[strLen] = 1;
        } else { // more than 1
            map[strLen] += 1;
        }
    }
    // Find the maximum frequency
    const maxFreq = Math.max(...Object.values(map));
    
    // Collect all lengths that have the max frequency
    const mostFreqLengths = new Set(
        Object.keys(map)
        .filter((len) => map[len] === maxFreq)
        .map(Number)
    );
    return arr.filter((str) => mostFreqLengths.has(str.length));
}
module.exports = stringLengthFrequency;