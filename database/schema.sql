-- Create Database
CREATE DATABASE IF NOT EXISTS health_tracker;
USE health_tracker;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    age INT,
    gender ENUM('male', 'female', 'other'),
    height DECIMAL(5,2),
    weight DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create HealthLogs Table
CREATE TABLE IF NOT EXISTS health_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    date DATE NOT NULL,
    sleep_hours DECIMAL(3,1),
    calories_intake INT,
    water_intake INT,
    steps INT,
    mood ENUM('happy', 'neutral', 'sad', 'stressed', 'energetic'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_date (user_id, date)
);

-- Create Predictions Table
CREATE TABLE IF NOT EXISTS predictions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    date DATE NOT NULL,
    prediction_text TEXT NOT NULL,
    risk_level ENUM('low', 'medium', 'high') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert Sample Data (Optional)
INSERT INTO users (name, email, password, age, gender, height, weight) VALUES
('John Doe', 'john@example.com', '$2a$10$ExampleHashedPassword', 30, 'male', 175.5, 70.2),
('Jane Smith', 'jane@example.com', '$2a$10$ExampleHashedPassword2', 28, 'female', 162.0, 58.5);

INSERT INTO health_logs (user_id, date, sleep_hours, calories_intake, water_intake, steps, mood) VALUES
(1, CURDATE() - INTERVAL 1 DAY, 7.5, 2200, 2000, 8500, 'happy'),
(1, CURDATE() - INTERVAL 2 DAY, 6.0, 2500, 1800, 7000, 'neutral'),
(1, CURDATE() - INTERVAL 3 DAY, 8.0, 2100, 2200, 10000, 'energetic'),
(2, CURDATE() - INTERVAL 1 DAY, 7.0, 1800, 2000, 9000, 'happy'),
(2, CURDATE() - INTERVAL 2 DAY, 6.5, 1900, 2100, 8000, 'stressed');