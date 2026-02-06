const { SerialPort } = require('serialport');
const axios = require('axios'); // Install with: npm install axios serialport

const arduino = new SerialPort({ path: 'COM3', baudRate: 9600 }); // Adjust COM port
const CODESPACE_URL = "https://your-codespace-url.app.github.dev/history"; 

// This function "polls" your database every 1 second for the latest command
setInterval(async () => {
    try {
        const response = await axios.get(CODESPACE_URL);
        const lastCommand = response.data[0]; 
        
        // Format for Arduino: "led:255\n"
        const cmd = `${lastCommand.device}:${lastCommand.value}\n`;
        arduino.write(cmd);
        console.log("Sent to Arduino:", cmd);
    } catch (err) {
        console.log("Waiting for new data...");
    }
}, 1000);