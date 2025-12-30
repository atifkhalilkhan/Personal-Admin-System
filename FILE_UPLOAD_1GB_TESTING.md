# 1GB File Upload - Quick Testing Guide

## Quick Verification Tests

### Test 1: Verify 1GB Limit in UI
**Steps**:
1. Login to the system
2. Navigate to any company detail page
3. Click "Files" tab
4. Click "Upload File" button
5. Check the dialog description

**Expected Result**:
- ✅ Dialog shows: "Upload a file (max 1GB)"
- ✅ Not "max 30MB"

---

### Test 2: Upload Small File (Baseline)
**Steps**:
1. Select a file < 10MB
2. Choose any category
3. Click Upload

**Expected Result**:
- ✅ Uploads successfully
- ✅ File size shows in MB or KB
- ✅ Success notification appears
- ✅ File appears in listing

---

### Test 3: Upload Medium File (100MB - 500MB)
**Steps**:
1. Select a file between 100MB and 500MB
2. Choose any category
3. Click Upload
4. Wait for upload to complete

**Expected Result**:
- ✅ Upload succeeds
- ✅ File size shows in MB (e.g., "245.67 MB")
- ✅ Success notification appears
- ✅ File appears in listing with correct size

---

### Test 4: Upload Large File (500MB - 1GB)
**Steps**:
1. Select a file between 500MB and 1GB
2. Choose any category
3. Click Upload
4. Wait for upload (may take several minutes)

**Expected Result**:
- ✅ Upload succeeds
- ✅ File size shows in MB or GB (e.g., "0.85 GB" or "850.00 MB")
- ✅ Success notification appears
- ✅ File appears in listing

---

### Test 5: Reject File Over 1GB
**Steps**:
1. Select a file larger than 1GB
2. Observe immediate feedback

**Expected Result**:
- ❌ File is rejected
- ✅ Error toast appears: "File Too Large - File size must be less than 1GB"
- ✅ Not "less than 30MB"
- ✅ Upload dialog remains open
- ✅ No file is uploaded

---

### Test 6: File Size Display - GB Format
**Steps**:
1. Upload a file larger than 1GB (if possible, or check existing large files)
2. View file in listing

**Expected Result**:
- ✅ File size displays in GB format (e.g., "1.25 GB")
- ✅ Not in MB (e.g., not "1250.00 MB")

---

### Test 7: Download Large File
**Steps**:
1. Find a file > 100MB in the listing
2. Click the blue download icon
3. Wait for download to complete

**Expected Result**:
- ✅ Download starts immediately
- ✅ File downloads with original filename
- ✅ Success notification appears
- ✅ Downloaded file is complete and not corrupted
- ✅ File size matches original

---

### Test 8: Filename Sanitization Still Works
**Steps**:
1. Select a file with special characters (e.g., "Test@File#2024.pdf")
2. Upload the file

**Expected Result**:
- ✅ Filename is sanitized (e.g., "Test_File_2024.pdf")
- ✅ Notification shows: "Filename Sanitized - Filename changed to: Test_File_2024.pdf"
- ✅ Upload succeeds
- ✅ File appears with sanitized name

---

### Test 9: File Organization Still Works
**Steps**:
1. Upload files to different categories:
   - Marketing
   - Branding
   - Development
2. Check file listings

**Expected Result**:
- ✅ Files appear in correct categories
- ✅ Each category shows as separate card
- ✅ Files are organized properly

---

### Test 10: Security Still Works
**Steps**:
1. Upload a file
2. Check database (if possible) or verify in UI
3. Ensure only you can see your files

**Expected Result**:
- ✅ File is associated with your user_id
- ✅ Other users cannot see your files
- ✅ RLS policies are enforced

---

## File Size Display Verification

Test that file sizes display correctly in the appropriate unit:

| File Size | Expected Display | Format |
|-----------|------------------|--------|
| 500 KB | "500.00 KB" | KB |
| 5 MB | "5.00 MB" | MB |
| 50 MB | "50.00 MB" | MB |
| 500 MB | "500.00 MB" | MB |
| 1 GB | "1.00 GB" | GB |
| 1.5 GB | "1.50 GB" | GB |

---

## Error Message Verification

Verify all error messages mention "1GB" not "30MB":

### ✅ File Too Large Error
```
Title: "File Too Large"
Description: "File size must be less than 1GB"
```

### ✅ Dialog Description
```
"Upload a file (max 1GB). Filename will be sanitized..."
```

---

## Performance Benchmarks

Measure upload times for different file sizes:

| File Size | Expected Time (100 Mbps) | Expected Time (50 Mbps) |
|-----------|--------------------------|-------------------------|
| 10 MB | ~1 second | ~2 seconds |
| 100 MB | ~8 seconds | ~16 seconds |
| 500 MB | ~40 seconds | ~80 seconds |
| 1 GB | ~80 seconds | ~160 seconds |

**Note**: Actual times may vary based on network conditions, server load, and browser performance.

---

## Regression Tests (Quick Check)

Verify existing functionality still works:

- [ ] Company CRUD operations
- [ ] Client management
- [ ] Skills tracking
- [ ] Todos management
- [ ] Password vault
- [ ] Finance tracking
- [ ] Reports generation
- [ ] Dashboard statistics
- [ ] Navigation between pages
- [ ] User authentication

---

## Browser Compatibility

Test in multiple browsers:

- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers (if applicable)

**Verify**:
- File upload works
- File size validation works
- Error messages display correctly
- Download works
- UI renders correctly

---

## Code Quality Verification

```bash
# Run lint check
npm run lint

# Expected output:
# Checked 91 files in ~1300ms. No fixes applied.
```

**Status**: ✅ PASSED

---

## Common Issues and Solutions

### Issue: Upload fails for large files

**Check**:
1. Network connection is stable
2. Browser has enough memory
3. Supabase storage quota not exceeded
4. File is actually under 1GB

**Solutions**:
- Use wired connection
- Close other tabs/applications
- Check Supabase dashboard for storage usage
- Verify file size before upload

### Issue: Upload takes very long

**Expected Behavior**: Large files (500MB+) will take several minutes

**Tips**:
- Don't close browser during upload
- Don't navigate away from page
- Ensure stable internet connection
- Upload during off-peak hours

### Issue: Browser becomes unresponsive

**Possible Cause**: Browser memory limit with very large files

**Solutions**:
- Close other tabs
- Restart browser
- Try different browser
- Upload smaller files

---

## Success Criteria

All tests pass when:

- ✅ Files up to 1GB upload successfully
- ✅ Files over 1GB are rejected with "1GB" error message
- ✅ File size displays correctly (KB/MB/GB)
- ✅ Dialog description shows "max 1GB"
- ✅ Download works for all file sizes
- ✅ Filename sanitization still works
- ✅ File organization still works
- ✅ Security measures still enforced
- ✅ All existing features unaffected
- ✅ No console errors
- ✅ Lint checks pass

---

## Test Results Template

```
## Test Results - [Date]

### File Size Limit Tests
- [ ] UI shows "max 1GB" in dialog
- [ ] Error message says "less than 1GB"
- [ ] Files under 1GB upload successfully
- [ ] Files over 1GB are rejected

### File Size Display Tests
- [ ] KB display works (< 1MB)
- [ ] MB display works (1MB - 1GB)
- [ ] GB display works (≥ 1GB)

### Upload Tests
- [ ] Small file (< 10MB) uploads
- [ ] Medium file (100-500MB) uploads
- [ ] Large file (500MB-1GB) uploads
- [ ] File size shown correctly

### Download Tests
- [ ] Small file downloads
- [ ] Medium file downloads
- [ ] Large file downloads
- [ ] Original filename preserved

### Functionality Tests
- [ ] Filename sanitization works
- [ ] File organization works
- [ ] Security measures work
- [ ] All existing features work

### Performance Tests
- [ ] Upload time acceptable
- [ ] Download time acceptable
- [ ] UI remains responsive
- [ ] No browser crashes

### Code Quality
- [ ] npm run lint passes
- [ ] No console errors
- [ ] No TypeScript errors

### Notes
[Add any observations or issues]

### Overall Status
[ ] PASSED - All tests successful
[ ] FAILED - Issues found (describe below)

### Issues Found
[List any issues discovered during testing]
```

---

## Quick Smoke Test (5 Minutes)

For a quick verification, run these essential tests:

1. **Check UI Text** (30 seconds)
   - Open upload dialog
   - Verify "max 1GB" is shown

2. **Upload Small File** (1 minute)
   - Upload a 5MB file
   - Verify success

3. **Test File Size Rejection** (30 seconds)
   - Try to select a file > 1GB
   - Verify error message says "1GB"

4. **Check File Size Display** (1 minute)
   - View uploaded files
   - Verify sizes show in correct units

5. **Test Download** (1 minute)
   - Download a file
   - Verify it works

6. **Run Lint** (1 minute)
   - Run `npm run lint`
   - Verify no errors

**Total Time**: ~5 minutes

**If all pass**: ✅ System is working correctly

---

## Conclusion

This testing guide provides a comprehensive yet efficient way to verify the 1GB file upload update. Follow the tests in order, document results, and report any issues found.

**Remember**:
- Large file uploads take time - be patient
- Network stability is crucial for large files
- Browser performance matters for very large files
- All existing functionality should remain unchanged

Happy testing! 🚀
