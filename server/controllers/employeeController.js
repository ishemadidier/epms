const Employee = require("../models/Employee");

// ➕ CREATE EMPLOYEE
exports.createEmployee = async (req, res) => {
  try {
    const { name, position, department } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const employee = new Employee({ name, position, department });
    await employee.save();

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📄 GET ALL EMPLOYEES
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().populate("department");
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔍 GET SINGLE EMPLOYEE
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate("department");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ UPDATE EMPLOYEE
exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ DELETE EMPLOYEE
exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📊 REPORT 
exports.getReport = async (req, res) => {
  try {
    const employees = await Employee.find().populate("department");

    const totalEmployees = employees.length;

    // Group by department
    const departmentSummary = {};

    employees.forEach(emp => {
      const deptName = emp.department?.name || "No Department";

      departmentSummary[deptName] =
        (departmentSummary[deptName] || 0) + 1;
    });

    res.json({
      totalEmployees,
      departmentSummary,
      employees
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};