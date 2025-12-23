//  require necessary modules
require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./src/config/db');
const userRoutes = require('./src/routes/userRoutes');


// connect to the database
connectDB();

// middlewares
app.use(express.json());


// routes
app.get('/', (req, res) => {
    res.send('Welcome to the School Management System API');
});

app.use('/users', userRoutes);



// running the server
app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
});