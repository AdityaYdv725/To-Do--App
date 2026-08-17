const errorHandler = (err, req, res, next) => {
    console.error(err);

    // Mongoose Invalid ObjectId
    if (err.name === "CastError") {
        return res.status(400).json({
            message: `Invalid ID format: ${err.value}`
        });
    }

    // Mongoose Validation Error
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(val => val.message);
        return res.status(400).json({
            message: messages.join(", ")
        });
    }

    res.status(err.status || 500).json({
        message: err.message || "Internal Server Error"
    });
};

module.exports = errorHandler;