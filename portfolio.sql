CREATE TABLE user_info (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    role VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    location VARCHAR(100),
    summary TEXT,
    gpa VARCHAR(20),
    university VARCHAR(150),
    graduation_year VARCHAR(10)
);

CREATE TABLE skills (
    id INT PRIMARY KEY AUTO_INCREMENT,
    skill_name VARCHAR(100),
    category VARCHAR(50)
);

CREATE TABLE projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(150),
    description TEXT
);

CREATE TABLE certificates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200)
);

INSERT INTO user_info VALUES (1, 'Ghaith Al-Mutairi', 'Software Engineer',
'ghaithatallah1@gmail.com', '0552714030', 'Saudi Arabia',
'Software Engineering student with excellent academic performance and strong foundation in software development and project management.',
'3.93 / 4.00', 'University of Hail', '2027');

INSERT INTO skills (skill_name, category) VALUES
('Java', 'technical'), ('C#', 'technical'), ('HTML', 'technical'),
('CSS', 'technical'), ('JavaScript', 'technical'), ('SQL', 'technical'),
('ASP.NET Core MVC', 'technical'), ('Oracle Database', 'technical'), ('Git', 'technical'),
('Problem Solving', 'soft'), ('Analytical Thinking', 'soft'),
('Communication', 'soft'), ('Teamwork', 'soft');

INSERT INTO projects (title, description) VALUES
('Web Application', 'Responsive website using HTML, CSS, and JavaScript with user-friendly interface.'),
('Database Management System', 'Designed and implemented a SQL database with tables, queries, and relationships.');

INSERT INTO certificates (title) VALUES
('Certified Business Professional (CBP) – Project Management, IBTA 2025'),
('Oracle Database SQL Certification'),
('C# Programming Training'),
('Web Development (HTML, CSS, JavaScript)'),
('ASP.NET Core MVC Training');
