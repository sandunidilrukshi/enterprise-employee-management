# Final Project Report

## Enterprise Cloud Infrastructure & Employee Management System

### 1. Introduction

This project demonstrates enterprise-focused cloud networking, security, monitoring and application management using AWS and open-source technologies.

### 2. Objectives

- Design an isolated AWS VPC architecture.
- Implement public and private network segmentation.
- Configure network security controls.
- Develop a REST API and PostgreSQL database.
- Implement monitoring and automation.
- Establish an automated CI workflow.

### 3. AWS Infrastructure

- Region: Singapore (ap-southeast-1)
- VPC: 10.20.0.0/16
- Availability Zones: ap-southeast-1a and ap-southeast-1b
- Public Subnets: 2
- Private Application Subnets: 2
- Private Database Subnets: 2
- Internet Gateway
- Route Tables
- Security Groups
- Network ACLs

### 4. Application Development

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express
- Database: PostgreSQL 18
- Web Server: Nginx

### 5. Security

- IAM permissions
- Root account MFA
- Least privilege principles
- Security Groups
- Network ACLs
- Linux UFW firewall
- SSH key authentication
- AES-256 encryption demonstration
- Environment variable protection

### 6. Monitoring

- CPU monitoring
- Memory monitoring
- Disk monitoring
- Network monitoring
- Application health checks
- Linux log monitoring

### 7. Automation

- Application startup and shutdown
- Database backup and restore
- Automated health checks
- Log monitoring
- Git automation
- Automated API tests
- GitHub Actions CI

### 8. Cost Management

- AWS Free Plan
- No EC2 instances deployed
- No NAT Gateway deployed
- No Elastic IP allocated
- No RDS instances deployed
- No Load Balancer deployed

December 2026 estimated bill was USD 0.00
at the time of verification.

### 9. Deployment Scope

AWS networking infrastructure was implemented in AWS.

The application, database and Linux server practicals
were implemented locally using WSL Ubuntu.

### 10. Conclusion

This project provided practical experience in
AWS networking, Linux administration, cybersecurity,
application development, database management,
monitoring and automation.
