class Bookings {
    constructor({ db }) {
        this.db = db;

        this._table = 'bookings';
    }

    getByFilter(filter) {
       return this.db(this._table ).select('id').where(filter).first();
    }

    async create(bookingData) {
        const [id] = await this.db(this._table ).insert(bookingData);
        return id;
    }
}

module.exports = Bookings;