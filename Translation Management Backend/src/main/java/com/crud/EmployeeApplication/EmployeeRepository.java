package com.crud.EmployeeApplication;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
	
	
	
	//List<Employee> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);

}
