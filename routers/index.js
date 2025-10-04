const { Router } = require('express');
const router = Router();

const bookEvent = require('../operations/bookEvent');
const createEvent = require('../operations/createEvent');


module.exports = (eventService, bookingService) => {
    router.post('/events', createEvent(eventService));
    router.post('/bookings/reserve', bookEvent(eventService, bookingService));

    return router;
};