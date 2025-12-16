require('dotenv').config();


const express = require('express');
const app = express();
const path = require('path');
const port = process.env.PORT

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'static')));




app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'static', 'index.html'));
});




app.post ('/user', (req, res) => {
    const {userName, userEmail}= req.body;
    if (!userName || !userEmail) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    res.status(200).send(`
        <h1>SUBMISSION SUCCESSFULL </h1>
        <h3>User: ${userName} </h3>
        <h3>Email: ${userEmail} </h3>
        `);
});



const users = {
    '1': { id: '1', name: 'Alice', bio: 'Software Developer' },
    '2': { id: '2', name: 'Bob', bio: 'Graphic Designer' },
    '3': { id: '3', name: 'Charlie', bio: 'Project Manager' },
    '4': { id: '4', name: 'Diana', bio: 'Data Scientist' },
    '5': { id: '5', name: 'Ethan', bio: 'DevOps Engineer' },
    '6': { id: '6', name: 'Fiona', bio: 'UX Designer' },
    '7': { id: '7', name: 'George', bio: 'Mobile Developer' },
    '8': { id: '8', name: 'Hannah', bio: 'Content Writer' },
    '09': { id: '9', name: 'Ian', bio: 'Marketing Specialist' },
    '10': { id: '10', name: 'Jane', bio: 'Product Manager' }
};



app.get('/user/search', (req, res) => {
    const userId = req.query.userId;
    const userProfile = users[userId];
    
    if (userProfile) {
        res.status(200).json(userProfile);
    } else {
    res.status(404).send('User not found');
  }
});





app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});