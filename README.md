# TranslationManager
Translation Manager user third party api and translation english phrase into two other language.

This project is a full-stack web application built with Spring Boot (backend) and Angular (frontend).
It provides two main modules:



Translation Management – Save English words/phrases, auto-translate into French & Spanish via MyMemory API
, manage contexts, search, edit, and delete translations.
Tech Stack

Backend: Java, Spring Boot, Spring Data JPA, Hibernate, MySQL

Frontend: Angular, Bootstrap, TypeScript

API Integration: MyMemory Translation API (for automatic translations)



Translation Module

Add English text → auto-translate into French & Spanish

Add context (extra description/category)

Edit existing translations

Delete translations

Search translations by text or context

List all translations in a table

Clone the repo & open the backend project in your IDE (IntelliJ/Eclipse).

Configure application.properties:

spring.datasource.url=jdbc:mysql://localhost:3306/your_db_name
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

Run the Spring Boot application:

mvn spring-boot:run
The backend will start at: http://localhost:8080

Frontend Setup

Navigate to the frontend folder.

Install dependencies:

npm install


Run the Angular app:

ng serve --port 4202


The frontend will be available at: http://localhost:4202
API Endpoints
Employee

GET /api/v1/employees → list employees

POST /api/v1/employees → create new employee

GET /api/v1/employees/{id} → get employee by id

PUT /api/v1/employees/{id} → update employee

DELETE /api/v1/employees/{id} → delete employee

Translation

GET /api/v1/translations → list translations

POST /api/v1/translations → create new translation (auto-translates French & Spanish)

GET /api/v1/translations/{id} → get translation by id

PUT /api/v1/translations/{id} → update translation

DELETE /api/v1/translations/{id} → delete translation

GET /api/v1/translations/search?q=text → search translations

Database Schema
-- Create database
CREATE DATABASE your_db_name;

-- Use the database
USE your_db_name;

-- Create table for translations
CREATE TABLE translations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    text_english VARCHAR(255) NOT NULL,
    text_french VARCHAR(255),
    text_spanish VARCHAR(255),
    context VARCHAR(255)
);

Database Schema for Employees
-- Create database
CREATE DATABASE db_name;

-- Use the database
USE employee_db;

-- Create employee table
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL
);

/////// 
# Getting Started

### Reference Documentation
For further reference, please consider the following sections:

[Official Apache Maven documentation](https://maven.apache.org/guides/index.html)
[Spring Boot Maven Plugin Reference Guide](https://docs.spring.io/spring-boot/3.4.1/maven-plugin)
[Create an OCI image](https://docs.spring.io/spring-boot/3.4.1/maven-plugin/build-image.html)
[Spring Web](https://docs.spring.io/spring-boot/3.4.1/reference/web/servlet.html)
[Spring Data JPA](https://docs.spring.io/spring-boot/3.4.1/reference/data/sql.html#data.sql.jpa-and-spring-data)

### Guides
The following guides illustrate how to use some features concretely:

[Building a RESTful Web Service](https://spring.io/guides/gs/rest-service/)
[Serving Web Content with Spring MVC](https://spring.io/guides/gs/serving-web-content/)
[Building REST services with Spring](https://spring.io/guides/tutorials/rest/)
[Accessing Data with JPA](https://spring.io/guides/gs/accessing-data-jpa/)
[Accessing data with MySQL](https://spring.io/guides/gs/accessing-data-mysql/)

### Maven Parent overrides

Due to Maven's design, elements are inherited from the parent POM to the project POM.
While most of the inheritance is fine, it also inherits unwanted elements like <license> and <developers> from the parent.
To prevent this, the project POM contains empty overrides for these elements.
If you manually switch to a different parent and actually want the inheritance, you need to remove those overrides.
