# File Upload and Download - Testing Guide

## Quick Test Scenarios

### Test 1: Upload Small File (< 1MB)
**Steps**:
1. Login to the system
2. Navigate to Companies page
3. Click on any company
4. Go to "Files" tab
5. Click "Upload File" button
6. Select category (e.g., "Marketing")
7. Choose a file under 1MB (e.g., small PDF or image)
8. Click "Upload"

**Expected Result**:
- ✅ File uploads successfully
- ✅ Success toast notification appears
- ✅ File appears in the selected category
- ✅ File size shows in KB (e.g., "245.67 KB")
- ✅ Download and Delete buttons visible

---

### Test 2: Upload Large File (1MB - 30MB)
**Steps**:
1. Follow steps 1-6 from Test 1
2. Choose a file between 1MB and 30MB
3. Click "Upload"

**Expected Result**:
- ✅ File uploads successfully
- ✅ File size shows in MB (e.g., "15.42 MB")
- ✅ Upload completes without errors
- ✅ File appears in listing

---

### Test 3: Upload File Over 30MB
**Steps**:
1. Follow steps 1-6 from Test 1
2. Choose a file larger than 30MB
3. Observe behavior

**Expected Result**:
- ❌ File is rejected
- ✅ Error toast appears: "File Too Large - File size must be less than 30MB"
- ✅ Upload dialog remains open
- ✅ No file is uploaded

---

### Test 4: Upload File with Special Characters
**Steps**:
1. Follow steps 1-6 from Test 1
2. Choose a file with special characters in name:
   - Example: "My Report@#$%2024 (Final).pdf"
3. Observe filename change

**Expected Result**:
- ✅ File is accepted
- ✅ Toast notification: "Filename Sanitized - Filename changed to: My_Report_2024_Final.pdf"
- ✅ File uploads with sanitized name
- ✅ Sanitized filename appears in listing

---

### Test 5: Upload File with Spaces
**Steps**:
1. Follow steps 1-6 from Test 1
2. Choose a file with spaces in name:
   - Example: "Project Document 2024.docx"
3. Observe behavior

**Expected Result**:
- ✅ File is accepted
- ✅ Spaces are preserved (converted to single underscore if multiple)
- ✅ Filename: "Project_Document_2024.docx"
- ✅ File uploads successfully

---

### Test 6: Download File
**Steps**:
1. Navigate to company with uploaded files
2. Go to "Files" tab
3. Find any uploaded file
4. Click the blue download icon (↓)
5. Check browser downloads folder

**Expected Result**:
- ✅ File downloads immediately
- ✅ Success toast: "File downloaded successfully"
- ✅ Downloaded file has original filename
- ✅ File opens correctly in appropriate application
- ✅ File content is intact

---

### Test 7: Download Different File Types
**Test each file type**:
- PDF document
- Word document (.docx)
- Excel spreadsheet (.xlsx)
- Image (.jpg, .png)
- ZIP archive
- Text file (.txt)

**Expected Result**:
- ✅ All file types download correctly
- ✅ Original filenames preserved
- ✅ Files open in correct applications
- ✅ No corruption or errors

---

### Test 8: Delete File
**Steps**:
1. Navigate to company with uploaded files
2. Go to "Files" tab
3. Find any uploaded file
4. Click the red delete icon (🗑️)
5. Observe behavior

**Expected Result**:
- ✅ File is deleted immediately
- ✅ Success toast: "File deleted successfully"
- ✅ File disappears from listing
- ✅ File is removed from storage
- ✅ Page refreshes to show updated list

---

### Test 9: Multiple Files in Different Categories
**Steps**:
1. Upload files to different categories:
   - Marketing: "brochure.pdf"
   - Branding: "logo.png"
   - Development: "code.zip"
   - Office: "report.docx"
2. Verify organization

**Expected Result**:
- ✅ Files appear in correct categories
- ✅ Each category shows as separate card
- ✅ Files are organized properly
- ✅ Download works for all files
- ✅ Delete works for all files

---

### Test 10: File Size Display
**Test different file sizes**:
- 50 KB file
- 500 KB file
- 1.5 MB file
- 15 MB file
- 29 MB file

**Expected Result**:
- ✅ Files under 1MB show in KB (e.g., "500.00 KB")
- ✅ Files over 1MB show in MB (e.g., "1.50 MB")
- ✅ Size display is accurate
- ✅ Format is consistent

---

### Test 11: Filename Sanitization Examples

| Original Filename | Sanitized Filename | Should Upload |
|-------------------|-------------------|---------------|
| `report.pdf` | `report.pdf` | ✅ Yes |
| `my file.docx` | `my_file.docx` | ✅ Yes |
| `file@#$%.txt` | `file_.txt` | ✅ Yes |
| `test___file.pdf` | `test_file.pdf` | ✅ Yes |
| `image (1).jpg` | `image_1.jpg` | ✅ Yes |
| `data-2024.xlsx` | `data-2024.xlsx` | ✅ Yes |
| `file_name.zip` | `file_name.zip` | ✅ Yes |
| `测试文件.pdf` | `_.pdf` | ✅ Yes (Chinese chars removed) |
| `file!@#$%^&*().doc` | `file_.doc` | ✅ Yes |

---

### Test 12: Security Testing

#### Test 12a: User Isolation
**Steps**:
1. Login as first admin user
2. Upload files to a company
3. Logout
4. Login as second admin user (if exists)
5. Try to access first user's company files

**Expected Result**:
- ✅ Second user cannot see first user's files
- ✅ Second user cannot download first user's files
- ✅ Data isolation is enforced

#### Test 12b: Authentication Required
**Steps**:
1. Logout from system
2. Try to access company detail page directly via URL
3. Observe behavior

**Expected Result**:
- ✅ Redirected to login page
- ✅ Cannot access files without authentication
- ✅ No file operations possible

---

### Test 13: Error Handling

#### Test 13a: Network Error During Upload
**Steps**:
1. Start file upload
2. Disconnect network (or simulate slow connection)
3. Observe behavior

**Expected Result**:
- ✅ Error toast appears
- ✅ Upload fails gracefully
- ✅ No partial files created
- ✅ User can retry

#### Test 13b: Network Error During Download
**Steps**:
1. Start file download
2. Disconnect network mid-download
3. Observe behavior

**Expected Result**:
- ✅ Error toast appears
- ✅ Download fails gracefully
- ✅ User can retry

---

### Test 14: UI/UX Testing

#### Test 14a: Button States
**Verify**:
- ✅ Download button shows blue icon
- ✅ Delete button shows red icon
- ✅ Hover effects work correctly
- ✅ Tooltips appear on hover
- ✅ Icons are clearly visible

#### Test 14b: Toast Notifications
**Verify all notifications appear**:
- ✅ "File uploaded successfully"
- ✅ "File downloaded successfully"
- ✅ "File deleted successfully"
- ✅ "Filename Sanitized - Filename changed to: ..."
- ✅ "File Too Large - File size must be less than 30MB"
- ✅ Error messages for failures

#### Test 14c: Loading States
**Verify**:
- ✅ "Uploading..." text appears during upload
- ✅ Upload button disabled during upload
- ✅ Cancel button disabled during upload
- ✅ File input disabled during upload

---

### Test 15: Edge Cases

#### Test 15a: File with No Extension
**Steps**:
1. Try to upload file without extension (e.g., "README")
2. Observe behavior

**Expected Result**:
- ✅ File uploads successfully
- ✅ No extension added
- ✅ Download works correctly

#### Test 15b: File with Multiple Dots
**Steps**:
1. Upload file like "my.file.name.v2.pdf"
2. Observe behavior

**Expected Result**:
- ✅ File uploads successfully
- ✅ Extension (.pdf) preserved
- ✅ Dots in filename handled correctly

#### Test 15c: Very Long Filename
**Steps**:
1. Upload file with very long name (200+ characters)
2. Observe behavior

**Expected Result**:
- ✅ File uploads successfully
- ✅ Filename truncated in display if needed
- ✅ Full filename preserved in database
- ✅ Download uses full original filename

---

## Browser Compatibility Testing

Test in multiple browsers:
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Verify**:
- File upload works
- File download works
- Filename preservation works
- Toast notifications appear
- UI renders correctly

---

## Performance Testing

### Test 16: Upload Speed
**Test with different file sizes**:
- 1 MB file
- 10 MB file
- 20 MB file
- 29 MB file

**Measure**:
- Upload time
- UI responsiveness
- Success rate

**Expected**:
- ✅ Reasonable upload times based on connection
- ✅ UI remains responsive
- ✅ No browser freezing

### Test 17: Download Speed
**Test with different file sizes**:
- 1 MB file
- 10 MB file
- 20 MB file
- 29 MB file

**Measure**:
- Download time
- Browser responsiveness
- File integrity

**Expected**:
- ✅ Fast download initiation
- ✅ Correct file size downloaded
- ✅ No corruption

---

## Regression Testing

Verify existing functionality still works:
- ✅ Company CRUD operations
- ✅ Client management
- ✅ Skills tracking
- ✅ Todos management
- ✅ Password vault
- ✅ Finance tracking
- ✅ Reports generation
- ✅ Dashboard statistics
- ✅ User authentication
- ✅ Navigation between pages

---

## Success Criteria

All tests pass when:
- ✅ Files up to 30MB upload successfully
- ✅ Files over 30MB are rejected with clear error
- ✅ Filenames are properly sanitized
- ✅ Download preserves original filenames
- ✅ All file types download correctly
- ✅ File size displays correctly (KB/MB)
- ✅ Toast notifications work properly
- ✅ Security policies enforce user isolation
- ✅ UI is intuitive and responsive
- ✅ No console errors
- ✅ Lint checks pass
- ✅ Existing functionality unaffected

---

## Test Results Template

```
## Test Results - [Date]

### File Upload Tests
- [ ] Small file upload (< 1MB)
- [ ] Large file upload (1-30MB)
- [ ] Oversized file rejection (> 30MB)
- [ ] Special characters sanitization
- [ ] Spaces in filename
- [ ] Multiple files in categories

### File Download Tests
- [ ] Download PDF
- [ ] Download image
- [ ] Download document
- [ ] Download archive
- [ ] Filename preservation
- [ ] All file types work

### UI/UX Tests
- [ ] Button states correct
- [ ] Toast notifications appear
- [ ] Loading states work
- [ ] File size display correct
- [ ] Icons and colors correct

### Security Tests
- [ ] User isolation enforced
- [ ] Authentication required
- [ ] RLS policies work

### Error Handling Tests
- [ ] Network errors handled
- [ ] Invalid files rejected
- [ ] Error messages clear

### Performance Tests
- [ ] Upload speed acceptable
- [ ] Download speed acceptable
- [ ] UI remains responsive

### Regression Tests
- [ ] All existing features work
- [ ] No new bugs introduced
- [ ] Navigation works
- [ ] Data integrity maintained

### Code Quality
- [ ] npm run lint passes
- [ ] No console errors
- [ ] TypeScript types correct

### Notes
[Add any observations or issues found during testing]
```

---

## Common Issues and Solutions

### Issue: File won't upload
**Check**:
- File size under 30MB?
- Network connection stable?
- Logged in as authenticated user?
- Browser console for errors?

### Issue: Download doesn't start
**Check**:
- Browser popup blocker disabled?
- File exists in storage?
- Network connection stable?
- Browser console for errors?

### Issue: Filename looks wrong
**Check**:
- Special characters were sanitized (expected)
- Check notification for sanitized filename
- Original sanitized name preserved for download

### Issue: Cannot see uploaded files
**Check**:
- Refresh the page
- Correct company selected?
- Files uploaded to correct category?
- Logged in as correct user?

---

## Automated Testing (Future)

Consider implementing:
1. Unit tests for sanitizeFilename()
2. Integration tests for upload/download
3. E2E tests for complete workflows
4. Performance benchmarks
5. Security penetration tests

---

## Conclusion

This testing guide covers all aspects of the enhanced file upload and download functionality. Follow each test scenario to ensure the system works correctly and securely.
