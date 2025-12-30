# Task: Enhance File Upload and Download Functionality

## Plan
- [x] Step 1: Update File Upload Validation (Completed)
  - [x] Change max file size from 1MB to 30MB
  - [x] Update filename validation to allow: a-z, A-Z, 0-9, _, -, ., and spaces
  - [x] Implement filename sanitization function
  - [x] Update error messages and UI text
- [x] Step 2: Update Backend File Upload Functions (Completed)
  - [x] Update uploadFile() in api.ts to sanitize filenames
  - [x] Ensure files are organized by module folders (company/entity_id/category/timestamp.ext)
  - [x] Preserve original filename in database metadata
- [x] Step 3: Implement File Download Functionality (Completed)
  - [x] Add downloadFile() function in api.ts
  - [x] Implement secure download with authentication check
  - [x] Preserve original filename on download
- [x] Step 4: Update UI Components (Completed)
  - [x] Add Download button to file listings in CompanyDetailPage
  - [x] Update FileUploadDialog with new validation rules
  - [x] Add proper icons and tooltips for download/delete actions
- [x] Step 5: Testing and Validation (Completed)
  - [x] Run npm run lint - All checks passed

## Notes
- Max file size: 30MB (31,457,280 bytes)
- Allowed filename characters: a-z, A-Z, 0-9, _, -, ., spaces
- Sanitize by removing/replacing invalid characters with underscores
- Preserve original filename in database
- Download works for all file types
- Security: Supabase RLS policies ensure only authenticated users can access their own files
- File organization: entity_type/entity_id/category/timestamp.ext
- Currently only CompanyDetailPage has file upload/download (as per original system design)
