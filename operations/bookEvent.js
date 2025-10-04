module.exports = (eventService, bookingService) => async (req, res) => {
    try {
        const { eventId, userId } = validate(req.body)

        const event = await eventService.getById(eventId);

        if (!event) {
            return res.status(404).send('Event not found!')
        }

        const existingBooking = await bookingService.getByFilter({ event_id: eventId, user_id: userId });

        if (existingBooking) {
            return res.status(404).send('You cannot book more then one time for the same event!')
        }

       await bookingService.create({ event_id: eventId, user_id: userId, created_at: new Date()});

       return res.status(200).send('booking created');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

function validate(data) {
    const { event_id: eventId, user_id: userId } = data;

    if (typeof eventId !== 'number' || eventId <= 0) {
        throw new Error('Invalid value for eventId!');
    }

    if (typeof userId !== 'string') {
        throw new Error('Invalid value for userId!');
    }

    return { eventId, userId };
}