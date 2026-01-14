require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');


const userRoute = require('./routes/userRoute');

const app = express();

// Middleware (optional)
app.use(express.json());
app.use('/api', userRoute);



const PORT =  process.env.PORT || 3000;
const URL = "mongodb://localhost:27017/nodelrn";


mongoose.connect(URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(()=>{
    console.log("Connected to mongodb");
    app.listen(PORT,()=>{
        console.log(`Server is running on http://localhost:${PORT}`);
        
    });
    
}).catch((err)=>{
    console.log(err); 
})