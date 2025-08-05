let seconds = prompt("Enter time in seconds:");
seconds = Number(seconds);
let minutes = seconds / 60;
alert('${seconds} seconds is equal to ${minutes.toFixed(2)} minutes.')