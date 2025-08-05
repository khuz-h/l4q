function countVowels (sentence){
    let count = 0;
    let vowels = "aeiouAEIOU";
    
    for (let char of sentence){
        if (vowels.includes(char)){
            count++;
        }
    }
}
return count;
let input = "Coding is actually very draining MAN!"
console.log ("Total Vowels:", countVowels(input));