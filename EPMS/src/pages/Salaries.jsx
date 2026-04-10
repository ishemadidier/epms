import { useState } from 'react'
import { DollarSign, Search, Plus, Edit, Trash2 } from 'lucide-react'

export default function Salaries() {
const salaries = [
    { id: 1, employee: 'John Doe', department: 'IT', amount: 5000, month: 'Jan 2024', status: 'Paid' },
    { id: 2, employee: 'Jane Smith', department: 'HR', amount: 6000, month: 'Jan 2024', status: 'Pending' },
  ]
  const [search, setSearch] = useState('')

  const filteredSalaries = salaries.filter(salary => 
    salary.employee.toLowerCase().includes(search.toLowerCase()) ||
    salary.department.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-2">
          <DollarSign className="h-6 w-6 text-yellow-600" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Salaries</h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search salaries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 focus:ring-2 focus:ring-yellow-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Employee</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Department</th>
              <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Month</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
              <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredSalaries.map((salary) => (
              <tr key={salary.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{salary.employee}</td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{salary.department}</td>
                <td className="px-6 py-4 text-right text-sm font-bold text-gray-900 dark:text-white">${salary.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{salary.month}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    salary.status === 'Paid' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {salary.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium space-x-2">
                  <button className="text-yellow-600 hover:text-yellow-900 p-1 rounded"><Edit className="h-4 w-4" /></button>
                  <button className="text-red-600 hover:text-red-900 p-1 rounded"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

