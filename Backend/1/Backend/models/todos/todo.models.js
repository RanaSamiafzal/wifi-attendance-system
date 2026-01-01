import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        content: {
            type: String,
            required: true,
        },
        complete: {
            type: Boolean,
            default: false,
        },
        // giving the reference of the user who create this todo
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        // reference of array of  sub todos 
        subTodos: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'subTodo'
            }
        ]
    }, { timestamps: true }
)


export const Todo = mongoose.model('Todo', todoSchema)