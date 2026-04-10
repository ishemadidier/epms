const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    },
amount: { type: Number, required: true }
});

module.exports = mongoose.model("Salary", salarySchema);