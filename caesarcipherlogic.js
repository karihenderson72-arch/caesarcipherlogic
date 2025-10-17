/*
* Exercise 7: Meeting Again with Caesar's Best Friend
 * 
 * QUESTIONS & ANSWERS:
 * 
 * Q1: What advantage does using a loop provide over manually encrypting each letter?
 * A1: The primary advantage is 
 **efficiency and scalability**.
   A loop automates the repetitive encryption process for every character, eliminating manual steps and making the code instantly applicable to messages of any length without modification.
 * 
 * Q2: Explain the role of % alphabet.length in our loop. How does it aid in the encryption process?
 
  * A2: The **% alphabet.length** (modulo operator) ensures the calculated new index **wraps around** to the beginning of the alphabet when the shift value moves past the last letter ('Z'). This is critical for the Caesar Cipher to work correctly, as it prevents the index from going out of bounds and ensures 'Z' shifted by 1 becomes 'A'.*/

const friend = "BRUTUS";
const shiftValue = 3;
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Variable to store the encrypted name
let encryptedName = "";

// Step 2: Loop to perform the Caesar Cipher
for (let i = 0; i < friend.length; i++) {
    const currentLetter = friend[i];

    // 1. Get the index of the letter
    const currentIndex = alphabet.indexOf(currentLetter);

    // Check if the character is in the alphabet (to skip spaces/punctuation if any)
    if (currentIndex === -1) {
        encryptedName += currentLetter;
        continue;
    }

    // 2. Calculate the new, shifted index using the modulo operator for wrap-around
    const newIndex = (currentIndex + shiftValue) % alphabet.length;

    // 3. Get the new (encrypted) letter and append it
    const encryptedLetter = alphabet[newIndex];
    encryptedName += encryptedLetter;
}

console.log("The encrypted name is:", encryptedName); // Output: EUXWXV
