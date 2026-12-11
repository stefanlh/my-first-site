What I have learnt?

PowerShell commands:
pwd - print working directory - full path of the folder
ls - list files in current directory
cd - change directory
mkdir - Make directory - Create single folder with folder name
git init - initialise Git within specific folder

The setup:
Set up GitHub and learned that git add index.html, git commit -m "comment", and git push are 3 steps to upload a saved file in VS Code to GitHub.

Cloudflare is integrated with GitHub; a live website is visible at https://my-first-site.stefanushendrik.workers.dev/

GitHub commands:
git add - adds a snapshot of a newly created file into Git's staging area, preparing them to be saved in the next commit

git . - Adds all files to be commited. The dot means everything that changed

git commit - a command that saves a snapshot of the staged changes into the project's version history, along with a short message describing what has changed

git push - is a command that uploads saved local commits from my computer to a remote repository.

git status - See which files have changes made

Functions and arrays:

"product" is a label within forEach. forEach hads to the function on each run.

forEach:
forEach is a built-in array method used specifically for a loop. This is a test function only

Example:
products.forEach(function(product) { console.log(product.name) })

Map:
map is used to loop through an array, to transform every item and return a brand-new array with updated results

Example:
prices.map(function (price) { return price \* 2 })

Filter:
filter is used to create a brand new array containing only the items that pass a specific test

Example:
prices.filter(function (price) { return price > 500 })

Find:
find is used to search through an array and return the very first item that passes a specific test

Example:
prices.find(function (price){ return price > 1000 })

a function is a reusable block of code designed to perform a specific task whenever it is needed. It is like a recipe, I feed it ingredients (inputs), it follows a set of instructions inside nad it hands back a finished result (output). Instead of writing the same code over and over, I write a function once and reuse it anywhere.

Objects are interesting, they make use of name fields in curly brackets, Different from arrays that use square brackets

I used push to add an object to an array. Push belongs to arrays only

variable.push({object name, separated by comma})

A object's fields are read by name, while an array's items are read by position [0], [1], [2]

Example:
products = [ { name: "Pencil", price: 55}, { name: "Ruler", price: 20}, { name: "Vernier", price: 1240}, { name: "Micrometer", price: 1150} ]

The last object is used by using .length - 1

labels are used in a function's brackets

if, else if and else

if is - the first test
else if - is the second test
else - previous tests turn out to be false

if and else if are tests, and tests use brackets. else doesn't use brackets

Example:
if (first.price < 100) {
console.log("Cheap");
} else if (first.price < 1000) {
console.log("Medium");
} else {
console.log("Expensive");
}
