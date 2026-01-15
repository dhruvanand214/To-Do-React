import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    title: String,
    description: String,
}, { timestamps: true });

const todo = mongoose.model("todo", todoSchema);

export default todo;
