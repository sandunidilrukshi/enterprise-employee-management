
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


---

## Architecture Diagram

![Enterprise Cloud Architecture](screenshots/Phase-08-Final-Project/08-05-Final-Architecture.png)

For the editable Mermaid source, see:
[docs/architecture.mmd](docs/architecture.mmd)

## Project Evidence & Screenshots

The repository includes implementation evidence organized by project phase.

| Phase | Evidence |
|---|---|
| Phase 01 | [AWS Fundamentals](screenshots/Phase-01-AWS-Fundamentals/) |
| Phase 02 | [Cloud Networking](screenshots/Phase-02-Cloud-Networking/) |
| Phase 03 | [Server Infrastructure](screenshots/Phase-03-Server-Infrastructure/) |
| Phase 04 | [Application & Database](screenshots/Phase-04-Application-Database/) |
| Phase 05 | [Cloud Security](screenshots/Phase-05-Cloud-Security/) |
| Phase 06 | [Monitoring](screenshots/Phase-06-Monitoring/) |
| Phase 07 | [Automation & CI/CD](screenshots/Phase-07-Automation-CICD/) |
| Phase 08 | [Final Project](screenshots/Phase-08-Final-Project/) |

## Technical Documentation

- [Final Project Report](docs/FINAL-PROJECT-REPORT.md)
- [Architecture Source](docs/architecture.mmd)
- [Automation Scripts](scripts/)
- [GitHub Actions CI Workflow](.github/workflows/ci.yml)

## Verification

- GitHub Actions CI workflow successfully passed.
- PostgreSQL backup and isolated restore were tested.
- Automated API tests were implemented.
- Sensitive environment files are excluded from Git.
- AWS infrastructure was audited in the Singapore region.

## Deployment Scope

The AWS VPC networking infrastructure was implemented in AWS.

The Linux application environment, Node.js application and PostgreSQL database run locally using WSL Ubuntu.

EC2, RDS and Application Load Balancer workloads were not deployed.

## Cost Verification

AWS billing screenshots recorded an estimated December 2026 cost of USD 0.00 and an available promotional credit balance of USD 100.00 at the time of verification.

These values represent the account status at the time captured and are not a guarantee of future costs.
