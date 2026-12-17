// Collect print operations to run later
let ops = []
for(let i = 0; i < 10; i++) 
  // Add function that prints 'Operation N' to 'ops'
  ops.push(() => 
    console.log("Operation " + i));

// Iterate over all the functions and run them!
for(var j = 0; j < 10; j++)
  ops[j]();
