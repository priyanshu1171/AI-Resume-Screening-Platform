const express = require('express');
const app = express();
const cors = require('cors');

const PORT = 4000;
require("dotenv").config();
require('./conn');
app.use(express.json());
app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}))

const UserRoutes = require('./Routes/user');
const ResumeRoutes = require('./Routes/resume');

app.use('/api/user', UserRoutes)
app.use('/api/resume', ResumeRoutes);




// app.get('/', (req, res) => {
//     res.send({
//         message: "Hi,Welcome to our backend"
//     })
// })

app.listen(PORT, () => {
    console.log("backed is running on the port", PORT);
})