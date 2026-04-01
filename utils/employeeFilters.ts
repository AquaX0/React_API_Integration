import { Employee } from '@/data/employee';

// Filter employees with salary > 500000
export function filterHighSalary(employees: Employee[]): Employee[] {
    return employees.filter(emp => emp.employee_salary > 500000);
}

// Get background color based on age
export function getBackgroundColorByAge(age: number): string {
    if (age >= 50) return '#d4edda'; // light green
    if (age >= 40) return '#fff3cd'; // light yellow
    if (age >= 30) return '#cce5ff'; // light blue
    if (age >= 20) return '#f8d7da'; // light red
    return '#ffffff'; // white
}
