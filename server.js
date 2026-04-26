require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Anthropic } = require('@anthropic-ai/sdk');
const bodyParser = require('body-parser');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const path = require('path');

const app = express();
const adapter = new FileSync('db.json');
const db = low(adapter);

// Initial database state
db.defaults({ 
    user: { tokens: 0 },
    requests: [], 
    simulations: [], 
    stats: { 
        totalWaste: 1284, 
        totalEnergy: 450, 
        totalCO2: 85 
    } 
}).write();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve frontend files

// API: Analysis
app.post('/api/analyze', (req, res) => {
    const { text } = req.body;
    const desc = text.toLowerCase();
    
    let type = 'Mixed Waste';
    let energyPotential = 'Low (1.2 kWh/kg)';
    let path = 'Landfill Disposal';
    let color = '#64748b';

    if (desc.match(/food|apple|banana|peel|vegetable|bread|organic|leaves|grass|wood/)) {
        type = 'Organic Waste';
        energyPotential = 'High (3.5 kWh/kg)';
        path = 'Biogas Digestion';
        color = '#10b981';
    } else if (desc.match(/bottle|plastic|cup|bag|pet|polythene|pvc/)) {
        type = 'Plastic Waste';
        energyPotential = 'Medium (2.8 kWh/kg)';
        path = 'Pyrolysis / Recycling';
        color = '#3b82f6';
    } else if (desc.match(/can|tin|iron|steel|metal|copper|aluminum|wire/)) {
        type = 'Metal Scrap';
        energyPotential = 'Low (0.5 kWh/kg)';
        path = 'Magnetic Separation / Smelting';
        color = '#f59e0b';
    } else if (desc.match(/phone|laptop|battery|circuit|charger|electronic|screen|tv|monitor/)) {
        type = 'E-Waste';
        energyPotential = 'Medium (2.1 kWh/kg)';
        path = 'Precious Metal Recovery';
        color = '#6366f1';
    }

    // Simulate AI delay
    setTimeout(() => {
        res.json({ type, energyPotential, path, color });
    }, 1500);
});

// API: Requests
app.get('/api/requests', (req, res) => {
    const requests = db.get('requests').value();
    res.json(requests);
});

app.post('/api/requests', (req, res) => {
    const type = req.body.type || 'Mix';
    const newRequest = {
        id: Date.now(),
        type: type,
        status: 'requested',
        timestamp: new Date().toISOString(),
        location: 'Sector ' + (Math.floor(Math.random() * 10) + 1)
    };
    db.get('requests').push(newRequest).write();

    // Calculate tokens based on type
    let tokensEarned = 5; // default for Mix
    if (type === 'Organic') tokensEarned = 10;
    else if (type === 'Plastic') tokensEarned = 20;
    else if (type === 'Metal') tokensEarned = 30;
    else if (type === 'E-waste') tokensEarned = 50;

    const currentUser = db.get('user').value() || { tokens: 0 };
    db.get('user').assign({ tokens: (currentUser.tokens || 0) + tokensEarned }).write();

    res.status(201).json({ request: newRequest, tokensEarned });
});

app.patch('/api/requests/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    db.get('requests')
      .find({ id: parseInt(id) })
      .assign({ status })
      .write();
    res.json({ success: true });
});

// API: Simulations
app.post('/api/simulation', (req, res) => {
    const { power, energy, wasteType } = req.body;
    const newSim = {
        id: Date.now(),
        power,
        energy,
        wasteType,
        timestamp: new Date().toISOString()
    };
    db.get('simulations').push(newSim).write();
    
    // Update global stats
    const stats = db.get('stats').value();
    db.get('stats').assign({
        totalWaste: stats.totalWaste + 0.1, // simulated increment
        totalEnergy: stats.totalEnergy + parseFloat(energy),
        totalCO2: stats.totalCO2 + (parseFloat(energy) * 0.2) // simulated CO2 saving
    }).write();
    
    res.status(201).json(newSim);
});

// API: Claude Chat
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!process.env.ANTHROPIC_API_KEY) {
            return res.json({ reply: "System Alert: Anthropic API key is not configured in the backend `.env` file." });
        }

        const anthropic = new Anthropic({
            apiKey: process.env.ANTHROPIC_API_KEY
        });

        const response = await anthropic.messages.create({
            model: "claude-3-5-sonnet-20241022",
            max_tokens: 1024,
            system: "You are a helpful Eco-Assistant for the Waste2Value Intelligence System. Your goal is to educate users on waste management, sustainability, and provide insights based on the platform's goals of reducing landfill waste and generating energy. Keep answers concise, friendly, and relevant.",
            messages: [
                { role: "user", content: message }
            ]
        });

        res.json({ reply: response.content[0].text });
    } catch (error) {
        console.error("Claude API Error:", error);
        res.status(500).json({ reply: "Sorry, I am currently experiencing connection issues. Please try again later." });
    }
});

// API: Reset User Tokens
app.post('/api/user/reset', (req, res) => {
    db.get('user').assign({ tokens: 0 }).write();
    res.json({ success: true, user: db.get('user').value() });
});

app.get('/api/stats', (req, res) => {
    const stats = db.get('stats').value();
    const simulations = db.get('simulations').takeRight(10).value();
    const user = db.get('user').value() || { tokens: 0 };
    res.json({ stats, simulations, user });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Waste2Value Server running at http://localhost:${PORT}`);
});
