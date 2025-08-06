import dotenv from 'dotenv';
dotenv.config();
import express from 'express'
import router from './router.js'
import connect from './connection.js'
import cors from 'cors'


const server=express();
server.use(express.json());
server.use(cors());
server.use('/', router);


connect().then(()=>{
    server.listen(3000,()=>{
        console.log('server started at http://localhost:3000');
    })
}).catch((error)=>{
    console.log(error);
})