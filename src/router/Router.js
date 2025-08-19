import express from 'express'
import Reg from '../controller/Controller.js';

const router = express.Router();

router.post('/login', Reg)

export default router;