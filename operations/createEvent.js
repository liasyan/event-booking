module.exports = (eventService) => async (req, res) => {
    try {
        validate(req.body)

        await eventService.create(req.body);

        return res.status(200).send('event created');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

function validate(data){
    const {name, total_seats: totalSeats} = data;
    if (typeof name !== 'string' || name.length < 5) {
        throw new Error('Invalid value for name!');
    }
    if (typeof totalSeats !== 'number' || totalSeats < 10) {
        throw new Error('Invalid value for total seats!');
    }
}