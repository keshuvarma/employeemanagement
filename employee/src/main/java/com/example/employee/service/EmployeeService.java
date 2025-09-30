package com.example.employee.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.employee.bean.Employee;
import com.example.employee.common.bean.ReturnStatus;
import com.example.employee.dao.EmployeeDao;

@Service
public class EmployeeService {

	@Autowired
	private EmployeeDao employeeDao;
	
	public List<Employee> getAllEmployees(){
		return employeeDao.getAllEmployees();
	}
	
	public ReturnStatus updateEmployeeSalary(final Employee emp){
		return employeeDao.updateEmployeeSalary(emp);
	}
}
