
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE, 
    password VARCHAR(255)
    );
CREATE TABLE family_members (
     id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(100),
    role VARCHAR(50),
    FOREIGN KEY (user_id) REFERENCES users(id)
    );
CREATE TABLE medications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    member_id INT,
    name VARCHAR(100),
    schedule VARCHAR(100),
    dosage VARCHAR(100),
    notes TEXT,
    FOREIGN KEY (member_id) REFERENCES family_members(id)
);
    