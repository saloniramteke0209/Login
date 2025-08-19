import express from 'express'
import bcrypt from 'bcrypt'
import { Obj } from '../model/Model.js';

const Reg = async (req, res) => {
    try {
        const { name, password, ID } = req.body
        if (!name || !password || !ID) {
            return res.status(409).json({ message: "Fill all data" });
        }
        const Name=await Obj.findOne({name})
        const exist = await Obj.findOne({ ID });
        if (exist && Name) {
            return res.status(409).json({ message: "user already exists" });
        }
        const hash=await bcrypt.hash(ID,10)
        const scrib = await bcrypt.hash(password, 10);
        const addObj = new Obj({
            name,
            password: scrib,
            ID:hash
        })
        await addObj.save();
        res.status(201).json({ user: addObj });
    }
    catch (error) {
        console.log(error)
    }
}

export default Reg;