-- Sample data for WiFi Based Attendance System

-- Insert sample departments
INSERT INTO departments (name) VALUES 
('Engineering'),
('Marketing'),
('Sales'),
('Human Resources'),
('Finance');

-- Insert sample admin user
INSERT INTO admins (username, email, password) VALUES
('admin', 'admin@example.com', 'admin');

-- Insert sample employees
INSERT INTO employees (employee_id, name, email, password, department, position, mac_address) VALUES 
('EMP001', 'John Doe', 'john.doe@example.com', '$2a$12$CwTycUXWue0Thq9StjUM0uJ8Q6h6v6b6Z6b6b6b6b6b6b6b6b6b6b', 'Engineering', 'Software Engineer', '00:1A:2B:3C:4D:5E'),
('EMP002', 'Jane Smith', 'jane.smith@example.com', '$2a$12$examplehashedpasswordforjane', 'Marketing', 'Marketing Specialist', '00:2A:3B:4C:5D:6E'),
('EMP003', 'Robert Johnson', 'robert.johnson@example.com', '$2a$12$examplehashedpasswordforrobert', 'Sales', 'Sales Manager', '00:3A:4B:5C:6D:7E'),
('EMP004', 'Emily Williams', 'emily.williams@example.com', '$2a$12$examplehashedpasswordforemily', 'Human Resources', 'HR Specialist', '00:4A:5B:6C:7D:8E'),
('EMP005', 'Michael Brown', 'michael.brown@example.com', '$2a$12$examplehashedpasswordformichael', 'Finance', 'Financial Analyst', '00:5A:6B:7C:8D:9E');

-- Insert sample leave requests
-- Temporarily disable foreign key checks to avoid constraint errors
SET FOREIGN_KEY_CHECKS=0;

INSERT INTO leave_requests (employee_id, start_date, end_date, reason, status) VALUES 
(1, '2023-05-20', '2023-05-22', 'Vacation', 'approved'),
(2, '2023-05-25', '2023-05-25', 'Doctor appointment', 'pending'),
(3, '2023-06-01', '2023-06-02', 'Personal leave', 'rejected');

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS=1;

-- Insert sample settings
INSERT INTO settings (setting_key, setting_value, description) VALUES 
('office_start_time', '09:00:00', 'Office start time'),
('office_end_time', '18:00:00', 'Office end time'),
('late_threshold', '30', 'Late arrival threshold in minutes');

-- Insert sample attendance records
-- Temporarily disable foreign key checks to avoid constraint errors
SET FOREIGN_KEY_CHECKS=0;

INSERT INTO attendance (employee_id, check_in_time, check_out_time, method, ip_address, mac_address) VALUES 
(1, '2023-05-15 09:15:30', '2023-05-15 17:30:00', 'wifi', '192.168.1.105', '00:1A:2B:3C:4D:5E'),
(2, '2023-05-15 09:20:15', '2023-05-15 17:45:00', 'qr', '192.168.1.110', '00:2A:3B:4C:5D:6E'),
(3, '2023-05-15 09:30:45', '2023-05-15 18:00:00', 'gps', '192.168.1.115', '00:3A:4B:5C:6D:7E'),
(4, '2023-05-15 09:10:20', '2023-05-15 17:25:00', 'manual', '192.168.1.120', '00:4A:5B:6C:7D:8E'),
(5, '2023-05-15 09:25:35', '2023-05-15 17:50:00', 'wifi', '192.168.1.125', '00:5A:6B:7C:8D:9E');

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS=1;
