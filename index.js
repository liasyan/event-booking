require('dotenv').config();
const express = require('express');
const app = express();
const db = require('./dbConnection/connection.js');
const BookingService = require('./dbConnection/Bookings.js');
const EventService = require('./dbConnection/Events.js');
const bookingService = new BookingService({ db });
const eventService = new EventService({ db });
const port = process.env.EXPRESS_PORT || 3000;

app.use(express.json());

const routes = require('./routers/index.js')(eventService, bookingService);

app.use('/', routes);


app.listen(port, () => {
    console.log(`app is running on port ${port}`);
});