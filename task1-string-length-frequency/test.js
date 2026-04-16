const stringLengthFrequency = require("./solution");
// Unit test
let passed = 0;
let failed = 0;
 
function assertEqual(label, actual, expected) {
  if (JSON.stringify(actual) === JSON.stringify(expected)) {
    console.log(`PASS: ${label}`);
    passed++;
  } else {
    console.log(`FAIL: ${label}`);
    console.log(`   got:      ${JSON.stringify(actual)}`);
    console.log(`   expected: ${JSON.stringify(expected)}`);
    failed++;
  }
}

// Test Cases
// Test 1 – Example
assertEqual( "Test1", stringLengthFrequency(["a", "ab", "abc", "cd", "def", "gh"]), ["ab", "cd", "gh"] );
 
// Test 2 – All strings same length
assertEqual("Test2", stringLengthFrequency(["abc", "def", "xyz"]), ["abc", "def", "xyz"]);

// Test 3 – Single element
assertEqual("Test3", stringLengthFrequency(["abc"]), ["abc"]);

// Test 4 – Empty array
assertEqual("Test4", stringLengthFrequency([]), []);
 
// Test 5 – Tie: two lengths with equal frequency
assertEqual("Test5", stringLengthFrequency(["a", "b", "abc", "def"]), ["a", "b", "abc", "def"]);
 
// Test 6 – All unique lengths
assertEqual("Test6", stringLengthFrequency(["a", "ab", "abc", "abcd"]), ["a", "ab", "abc", "abcd"]);
 
// Test 7 – Strings with spaces
assertEqual("Test7", stringLengthFrequency(["a b", "c d", "ef"]), ["a b", "c d"]);

// Test 8 – Strings with special characters
assertEqual("Test8", stringLengthFrequency(["ab!", "cd!", "ef"]), ["ab!", "cd!"]);
 
console.log(`\nResults: ${passed} passed, ${failed} failed`);