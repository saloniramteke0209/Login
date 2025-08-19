import mongoose from "mongoose";


export const objschema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        trim: true
    },
    password: {
        type: String,
        require: true,
        trim: true
    },
    ID: {
        type: String,
        require: true,
        unique: true,
        trim: true
    }
})

export const Obj = mongoose.model('Obj', objschema)