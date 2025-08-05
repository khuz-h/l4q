let timeOfTheDay = "morning";

if(timeOfTheDay === "morning"){
    console.log("Good Morning User!");
}
else if(timeOfTheDay === "afternoon"){
    console.log("Good Afternoon User!");
}
else if(timeOfTheDay === "evening"){
    console.log("Good Evening User!");
    
}
else {
    console.log("Hello There User!");
}

switch (timeOfTheDay){
    case "morning":
        console.log("Good Morning User!");
        break;
    case "afternoon":
            console.log("Good Afternoon User!");
        break;
    case "evening":
        console.log("Good Evening User!");
        break;
    default:
        console.log("Hello There User!")
}