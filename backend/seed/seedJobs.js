const mongoose = require("mongoose");
const dotenv = require("dotenv");
const JobRequest = require("../models/JobRequest");
const connectDB = require("../config/db");

dotenv.config();

connectDB();

const sampleJobs = [
  {
    title: "Fix leaky sink",
    description: "The kitchen sink is leaking heavily and needs immediate repair.",
    category: "Plumbing",
    location: "New York, NY",
    contactName: "John Doe",
    contactEmail: "john@example.com",
    status: "Open",
  },
  {
    title: "Install new light fixture",
    description: "Need to replace the old ceiling fan with a modern light fixture.",
    category: "Electrical",
    location: "Los Angeles, CA",
    contactName: "Jane Smith",
    contactEmail: "jane@example.com",
    status: "In Progress",
  },
  {
    title: "Paint living room",
    description: "Paint the entire living room including the ceiling.",
    category: "Painting",
    location: "Chicago, IL",
    contactName: "Bob Johnson",
    contactEmail: "bob@example.com",
    status: "Closed",
  },
];

const seedData = async () => {
  try {
    await JobRequest.deleteMany();
    console.log("Old jobs deleted.");

    await JobRequest.insertMany(sampleJobs);
    console.log("New jobs seeded.");

    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
