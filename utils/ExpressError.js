class ExpressError extends Error {
    constructor(statusCode, message){
        super();
        this.statusCode = statusCode;
        this.meessage = message;
    }
}

module.exports = ExpressError;