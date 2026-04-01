

import { Employee } from '@/data/employee';
import { fetchEmployeesFromApi } from '@/service/employeeService';
import { appStyles } from '@/styles/appStyles';
import { filterHighSalary, getBackgroundColorByAge } from '@/utils/employeeFilters';
import React, { useEffect, useState } from 'react';
import { Button, FlatList, Text, View } from 'react-native';

export default function EmployeeListScreen() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchEmployees = async () => {
    try {
      const data = await fetchEmployeesFromApi();
      setEmployees(data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleReload = () => {
    setLoading(true);
    setError(false);
    fetchEmployees();
  };

  if (loading) {
    return (
      <View style={[appStyles.center]}>
        <Text>Loading employees...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[appStyles.center]}>
        <Text>Failed to load data</Text>
        <Button title="Reload" onPress={handleReload} />
      </View>
    );
  }

  if (employees.length === 0) {
    return (
      <View style={appStyles.center}>
        <Text>No employees found</Text>
        <Button title="Reload" onPress={handleReload} />
      </View>
    );
  }

  const highSalaryEmployees = filterHighSalary(employees);

  const renderEmployee = ({ item }: { item: Employee }) => {
    const backgroundColor = getBackgroundColorByAge(item.employee_age);
    return (
      <View style={[appStyles.card, { backgroundColor }]}> 
        <Text style={appStyles.name}>Name: <Text style={appStyles.value}>{item.employee_name}</Text></Text>
        <Text>Age: <Text style={appStyles.value}>{item.employee_age}</Text></Text>
        <Text>Salary: <Text style={appStyles.value}>${item.employee_salary}</Text></Text>
      </View>
    );
  };

  return (
    <View style={appStyles.container}>
      <Text style={appStyles.title}>Employee List</Text>
      <View style={{ marginBottom: 12 }}>
        <Button title="Reload" onPress={handleReload} />
      </View>
      <FlatList
        data={highSalaryEmployees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderEmployee}
        ListEmptyComponent={<Text style={appStyles.empty}>No employees with salary &gt; $500,000</Text>}
      />
    </View>
  );
}

// All styles are now in styles/appStyles.ts
