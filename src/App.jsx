import React, { Component } from 'react'


      export default function App() {
  const subjects = [
    { name: "Mathematics", attendance: 82 },
    { name: "Data Structures", attendance: 74 },
    { name: "Operating Systems", attendance: 65 },
    { name: "Database Systems", attendance: 58 },
    { name: "Computer Networks", attendance: 90 },
  ];

  const getColor = (percentage) => {
    if (percentage > 75) return "bg-green-100 border-green-500 text-green-700";
    if (percentage >= 60) return "bg-yellow-100 border-yellow-500 text-yellow-700";
    return "bg-red-100 border-red-500 text-red-700";
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navigation Bar */}
      <nav className="bg-blue-700 text-white p-4 shadow-md">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between">
          <h1 className="text-xl font-bold">Student Attendance Dashboard</h1>
          <div className="text-sm mt-2 md:mt-0 space-y-1 md:space-y-0 md:space-x-6 md:flex">
            <p><span className="font-semibold">Name:</span>Ankit Raj</p>
            <p><span className="font-semibold">Reg No:</span> 2500030949</p>
            <p><span className="font-semibold">Dept:</span> CSE</p>
          </div>
        </div>
      </nav>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">
          Subject-wise Attendance
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className={`border-l-4 p-5 rounded-lg shadow-md ${getColor(subject.attendance)}`}
            >
              <h3 className="text-lg font-bold">{subject.name}</h3>
              <p className="mt-2 text-xl font-semibold">
                {subject.attendance}%
              </p>

              <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                <div
                  className="h-3 rounded-full bg-current"
                  style={{ width: `${subject.attendance}%` }}
                ></div>
              </div>

              <p className="mt-2 text-sm">
                {subject.attendance > 75 && "Excellent Attendance"}
                {subject.attendance >= 60 && subject.attendance <= 75 && "Needs Improvement"}
                {subject.attendance < 60 && "Low Attendance Warning"}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
