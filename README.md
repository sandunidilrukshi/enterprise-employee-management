
# Final Project Report

## Enterprise Cloud Infrastructure & Employee Management System

### 1. Introduction

This project demonstrates the design and implementation of an enterprise-focused cloud networking and application environment using AWS and open-source technologies.

### 2. Objectives

- Design an isolated AWS VPC architecture.
- Implement public and private network segmentation.
- Configure network security controls.
- Deploy a local Linux application environment.
- Develop a REST API and PostgreSQL database.
- Implement monitoring and automation.
- Establish an automated CI workflow.

### 3. AWS Infrastructure

AWS Region: Singapore (ap-southeast-1)

VPC: 10.20.0.0/16

The VPC contains two public subnets, two private application subnets and two private database subnets distributed across two Availability Zones.

### 4. Application Development

The Employee Management Application uses Node.js, Express.js and PostgreSQL.

CRUD operations were implemented and automated API tests were prepared.

### 5. Security

The project includes IAM permissions, MFA, Security Groups, Network ACLs, Linux firewall configuration, SSH key authentication and encryption demonstrations.

### 6. Monitoring

Linux system monitoring and application monitoring were implemented with local monitoring commands and log inspection.

### 7. Automation

Bash scripts automate application lifecycle management, database backups, isolated restore tests, health checks and log inspections.

GitHub Actions provides automated testing through a CI workflow.

### 8. Cost Management

AWS resources were audited in Singapore. The December 2026 estimated bill displayed USD 0.00 and the Free Tier dashboard displayed USD 100.00 remaining at the time of inspection.

No EC2, RDS, NAT Gateway, Elastic IP or Load Balancer was deployed.

### 9. Deployment Scope

The AWS networking infrastructure was implemented in AWS. The application, database and Linux server demonstrations were implemented in the local WSL Ubuntu environment.

### 10. Conclusion

This project provided practical experience in cloud networking, security, Linux administration, application development, database management, monitoring and automation.

It demonstrates the integration of networking and cloud technologies in an enterprise-oriented project.

