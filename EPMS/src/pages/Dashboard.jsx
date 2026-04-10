import React, { useEffect, useState } from "react";
import axios from "axios";
import { Users2, Building2, DollarSign, Calendar } from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle } from "../components/ui/card.jsx";

export default function Dashboard() {
  const [data, setData] = useState({
    employees: 0,
    departments: 0,
    salaries: 0,
    attendance: "0%",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Employees
        const empRes = await axios.get("http://localhost:5000/api/employees/report");
        // Departments
        const deptRes = await axios.get("http://localhost:5000/api/departments");
        // Salaries
        const salaryRes = await axios.get("http://localhost:5000/api/salaries/report");
        // Attendance
        const attRes = await axios.get("http://localhost:5000/api/attendance/report");

        setData({
          employees: empRes.data.totalEmployees || 0,
          departments: deptRes.data.length || 0,
          salaries: salaryRes.data.totalAmount || 0,
          attendance: attRes.data.averageAttendance || "0%",
        });
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Welcome to EPMS. Manage your employees, departments, salaries and attendance.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Employees */}
        <Card className="hover:shadow-lg transition-all">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Employees</CardTitle>
            <Users2 className="w-6 h-6 text-blue-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">{data.employees}</p>
            <p className="text-gray-500 dark:text-gray-400">Total Employees</p>
          </CardContent>
        </Card>

        {/* Departments */}
        <Card className="hover:shadow-lg transition-all">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Departments</CardTitle>
            <Building2 className="w-6 h-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">{data.departments}</p>
            <p className="text-gray-500 dark:text-gray-400">Total Departments</p>
          </CardContent>
        </Card>

        {/* Salaries */}
        <Card className="hover:shadow-lg transition-all">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Salaries</CardTitle>
            <DollarSign className="w-6 h-6 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">${data.salaries}</p>
            <p className="text-gray-500 dark:text-gray-400">Total Salaries</p>
          </CardContent>
        </Card>

        {/* Attendance */}
        <Card className="hover:shadow-lg transition-all">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Attendance</CardTitle>
            <Calendar className="w-6 h-6 text-purple-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">{data.attendance}</p>
            <p className="text-gray-500 dark:text-gray-400">Average Attendance</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
