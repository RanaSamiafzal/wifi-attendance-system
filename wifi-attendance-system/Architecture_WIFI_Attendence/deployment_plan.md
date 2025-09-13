# Application Packaging and Deployment Plan

## Overview

This document outlines the plan for packaging the WiFi Based Attendance System for local deployment. This includes creating installation packages, configuration files, and deployment instructions.

## Deployment Goals

### Technical Goals
1. Create easily deployable package
2. Ensure consistent installation across environments
3. Provide clear setup instructions
4. Enable easy configuration

### User Goals
1. Simplify installation process
2. Minimize setup time
3. Reduce configuration complexity
4. Provide clear troubleshooting guidance

## Packaging Strategy

### Package Structure
```
wifi-attendance-system/
├── backend/
│   ├── dist/ (compiled backend code)
│   ├── node_modules/
│   ├── config/
│   │   ├── default.json
│   │   ├── production.json
│   │   └── development.json
│   ├── database/
│   │   ├── schema.sql
│   │   └── seed-data.sql
│   ├── scripts/
│   │   ├── start.sh
│   │   ├── stop.sh
│   │   ├── backup.sh
│   │   └── restore.sh
│   ├── logs/
│   └── package.json
├── frontend/
│   ├── dist/ (built frontend assets)
│   ├── node_modules/
│   ├── public/
│   │   ├── index.html
│   │   └── assets/
│   └── package.json
├── documentation/
│   ├── installation-guide.md
│   ├── configuration-guide.md
│   ├── user-manual.md
│   └── troubleshooting.md
├── deployment/
│   ├── docker/
│   │   ├── docker-compose.yml
│   │   ├── Dockerfile.backend
│   │   └── Dockerfile.frontend
│   ├── kubernetes/
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   └── configmap.yaml
│   ├── systemd/
│   │   ├── backend.service
│   │   └── frontend.service
│   └── scripts/
│       ├── install.sh
│       ├── uninstall.sh
│       ├── upgrade.sh
│       └── check-health.sh
├── LICENSE
├── README.md
└── VERSION
```

### Release Package Contents
1. **Compiled Application**
   - Backend server files
   - Frontend built assets
   - Dependency packages

2. **Configuration Files**
   - Default configuration templates
   - Environment-specific settings
   - Database connection settings

3. **Documentation**
   - Installation guide
   - Configuration guide
   - User manual
   - Troubleshooting guide

4. **Deployment Scripts**
   - Installation scripts
   - Service management scripts
   - Health check scripts
   - Backup/restore scripts

5. **Database Assets**
   - Schema definition files
   - Sample data
   - Migration scripts

## Installation Process

### Prerequisites
1. **System Requirements**
   - Operating System: Linux (Ubuntu 20.04+), macOS, or Windows with WSL
   - Node.js: v16.x or higher
   - MySQL: v8.0 or higher
   - RAM: 4GB minimum
   - Disk Space: 10GB free space

2. **Network Requirements**
   - Internet access for initial setup
   - Local network access for Wi-Fi detection
   - Port availability (3000 for backend, 3001 for frontend)

3. **User Permissions**
   - Administrative privileges for installation
   - Database administration access
   - Network configuration access

### Installation Steps

1. **Package Extraction**
   ```bash
   tar -xzf wifi-attendance-system-v1.0.0.tar.gz
   cd wifi-attendance-system
   ```

2. **Environment Setup**
   ```bash
   # Install Node.js dependencies
   cd backend && npm install --production
   cd ../frontend && npm install --production
   
   # Install system dependencies
   sudo apt-get update
   sudo apt-get install mysql-server
   ```

3. **Database Configuration**
   ```bash
   # Start MySQL service
   sudo service mysql start
   
   # Create database and user
   mysql -u root -p < database/schema.sql
   
   # Load sample data (optional)
   mysql -u root -p < database/seed-data.sql
   ```

4. **Application Configuration**
   ```bash
   # Copy and edit configuration files
   cp config/default.json config/production.json
   # Edit production.json with actual values
   ```

5. **Service Installation**
   ```bash
   # Install as systemd services
   sudo cp deployment/systemd/*.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable backend.service
   sudo systemctl enable frontend.service
   ```

6. **Start Services**
   ```bash
   sudo systemctl start backend.service
   sudo systemctl start frontend.service
   ```

7. **Post-Installation Setup**
   - Access admin panel at http://localhost:3001/admin
   - Configure office location
   - Set up Wi-Fi network settings
   - Create initial admin user

## Configuration Management

### Configuration Files
1. **Backend Configuration**
   ```json
   {
     "server": {
       "port": 3000,
       "host": "0.0.0.0"
     },
     "database": {
       "host": "localhost",
       "port": 3306,
       "name": "attendance_db",
       "user": "attendance_user",
       "password": "secure_password"
     },
     "jwt": {
       "secret": "jwt_secret_key",
       "expiresIn": "24h"
     },
     "wifi": {
       "interface": "eth0",
       "subnet": "192.168.1.0/24",
       "gateway": "192.168.1.1",
       "scanInterval": 300000
     }
   }
   ```

2. **Frontend Configuration**
   ```json
   {
     "api": {
       "baseUrl": "http://localhost:3000/api"
     },
     "app": {
       "name": "WiFi Attendance System",
       "version": "1.0.0"
     }
   }
   ```

### Environment Variables
1. **Security Settings**
   - JWT_SECRET
   - DB_PASSWORD
   - ADMIN_EMAIL
   - ADMIN_PASSWORD

2. **Network Settings**
   - WIFI_INTERFACE
   - OFFICE_SUBNET
   - OFFICE_GATEWAY

3. **Performance Settings**
   - NODE_ENV
   - LOG_LEVEL
   - MAX_CONNECTIONS

## Deployment Options

### Local Installation
1. **Direct Installation**
   - Install directly on server
   - Manual service management
   - Direct database access

2. **Containerized Installation**
   - Docker Compose setup
   - Isolated environments
   - Easy scaling

3. **Virtual Machine Installation**
   - Pre-configured VM image
   - Consistent environments
   - Easy backup/restore

### Service Management

1. **Systemd Services**
   ```ini
   [Unit]
   Description=WiFi Attendance System Backend
   After=network.target mysql.service
   
   [Service]
   Type=simple
   User=attendance
   WorkingDirectory=/opt/wifi-attendance-system/backend
   ExecStart=/usr/bin/node server.js
   Restart=always
   RestartSec=10
   
   [Install]
   WantedBy=multi-user.target
   ```

2. **Docker Deployment**
   ```yaml
   version: '3.8'
   services:
     backend:
       build:
         context: ../backend
         dockerfile: Dockerfile.backend
       ports:
         - "3000:3000"
       environment:
         - DB_HOST=mysql
         - JWT_SECRET=secret_key
       depends_on:
         - mysql
   
     frontend:
       build:
         context: ../frontend
         dockerfile: Dockerfile.frontend
       ports:
         - "3001:80"
   
     mysql:
       image: mysql:8.0
       environment:
         - MYSQL_ROOT_PASSWORD=root_password
         - MYSQL_DATABASE=attendance_db
       volumes:
         - mysql_data:/var/lib/mysql
         - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql
   
   volumes:
     mysql_data:
   ```

## Health Monitoring

### Health Check Endpoints
1. **Backend Health**
   ```
   GET /health
   Response: {
     "status": "healthy",
     "timestamp": "2023-05-15T10:30:00Z",
     "services": {
       "database": "connected",
       "wifi": "scanning",
       "api": "responsive"
     }
   }
   ```

2. **Frontend Health**
   ```
   GET /health
   Response: {
     "status": "healthy",
     "timestamp": "2023-05-15T10:30:00Z",
     "services": {
       "api": "connected",
       "ui": "responsive"
     }
   }
   ```

### Monitoring Scripts
1. **Health Check Script**
   ```bash
   #!/bin/bash
   BACKEND_HEALTH=$(curl -s http://localhost:3000/health)
   FRONTEND_HEALTH=$(curl -s http://localhost:3001/health)
   
   if [[ $BACKEND_HEALTH == *"healthy"* && $FRONTEND_HEALTH == *"healthy"* ]]; then
     echo "All services are healthy"
     exit 0
   else
     echo "Services are unhealthy"
     exit 1
   fi
   ```

2. **Log Monitoring**
   ```bash
   #!/bin/bash
   tail -f /var/log/attendance/backend.log | while read line; do
     if [[ $line == *"ERROR"* ]]; then
       echo "Error detected: $line"
       # Send alert
     fi
   done
   ```

## Backup and Recovery

### Backup Strategy
1. **Database Backup**
   ```bash
   #!/bin/bash
   mysqldump -u root -p attendance_db > backups/attendance_db_$(date +%Y%m%d).sql
   ```

2. **Application Backup**
   ```bash
   #!/bin/bash
   tar -czf backups/app_backup_$(date +%Y%m%d).tar.gz \
       /opt/wifi-attendance-system \
       /etc/systemd/system/backend.service \
       /etc/systemd/system/frontend.service
   ```

3. **Configuration Backup**
   ```bash
   #!/bin/bash
   cp -r /opt/wifi-attendance-system/backend/config backups/config_$(date +%Y%m%d)
   ```

### Recovery Process
1. **Database Recovery**
   ```bash
   mysql -u root -p attendance_db < backups/attendance_db_20230515.sql
   ```

2. **Application Recovery**
   ```bash
   tar -xzf backups/app_backup_20230515.tar.gz -C /
   sudo systemctl restart backend.service
   sudo systemctl restart frontend.service
   ```

## Upgrade Process

### Version Management
1. **Version File**
   ```
   VERSION=1.0.0
   RELEASE_DATE=2023-05-15
   ```

2. **Upgrade Script**
   ```bash
   #!/bin/bash
   # Check current version
   CURRENT_VERSION=$(cat VERSION)
   
   # Download new version
   wget https://example.com/wifi-attendance-system-$1.tar.gz
   
   # Stop services
   sudo systemctl stop backend.service
   sudo systemctl stop frontend.service
   
   # Backup current installation
   ./deployment/scripts/backup.sh
   
   # Extract new version
   tar -xzf wifi-attendance-system-$1.tar.gz
   
   # Run database migrations
   cd backend && npm run migrate
   
   # Start services
   sudo systemctl start backend.service
   sudo systemctl start frontend.service
   
   # Verify upgrade
   ./deployment/scripts/check-health.sh
   ```

## Troubleshooting

### Common Issues
1. **Database Connection Failed**
   - Check MySQL service status
   - Verify database credentials
   - Check firewall settings

2. **Wi-Fi Detection Not Working**
   - Verify network interface
   - Check permissions
   - Validate subnet configuration

3. **Services Not Starting**
   - Check logs in /var/log/attendance/
   - Verify configuration files
   - Check system resources

4. **API Errors**
   - Check backend logs
   - Verify JWT configuration
   - Check network connectivity

### Diagnostic Commands
1. **Service Status**
   ```bash
   sudo systemctl status backend.service
   sudo systemctl status frontend.service
   ```

2. **Log Inspection**
   ```bash
   journalctl -u backend.service -f
   journalctl -u frontend.service -f
   ```

3. **Network Check**
   ```bash
   ip addr show
   netstat -tlnp | grep 3000
   ```

4. **Database Check**
   ```bash
   mysql -u root -p -e "SHOW DATABASES;"
   ```

## Security Considerations

### Secure Installation
1. **File Permissions**
   ```bash
   sudo chown -R attendance:attendance /opt/wifi-attendance-system
   sudo chmod 600 /opt/wifi-attendance-system/backend/config/*.json
   ```

2. **Network Security**
   - Configure firewall rules
   - Use HTTPS in production
   - Limit access to necessary ports

3. **Data Security**
   - Encrypt sensitive configuration
   - Use strong passwords
   - Regular security updates

## Implementation Steps

1. Create deployment package structure
2. Prepare compiled application files
3. Create configuration templates
4. Develop installation scripts
5. Create service management files
6. Prepare documentation
7. Test installation process
8. Create backup/restore procedures
9. Develop upgrade process
10. Document troubleshooting procedures
11. Package everything into distributable format
12. Create installation verification procedures

## Quality Assurance

### Deployment Testing
1. **Installation Testing**
   - Clean installation on fresh system
   - Upgrade from previous version
   - Rollback procedures

2. **Configuration Testing**
   - Default configuration
   - Custom configuration
   - Environment variables

3. **Service Testing**
   - Service startup
   - Service shutdown
   - Service restart

4. **Health Check Testing**
   - Backend health endpoint
   - Frontend health endpoint
   - Monitoring scripts

### User Acceptance Testing
1. **Installation Experience**
   - Time to complete installation
   - Clarity of instructions
   - Error handling

2. **Configuration Experience**
   - Ease of configuration
   - Default settings appropriateness
   - Documentation quality

3. **Service Management**
   - Service control simplicity
   - Monitoring effectiveness
   - Recovery procedures

## Distribution

### Package Formats
1. **Tarball (.tar.gz)**
   - Standard Unix format
   - Easy extraction
   - Small size

2. **ZIP Archive (.zip)**
   - Windows compatibility
   - Easy extraction
   - Widely supported

3. **Docker Images**
   - Containerized deployment
   - Consistent environments
   - Easy scaling

### Distribution Channels
1. **Direct Download**
   - Company website
   - GitHub releases
   - File server

2. **Package Managers**
   - APT repository
   - YUM repository
   - Homebrew formula

3. **Cloud Storage**
   - AWS S3
   - Google Cloud Storage
   - Azure Blob Storage

## Maintenance

### Update Procedures
1. **Patch Releases**
   - Bug fixes only
   - Backward compatible
   - Quick deployment

2. **Minor Releases**
   - New features
   - Backward compatible
   - Standard deployment

3. **Major Releases**
   - Breaking changes
   - Migration required
   - Careful deployment

### End-of-Life Process
1. **Deprecation Notice**
   - Advance notice
   - Migration path
   - Support timeline

2. **Final Release**
   - Last security updates
   - Migration tools
   - Documentation

3. **Removal**
   - Package removal
   - Service shutdown
   - Data archival