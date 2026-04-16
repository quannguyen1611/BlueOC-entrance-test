function sumTopTwo(arr){
    if (!arr || arr.length < 2) {
         throw new Error("Array must contain at least two elements.");
    }
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for (const num of arr) {
        if (!Number.isInteger(num)) {
            throw new Error("Must be an int.");
        }
        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } else if (num > secondLargest) {
            secondLargest = num;
        }
    }
    const sum = largest + secondLargest;
    return sum;
}
module.exports = sumTopTwo;