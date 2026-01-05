let sentence = " I love JavaScript";
let low_sentence = sentence.toLowerCase();
let i = low_sentence.replaceAll("i", 1);
let a = i.replaceAll("a", 4);
let o = a.replace("o", 0);
let e = o.replace("e", 3);
console.log(e);
//this works as intended
/*alternatively,  Take the following steps:
 1. Create the previously specified string, and convert it to lowercase.
 2. Create an array containing the vowels: a, e, i, o, u. 
3. Loop through each letter you have in the array, and output the current letter 
into the console so that you can see which letter will be converted.
 4. Within the loop, using replaceAll() update each vowel substring with the 
index value of the letter from the vowel array.
 Using replace() will only replace the first occurrence; 
if you use replaceAll() this will update all matching 
results.
 5. Once the loop completes output the result of the new string into the console. */
