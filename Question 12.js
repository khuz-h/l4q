console.log("All Todos:");
todos.forEach (todo => {
    console.log('- ${todo.description} (Due: ${todo.dueDate)'))

const incompleteTodos = todos.filter(todo => !todo.done);
console.log("\nIncomplete Todos:");
console.log(incompleteTodos);

const garbageTodo = todos.find(todo => todo.description === "Clean the garbage");
console.log("\nFound Todo:");
console.log(garbageTodo);

