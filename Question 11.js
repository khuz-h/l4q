function countEachVowel(sentence){
    sentence = sentence.toLowerCase();
    let vowelsCount = {a: 0, e: 0, i: 0, o: 0, u: 0};
    for (let char of sentence){
        if (vowelsCount.hasOwnProperty(char)){

        }
        return vowelsCount;
    }
}

let input = "Its a beautiful day";
let result = countEachVowel(input);
console.log("Vowel Breakdown:", result);