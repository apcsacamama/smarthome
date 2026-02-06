// DO NOT include the 'serialport' library in your Codespaces server.js
// Only use Express and Mongoose here.
const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/control', (req, res) => {
    const { device, action, value } = req.query;
    console.log(`Command received: ${device} is now ${value}`);
    // This is enough to see if your UI is working!
    res.json({ status: "success", message: "Logic works without Arduino!" });
});

app.listen(3000, () => console.log("UI is ready at port 3000"));