const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

const registerRoute = require('./routes/register');
const loginRoute = require('./routes/loginroutes');
const supplieroutes= require('./routes/stockRoutes');
const stockRoute = require('./routes/supplyRoutes');
const saleRoutes=require('./routes/saleRoutes');
dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB connection error:", err));
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api',saleRoutes);
app.use('/api', registerRoute);
app.use('/api', loginRoute);
app.use('/api',stockRoute);
app.use('/api', supplieroutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
