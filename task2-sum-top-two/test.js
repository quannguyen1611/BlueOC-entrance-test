const sumTopTwo = require("./solution");
// Unit test
let passed = 0;
let failed = 0;

function assertEqual(label, actual, expected) {
  if (actual === expected) {
    console.log(`PASS: ${label}`);
    passed++;
    return;
  }
  console.log(`FAIL: ${label}`);
  console.log(`   expected: ${expected}`);
  console.log(`   got: ${actual}`);
  failed++;
}
 
function assertThrows(label, fn) {
  try {
    fn();
    console.log(`FAIL: ${label} (expected an error but none was thrown)`);
    failed++;
  } catch {
    console.log(`PASS: ${label}`);
    passed++;
  }
}

console.log("Running tests for Task 2: Sum of Top Two Integers\n");
 
// Test 1 – Example
assertEqual( "Test1", sumTopTwo([1, 4, 2, 3, 5]), 9 );
 
// Test 2 – Test 2 elements
assertEqual( "Test2", sumTopTwo([3, 7]), 10 );
 
// Test 3 – Negative numbers
assertEqual( "Test3", sumTopTwo([-5, -1, -3, -2]), -3 );
 
// Test 4 – Mixed positive and negative
assertEqual( "test4", sumTopTwo([-10, 5, 0, 8]), 13 );
 
// Test 5 – Duplicate max values
assertEqual( "Test5", sumTopTwo([4, 4, 1, 2]), 8 );
 
// Test 6 – Large numbers
assertEqual( "Test6", sumTopTwo([1000000, 999999, 1]), 1999999 );
 
// Test 7 – All same numbers
assertEqual( "Test7", sumTopTwo([7, 7, 7]), 14 );
 
// Test 8 – Throws on fewer than two elements
assertThrows("Throws on empty array", () => sumTopTwo([]));
assertThrows("Throws on single element", () => sumTopTwo([42]));
assertThrows("Throws on array with strings", () => sumTopTwo(["a", "b", "c"]));
assertThrows("Throws on array with floats", () => sumTopTwo([1.5, 2.5, 3]));
 
console.log(`\nResults: ${passed} passed, ${failed} failed`);