const Salary = require("../models/Salary");

// CREATE
exports.createSalary = async (req, res) => {
  try {
    const salary = new Salary(req.body);
    await salary.save();
    await salary.populate("employee");
    res.status(201).json(salary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
exports.getSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find().populate("employee");
    res.json(salaries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
exports.getSalaryById = async (req, res) => {
  try {
    const salary = await Salary.findById(req.params.id).populate("employee");
    if (!salary) return res.status(404).json({ message: "Salary not found" });
    res.json(salary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("employee");
    if (!salary) return res.status(404).json({ message: "Salary not found" });
    res.json(salary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);
    if (!salary) return res.status(404).json({ message: "Salary not found" });
    res.json({ message: "Salary deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// TOTAL PAYROLL REPORT
exports.getTotalPayroll = async (req, res) => {
  try {
    const salaries = await Salary.find();
    const total = salaries.reduce((sum, s) => sum + s.amount, 0);
    res.json({ totalPayroll: total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

