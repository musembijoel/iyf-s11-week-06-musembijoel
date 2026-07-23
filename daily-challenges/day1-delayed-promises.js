// Day 1: Delayed Promise
//Create a fucntion delay(ms) that returns a promise that resolves after ms milliseconds

fuction delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

//Usage example
async function teestDelay() {
  console.log("Satrt");
  await delay(2000);
  console.log("This prints after 2 seconds");
}

testDelay();

module.exports = delay;
