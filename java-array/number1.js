function printdetails () {
    let market = {
  name: "Prinzy Wine Gallery",
  location: "Lagos Island",
  totalStalls: 400,
  openDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
};
//print market name and location
console.log("Market Name: " + market.name + " is located at " + market.location);
//print number of opendays 
console.log("The market is open on " + market.openDays.length + " days a week.");
for (let i = 0; i < market.openDays.length; i++) {
  console.log("Open Day " + (i + 0) + ": " + market.openDays[i]);
  
    }
}
printdetails();