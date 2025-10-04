class Events {
    constructor({ db }) {
        this.db = db;

        this._table = 'events';
    }

    async create(eventData) {
       await this.db(this._table).insert(eventData);
    }

    getById(id){
        return this.db(this._table).select(id).where({ id }).first();
    }
}

module.exports = Events;