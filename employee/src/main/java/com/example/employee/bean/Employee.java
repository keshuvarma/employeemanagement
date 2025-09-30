package com.example.employee.bean;

import java.time.OffsetDateTime;

public class Employee {

	private String ename;
	private String sal;
	private String empno;
	private OffsetDateTime hiredate;
	public String getEname() {
		return ename;
	}
	public void setEname(final String ename) {
		this.ename = ename;
	}
	public String getSal() {
		return sal;
	}
	public void setSal(final String sal) {
		this.sal = sal;
	}
	public String getEmpno() {
		return empno;
	}
	public void setEmpno(final String empno) {
		this.empno = empno;
	}
	public OffsetDateTime getHiredate() {
		return hiredate;
	}
	public void setHiredate(final OffsetDateTime hiredate) {
		this.hiredate = hiredate;
	}
	
}
