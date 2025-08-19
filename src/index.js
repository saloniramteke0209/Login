import express from 'express'
import { Connectmongoose } from './config/db.js'
import router from './router/Router.js';

Connectmongoose();
const app = express()

app.use(express.json());
app.use('/api', router);


const PORT = 4000
app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`)
})