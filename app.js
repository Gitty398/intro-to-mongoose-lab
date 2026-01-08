const prompt = require('prompt-sync')();

const welcomePrompt = prompt(
    "Welcome to the CRM!\n" +
    "What ya want to do\n" +
    "1. Create somebody\n" +
    "2. Read everyone\n" +
    "3. Update someone\n" +
    "4. Delete someone\n" +
    "5. Gtfo\n" +

    "Enter your number: "
);

console.log(welcomePrompt)

let numberChoice = welcomePrompt

// -------------------------------------------Starter Code--------------------------------------------------------

const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
// Import the models we want to use (the value of Todo will be whatever was exported from that file)
const Customer = require("./models/customer.js");

const connect = async () => {
    // Connect to MongoDB using the MONGODB_URI specified in our .env file.
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Call the runQueries function, which will eventually hold functions to work
    // with data in our db.
    await runQueries();

    // Disconnect our app from MongoDB after our queries run.
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");

    // Close our app, bringing us back to the command line.
    process.exit();
};


const runQueries = async () => {
    console.log("Queries running.");
    // The functions calls to run queries in our db will go here as we write them.
    if (numberChoice === "1") {
        await createCustomer()
    } else if
        (numberChoice === "2") {
        await readAllCustomers()
    } else if
        (numberChoice === "3") {
        await updateCustomer()
    } else if
        (numberChoice === "4") {
        await deleteCustomer()
    } else await mongoose.connection.close()
}


connect();

// --------------------Query Functions--------------------------

// Create

const createCustomer = async () => {
    console.log("Create New Customer")
    const name = prompt("what is the customers name?");
    const age = prompt("What is the customer's age?");

    const customer = await Customer.create({
        name: name,
        age: age,
    });
    console.log("Customer created", customer)
}

// Read

const readAllCustomers = async () => {
    const allCustomers = await Customer.find()

    console.log("All customers", allCustomers)
}

// Update

const updateCustomer = async () => {
    console.log("Update Customer")
    const id = prompt("what is the customer's ID that you would like to update? ")
    const foundCustomer = await Customer.findById(id)

    if (!foundCustomer) {
        console.log("Customer not found.");
        return;
    }

    const updateName = prompt("Please enter the customer's new name: ")
    const updateAge = prompt("Please enter the customer's new age: ")
    if (updateName) foundCustomer.name = updateName;
    if (updateAge) foundCustomer.age = updateAge;
    await foundCustomer.save()

    console.log("This is the updated customer info", foundCustomer)
}

// Delete

const deleteCustomer = async () => {
    console.log("Delete Customer")
    const id = prompt("what is the customer's ID that you would like to delete? ")
    const deleteCustomer = await Customer.findByIdAndDelete(id)
    console.log("Bye Felicia", deleteCustomer)
}