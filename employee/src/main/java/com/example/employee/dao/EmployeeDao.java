package com.example.employee.dao;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.employee.util.DateUtility;
import com.example.employee.util.Sql;
import  com.example.employee.bean.*;
import com.example.employee.common.bean.ReturnStatus; 

@Repository
public class EmployeeDao {

	private NamedParameterJdbcTemplate namedParameterJdbcTemplate;
	private final Sql sql;
	private static final String EMPNO ="EMPNO";
	private static final String ENAME ="ENAME";
	private static final String SAL ="SAL";
	private static final String HIREDATE ="HIREDATE";

    public EmployeeDao(NamedParameterJdbcTemplate namedParameterJdbcTemplate) {
        this.namedParameterJdbcTemplate = namedParameterJdbcTemplate;
        this.sql = new Sql(this.getClass());
    }
    
    public List<Employee> getAllEmployees() {
       final  String sql = this.sql.form("getEmployees.sql");
        return namedParameterJdbcTemplate.query(sql, (rs, rowNum) -> {
            Employee emp = new Employee();
            emp.setEmpno(rs.getString(EMPNO));
            emp.setEname(rs.getString(ENAME));
            emp.setSal(rs.getString(SAL));
            emp.setHiredate(DateUtility.toOffsetDateTime(rs.getTimestamp(HIREDATE)));
            return emp;
        });
    }
    
    public ReturnStatus updateEmployeeSalary(final Employee emp ) {
    	final String sql = this.sql.form("updateEmployeeSalary.sql");
    	final Map<String,Object> paramter = new HashMap<>();
    	paramter.put(EMPNO, emp.getEmpno());
    	paramter.put(SAL, emp.getSal());
    	final  int count = this.namedParameterJdbcTemplate.update(sql, paramter);
    	return count > 0 ?  ReturnStatus.ofSuccess("SUCCESS"): ReturnStatus.ofError("FAILED");
    }
}
