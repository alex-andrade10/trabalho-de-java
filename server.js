require('dotenv').config();
const express = require('express');
const routes = require('./src/routes/contact.routes');
const cors = require('cors');

const app = express();
const PORT = process.env.SERVER_PORT || 3333;

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`API URL: http://localhost:${PORT}/api/contacts`);
});
