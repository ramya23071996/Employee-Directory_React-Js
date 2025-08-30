import React, { useState } from 'react';
import EmployeeCard from './EmployeeCard';

function EmployeeList() {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Aarav', designation: 'Developer', department: 'Engineering', isActive: true },
    { id: 2, name: 'Meera', designation: 'Designer', department: 'UI/UX', isActive: false },
    { id: 3, name: 'Ravi', designation: 'Manager', department: 'Operations', isActive: true }
  ]);

  const promoteEmployee = (id) => {
    const updated = employees.map(emp =>
      emp.id === id ? { ...emp, designation: 'Senior ' + emp.designation } : emp
    );
    setEmployees(updated);
  };

  return (
    <div>
      <h2>Employee Directory</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {employees.map(emp => (
          <EmployeeCard
            key={emp.id}
            name={emp.name}
            designation={emp.designation}
            department={emp.department}
            isActive={emp.isActive}
            onPromote={() => promoteEmployee(emp.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default EmployeeList;