# Personal Admin System Requirements Document
\n## 1. System Overview\n
### 1.1 System Name

Personal Admin System

### 1.2 System Description\n
A comprehensive, single-user administrative system designed for personal and company management. This is a secure, scalable web application built exclusively for one admin user to manage companies, clients, skills, tasks, passwords, and finances in a centralized dashboard.

### 1.3 Core Principles

- Single admin user only (not multi-user or SaaS)
- Clean architecture (MVC pattern)
- Security-first approach
- Simple yet powerful user experience
- Dashboard-driven interface
- Full CRUD operations on all entities
- Production-quality implementation

## 2. System Modules

### 2.1 Dashboard Module

- Display total counts: companies, clients, files, skills
- Show todo statistics: pending, completed, missed
- Display wallet balance
- Show current month income (from companies and clients)
- Show current month expenses\n- Quick action buttons: add client, add todo, add payment
- Built-in filters: date range, type, status
- Overview tables for recent activities

### 2.2 Company Management Module

- Company profile information: name, email, website\n- Hosting information storage
- Domain information storage
- Licenses and accounts tracking
- File management system with categories: Marketing, Branding, Development, Icons, Office
- File operations: upload, preview, download, delete
- Structured folder organization
- Monthly payment tracking per company

### 2.3 Client Management Module

- Client basic information: name, email, phone, status
- Client bio and notes section
- Client file upload capability
- Payment history tracking
- Total and monthly payment summaries per client
- Clean listing interface\n
### 2.4 Skills Tracker Module
\n- Skill name
- Progress percentage indicator
- Notes section
- Resources links
- File attachments per skill
- Personal growth tracking functionality

### 2.5 Todos / Daily Work Tracker Module

- Daily todo items
- Status options: Pending, Completed, Missed
- Link todos to: Company, Client, or Skill
- Date-based tracking
- Performance reporting capability\n
### 2.6 Password Vault Module (High Security)

- Store encrypted credentials for:
  - Employee emails and passwords
  - Hosting accounts
  - Domain accounts
  - Google accounts
  - Social media accounts: Instagram, Facebook, Twitter, LinkedIn, YouTube, TikTok
- Password encryption (never plain text)
- Show/hide password toggle
- Secure access controls

### 2.7 Finance / Amount Management Module

- Wallet system showing total available balance (displayed as whole numbers only)
- Dynamic balance calculation from all transactions in real-time
- Breakdown display:
  - Monthly income (whole numbers only)
  - Monthly expenses (whole numbers only)
  - Total available balance (whole numbers only)
- Company monthly income tracking
- Client payment records
- Expense tracking
- Automatic wallet balance updates
- Monthly and yearly financial overview
- Finance dashboard section
- All amounts displayed without decimals\n
### 2.8 Reports Module

- Weekly PDF report generation:
  - Summarize last 7 days
  - Todos summary (completed, pending, missed)
  - Income summary (whole numbers only)\n  - Expense summary (whole numbers only)
  - Activities overview
- Monthly PDF report generation:\n  - Summarize current month
  - Todos summary (completed, pending, missed)
  - Income summary (whole numbers only)\n  - Expense summary (whole numbers only)
  - Clients and companies activity
  - Files uploaded count
- All amounts in reports displayed as whole numbers (no decimals)
- PDF storage in reports folder
- View and download functionality for generated reports
- Display message when no reports are generated yet
- Report listing interface with generation date and type

### 2.9 File Upload and Download Module

####2.9.1 File Upload Requirements

- Maximum file size: 30 MB per upload
- Allowed filename characters: English letters (a-z, A-Z), numbers (0-9), underscore (_), hyphen (-), dot (.), and spaces\n- Automatic filename sanitization: remove any special characters not in the allowed list
- Module-based file organization: files automatically moved to appropriate folders based on module (company, client, skill, report, etc.)
- File metadata storage in database:\n  - Original filename
  - File path
  - Associated module
  - Uploaded by (admin user)
  - Upload timestamp
- File size validation before upload
- Filename validation and sanitization before saving
- Error handling for oversized files or invalid filenames

#### 2.9.2 File Download Requirements

- Download button displayed next to each uploaded file in dashboard and file listings
- One-click download functionality preserving original filename
- Security validation: ensure only valid, existing files can be downloaded
- Support for all allowed file types\n- Direct download to user's computer with proper content-type headers
- Access control: only authenticated admin can download files
- Download logging for audit purposes

## 3. Technical Requirements
\n### 3.1 Architecture

- Clean MVC architecture
- Modular structure
- Scalable design\n- Separation of concerns

### 3.2 File Structure

- Public folder: only expose required assets
- Protected core logic
- Organized uploads by module
- Separated sensitive files
- Clean naming conventions
- Scalable folder hierarchy
- Module-specific upload directories: /uploads/companies/, /uploads/clients/, /uploads/skills/, /uploads/reports/

### 3.3 Security Requirements

- Admin authentication system
- Session-based access control
- Encrypted password vault
- Environment variables for secrets
- No sensitive data in public files
- Secure password handling
- File upload validation and sanitization
- Download access control and validation

### 3.4 Database Schema

- Tables for: companies, clients, skills, todos, passwords, transactions, files, reports
- Files table includes: id, original_name, sanitized_name, file_path, module_type, file_size, uploaded_by, upload_timestamp
- Proper relationships and foreign keys
- Indexed fields for performance
- Encrypted fields for sensitive data
\n## 4. Design Style\n
- Color scheme: Professional dashboard theme with primary color #2563eb (blue), secondary color #64748b (slate gray), accent color #10b981 (green for positive metrics)
- Layout: Card-based dashboard layout with grid system for metrics, sidebar navigation for modules
- Visual details: Rounded corners (8px), subtle shadows for depth, clean borders, modern iconography, smooth transitions
- Typography: Clear hierarchy with sans-serif font family, bold headings, readable body text

## 5. Implementation Notes

- Use this document as the single source of truth
- Do not add or assume any features that are not written here
- Start by designing the database schema and folder structure first
- Do not write UI code until architecture is finalized\n- Wallet balance must be calculated dynamically from transactions table
- All financial amounts must be rounded to whole numbers for display
- Reports generation must use existing database records and file structure
- File upload must validate size (30 MB max) and sanitize filenames before saving
- File download must preserve original filenames and implement security checks
- Only File Upload and Download functionality has been updated; all other modules remain unchanged