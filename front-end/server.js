const express = require('express');
const dotenv = require('dotenv');

// import express from 'express'
const app = express();
const PORT = process.env.PORT || 4000;

app.get('/', (req, res) => {
	res.send('API is running...');
})

app.listen(PORT, console.log(`Server running on port ${PORT}`));
