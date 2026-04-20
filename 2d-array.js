/*Challenge 1: Student Scores
You need to organize scores for three students, each of whom has taken three
tests. Create a 2D array named allScores where each inner array contains three
test scores for a single student.
*/

/*
1. Write the code to create the allScores array with three inner arrays.
2. Each inner array should contain three numeric scores of your choice.
*/

let testScoreArray = [
    [76,74,75],
    [98,89,95],
    [90,100,65]
];

console.log("\nPrinting Student Grades:");
console.log(testScoreArray);

/*Challenge 2: Build a Seating Grid
You want to model three rows of seats in a theater with four seats per row. Create
a 2D array called theaterSeating that has an outer array of three inner arrays,
each inner array representing a row of four seat labels. (For instance, seat labels
could be "A1", "A2", etc.)
1. Use nested array literals to define the structure.
2. Ensure each inner array has exactly four seat labels.
*/

let theatreSeating = [
  ["A1", "A2", "A3", "A4"],
  ["B1", "B2", "B3", "B4"],
  ["C1", "C2", "C3", "C4"]
];

let count = 0;

for (let i = 0; i < theatreSeating.length; i++) {
    if (theatreSeating[i].length === 4) {
        count++;
    }
}

if (count === theatreSeating.length) {
    console.log("\nSeating validated. Each row contains four seats.");
    console.log(theatreSeating);
} else {
    console.log("\nSeating validation failed. At least one row does not contain four seats.\n");
}

/*Challenge 3: Form a Multi-Dimensional Contact List
Create a 2D array named contactsList where each inner array represents one
contact’s info. For now, store three pieces of information in each inner array, such
as ["Name", "Email", "Phone"]. Create two of these inner arrays in
contactsList.
1. Define the outer array contactsList.
2. Insert two inner arrays, each with three strings representing a contact’s
details.*/

let contactsList = [
  ["Tommy", "tommy@gmail.com", "123-343-1234"],
  ["Joe", "joe@gmail.com", "432-421-4524"],
  ["Mike", "mike@gmail.com", "284-284-2974"]
];

contactsList.push(
  ["Tiffany", "tiffany@gmail.com", "716-284-7499"],
  ["Stephanie", "stephanie@gmail.com", "618-432-3399"]
);

console.log("Printing Contact Listing:\n");
console.log(contactsList);
