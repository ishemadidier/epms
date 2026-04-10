const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Department = require('./models/Department');
const Employee = require('./models/Employee');
const Salary = require('./models/Salary');
const Attendance = require('./models/Attendance');
const User = require('./models/User');

const seedData = async () => {
  try {
    await connectDB();

    // Clear
    await Promise.all([
      Department.deleteMany({}),
      Employee.deleteMany({}),
      Salary.deleteMany({}),
      Attendance.deleteMany({}),
      User.deleteMany({})
    ]);

    // Departments
    const it = await new Department({ name: 'IT' }).save();
    const hr = await new Department({ name: 'HR' }).save();
    const finance = await new Department({ name: 'Finance' }).save();

    // Employees
    const john = await new Employee({ name: 'John Doe', position: 'Developer', department: it._id }).save();
    const jane = await new Employee({ name: 'Jane Smith', position: 'Manager', department: hr._id }).save();
    const bob = await new Employee({ name: 'Bob Wilson', position: 'Accountant', department: finance._id }).save();
    const alice = await new Employee({ name: 'Alice Brown', position: 'Designer', department: it._id }).save();
    const charlie = await new Employee({ name: 'Charlie Davis', position: 'HR Assistant', department: hr._id }).save();

    // Salaries
    await new Salary({ employee: john._id, amount: 5000 }).save();
    await new Salary({ employee: jane._id, amount: 6000 }).save();
    await new Salary({ employee: bob._id, amount: 4500 }).save();

    // Attendance
    await new Attendance({ employee: john._id, date: new Date(), status: 'Present' }).save();
    await new Attendance({ employee: jane._id, date: new Date(), status: 'Absent' }).save();

    // User for auth
    await new User({ username: 'admin', password: '$2a$10$examplehash' }).save(); // hashed 'admin'

    console.log('Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();

