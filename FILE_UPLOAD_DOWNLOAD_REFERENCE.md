# File Upload and Download Enhancement - Quick Reference

## What Changed?

### 1. File Size Limit
**Before**: 1MB maximum  
**After**: 30MB maximum  
**Impact**: Can now upload larger documents, presentations, and media files

---

### 2. Filename Validation
**Before**: 
- Only allowed: `a-z`, `A-Z`, `0-9`, `_`, `-`
- Rejected files with spaces or other characters
- User had to rename files before upload

**After**:
- Allows: `a-z`, `A-Z`, `0-9`, `_`, `-`, `.`, spaces
- Automatically sanitizes invalid characters
- User gets notification if filename changed
- No need to manually rename files

**Examples**:
```
"My Report (2024).pdf"     → "My_Report_2024.pdf"
"Project@Work.docx"        → "Project_Work.docx"
"file   with   spaces.txt" → "file_with_spaces.txt"
"data-analysis_v2.xlsx"    → "data-analysis_v2.xlsx" (unchanged)
```

---

### 3. File Organization
**Before**: 
```
entity_type/entity_id/timestamp.ext
```

**After**:
```
entity_type/entity_id/category/timestamp.ext
```

**Example**:
```
company/abc-123/marketing/1703612345678.pdf
company/abc-123/branding/1703612345679.png
```

**Benefits**:
- Better organization by category
- Easier to locate files
- Cleaner folder structure

---

### 4. File Download
**Before**: No download functionality  
**After**: 
- Download button next to each file
- Downloads with original filename
- Secure download through Supabase
- Works for all file types

---

### 5. File Size Display
**Before**: Always showed KB  
**After**: 
- Files < 1MB: Shows in KB (e.g., "245.67 KB")
- Files ≥ 1MB: Shows in MB (e.g., "15.42 MB")

---

## User Interface Changes

### Upload Dialog
**Before**:
```
"Upload a file (max 1MB). Filename must contain 
only English letters and numbers."
```

**After**:
```
"Upload a file (max 30MB). Filename will be sanitized 
to contain only English letters, numbers, spaces, 
hyphens, underscores, and dots."
```

### File Listing
**Before**:
```
┌─────────────────────────────────────┐
│ Filename.pdf                        │
│ 1.25 MB                             │
│                          [Delete]   │
└─────────────────────────────────────┘
```

**After**:
```
┌─────────────────────────────────────┐
│ Filename.pdf                        │
│ 1.25 MB                             │
│                [Download] [Delete]  │
└─────────────────────────────────────┘
```

---

## Technical Changes

### Files Modified
1. **src/components/files/FileUploadDialog.tsx**
   - Increased MAX_FILE_SIZE to 30MB
   - Added sanitizeFilename() function
   - Improved validation logic
   - Better file size display

2. **src/db/api.ts**
   - Enhanced uploadFile() with sanitization
   - Added category to file path
   - New downloadFile() function
   - Better error handling

3. **src/pages/CompanyDetailPage.tsx**
   - Added download functionality
   - New handleFileDownload() handler
   - Download button with icon
   - Improved file size display

---

## Security Features

### Authentication
- ✅ All operations require login
- ✅ Supabase auth validates requests
- ✅ Session-based access control

### Row Level Security (RLS)
- ✅ Users can only access their own files
- ✅ Storage bucket policies enforce isolation
- ✅ Database policies filter by user_id

### Filename Sanitization
- ✅ Prevents directory traversal
- ✅ Removes harmful characters
- ✅ Applied at frontend and backend
- ✅ Maintains file extension integrity

### File Size Limits
- ✅ 30MB frontend validation
- ✅ Backend validation for security
- ✅ Supabase storage limits as safeguard

---

## Usage Guide

### Uploading a File
1. Go to company detail page
2. Click "Files" tab
3. Click "Upload File" button
4. Select category (Marketing, Branding, etc.)
5. Choose file (max 30MB)
6. Click "Upload"
7. File appears in selected category

### Downloading a File
1. Go to company detail page
2. Click "Files" tab
3. Find the file you want
4. Click blue download icon (↓)
5. File downloads with original name

### File Categories
- **Marketing**: Marketing materials, campaigns
- **Branding**: Logos, brand guidelines
- **Development**: Code, technical docs
- **Icons**: Icon files, graphics
- **Office**: General office documents
- **General**: Miscellaneous files

---

## Supported File Types

### Documents
- PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, RTF

### Images
- JPG, JPEG, PNG, GIF, SVG, WEBP, BMP, ICO

### Archives
- ZIP, RAR, 7Z, TAR, GZ

### Code
- JS, TS, JSX, TSX, HTML, CSS, JSON, XML, MD

### Media
- MP4, MP3, AVI, MOV, WMV, WAV, OGG

### Other
- Any file type supported by browser download

---

## Error Messages

### File Too Large
```
Title: "File Too Large"
Description: "File size must be less than 30MB"
```

### Filename Sanitized
```
Title: "Filename Sanitized"
Description: "Filename changed to: [new_filename]"
```

### Upload Success
```
Title: "Success"
Description: "File uploaded successfully"
```

### Download Success
```
Title: "Success"
Description: "File downloaded successfully"
```

### Upload Error
```
Title: "Error"
Description: "Failed to upload file"
```

### Download Error
```
Title: "Error"
Description: "Failed to download file"
```

---

## Troubleshooting

### Q: Why was my filename changed?
**A**: Filenames with special characters are automatically sanitized for security. The system replaces invalid characters with underscores and removes extra spaces.

### Q: Can I upload files larger than 30MB?
**A**: No, the system limit is 30MB. If you need to upload larger files, consider compressing them first or splitting into multiple files.

### Q: Why can't I see my uploaded files?
**A**: Make sure you're logged in as the correct user and viewing the right company. Try refreshing the page. Files are isolated per user for security.

### Q: The download button doesn't work
**A**: Check your browser's popup blocker settings. Make sure you have a stable internet connection. Check the browser console for errors.

### Q: Can I download files uploaded by other users?
**A**: No, for security reasons, you can only access files you uploaded yourself. Each user has isolated file storage.

---

## Performance Tips

### For Faster Uploads
- Use stable internet connection
- Compress large files before upload
- Upload during off-peak hours
- Close unnecessary browser tabs

### For Faster Downloads
- Use wired connection if possible
- Ensure sufficient disk space
- Close other downloads
- Use modern browser (Chrome, Firefox, Edge)

---

## Best Practices

### Filename Conventions
✅ **Good**:
- `company_report_2024.pdf`
- `logo-final-v2.png`
- `Project Document.docx`

❌ **Avoid**:
- `file@#$%.pdf` (will be sanitized)
- `my!!!file.doc` (will be sanitized)
- Very long names (200+ chars)

### File Organization
- Use appropriate categories
- Use descriptive filenames
- Keep file sizes reasonable
- Delete old/unused files
- Regular cleanup of storage

### Security
- Don't upload sensitive personal data
- Use strong passwords for password vault
- Logout when done
- Don't share login credentials
- Regular security audits

---

## API Reference

### uploadFile()
```typescript
uploadFile(
  file: File,
  entity_type: string,
  entity_id: string,
  category: string
): Promise<string>
```

**Parameters**:
- `file`: File object to upload
- `entity_type`: 'company', 'client', or 'skill'
- `entity_id`: UUID of the entity
- `category`: File category

**Returns**: Storage path string

---

### downloadFile()
```typescript
downloadFile(
  filePath: string,
  originalFilename: string
): Promise<void>
```

**Parameters**:
- `filePath`: Storage path of the file
- `originalFilename`: Name to use for downloaded file

**Returns**: Promise that resolves when download starts

---

### sanitizeFilename()
```typescript
sanitizeFilename(filename: string): string
```

**Parameters**:
- `filename`: Original filename

**Returns**: Sanitized filename

**Rules**:
- Keeps: a-z, A-Z, 0-9, _, -, ., space
- Replaces invalid chars with underscore
- Collapses multiple underscores/spaces
- Trims leading/trailing underscores
- Preserves file extension

---

## Statistics

### Before Enhancement
- Max file size: 1MB
- Allowed chars: 62 (a-z, A-Z, 0-9, _, -)
- Download: Not available
- File organization: 2 levels
- Size display: KB only

### After Enhancement
- Max file size: 30MB (30x increase)
- Allowed chars: 65 (added ., space, auto-sanitize)
- Download: ✅ Available
- File organization: 3 levels (added category)
- Size display: KB and MB

---

## Version History

### Version 1.0 (Original)
- 1MB file size limit
- Strict filename validation
- No download functionality
- Basic file organization

### Version 2.0 (Current)
- 30MB file size limit
- Flexible filename sanitization
- Full download functionality
- Enhanced file organization
- Better file size display
- Improved error handling
- Security enhancements

---

## Future Enhancements (Planned)

Potential improvements for future versions:
1. Bulk file upload (multiple files)
2. Drag-and-drop interface
3. File preview before download
4. File versioning system
5. File sharing between users
6. Advanced search and filtering
7. Automatic file compression
8. Image thumbnail generation
9. File type restrictions by category
10. Upload progress indicator

---

## Support

For issues or questions:
1. Check this documentation
2. Review error messages
3. Check browser console
4. Verify authentication
5. Test network connection
6. Contact system administrator

---

## Compliance

### Data Privacy
- Files are user-isolated
- No cross-user access
- Secure storage with Supabase
- RLS policies enforced

### File Types
- No restrictions on file types
- User responsible for content
- System sanitizes filenames only
- No content scanning/filtering

### Storage Limits
- 30MB per file
- No total storage limit (Supabase managed)
- Regular cleanup recommended
- Monitor storage usage

---

## Conclusion

The enhanced file upload and download system provides:
- ✅ Larger file support (30MB)
- ✅ Flexible filename handling
- ✅ Secure download functionality
- ✅ Better file organization
- ✅ Improved user experience
- ✅ Maintained security standards

All changes are backward compatible and don't affect existing functionality.
