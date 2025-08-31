const { exec } = require('child_process');
const { promisify } = require('util');
const attendanceModel = require('../models/attendanceModel');
const employeeModel = require('../models/employeeModel');

const execPromise = promisify(exec);

/**
 * Get ARP table entries
 * @returns {Promise<Array>} - Array of ARP table entries
 */
const getARPTable = async () => {
  try {
    // This command works on Linux/Mac systems
    const { stdout } = await execPromise('arp -a');
    
    // Parse ARP table output
    const devices = [];
    const lines = stdout.split('\n');
    
    for (const line of lines) {
      // Parse line (format: hostname (ip) at mac_address [interface])
      const match = line.match(/(.*) \((\d+\.\d+\.\d+\.\d+)\) at ([a-fA-F0-9:]+)/);
      if (match) {
        devices.push({
          hostname: match[1].trim(),
          ipAddress: match[2],
          macAddress: match[3].toLowerCase(),
          timestamp: new Date()
        });
      }
    }
    
    return devices;
  } catch (error) {
    console.error('Error getting ARP table:', error);
    return [];
  }
};

/**
 * Mark attendance for connected devices
 * @returns {Promise<object>} - Attendance marking results
 */
const markAttendanceForConnectedDevices = async () => {
  try {
    // Get connected devices
    const devices = await getARPTable();
    
    // Get all employees with MAC addresses
    const employees = await employeeModel.getAllEmployees();
    
    // Create a map of MAC addresses to employee IDs
    const macToEmployee = {};
    employees.forEach(employee => {
      if (employee.mac_address) {
        macToEmployee[employee.mac_address.toLowerCase()] = employee.id;
      }
    });
    
    // Process each device
    const attendanceRecords = [];
    const processedEmployees = new Set();
    
    for (const device of devices) {
      const employeeId = macToEmployee[device.macAddress];
      
      // Check if employee exists and hasn't been processed yet
      if (employeeId && !processedEmployees.has(employeeId)) {
        // Check if attendance already marked today
        const existingAttendance = await attendanceModel.getTodaysAttendance(employeeId);
        
        if (!existingAttendance) {
          // Mark attendance
          const attendanceData = {
            employee_id: employeeId,
            method: 'wifi',
            ip_address: device.ipAddress,
            mac_address: device.macAddress,
            location: 'Office Network'
          };
          
          const attendanceRecord = await attendanceModel.createAttendance(attendanceData);
          attendanceRecords.push(attendanceRecord);
        }
        
        // Add to processed set to avoid duplicates
        processedEmployees.add(employeeId);
      }
    }
    
    return {
      scannedAt: new Date(),
      totalDevices: devices.length,
      matchedEmployees: attendanceRecords.length,
      attendanceRecords
    };
  } catch (error) {
    console.error('Error marking attendance for connected devices:', error);
    throw error;
  }
};

/**
 * Validate if a device is on the office network
 * @param {string} ipAddress - IP address to validate
 * @param {string} subnet - Office subnet (e.g., 192.168.1.0/24)
 * @returns {boolean} - True if device is on office network
 */
const validateOfficeNetwork = (ipAddress, subnet) => {
  // This is a simplified validation - in a real system, you would implement proper subnet checking
  // For now, we'll just check if the IP starts with the expected prefix
  const subnetPrefix = subnet.split('/')[0].split('.').slice(0, 3).join('.');
  const ipPrefix = ipAddress.split('.').slice(0, 3).join('.');
  
  return ipPrefix === subnetPrefix;
};

module.exports = {
  getARPTable,
  markAttendanceForConnectedDevices,
  validateOfficeNetwork
};