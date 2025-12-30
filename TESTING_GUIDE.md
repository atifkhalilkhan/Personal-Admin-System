# Testing Guide - Login and Session Fix

## Quick Test Checklist

### 1. Test Data Isolation

**Test with First Admin (atif)**:
```
1. Login with username: atif
2. Go to Dashboard - should see existing data counts
3. Go to Companies - should see existing companies
4. Go to Clients - should see existing clients
5. Create a new company - should succeed
6. Logout
```

**Test with Second Admin (bilal)**:
```
1. Login with username: bilal
2. Go to Dashboard - should see ZERO counts (no data)
3. Go to Companies - should see EMPTY list
4. Go to Clients - should see EMPTY list
5. Create a new company - should succeed and only bilal can see it
6. Logout
```

**Verify Isolation**:
```
1. Login as atif again
2. Should NOT see the company created by bilal
3. Should only see atif's own data
```

### 2. Test Signup Prevention

**Try to Create New Admin**:
```
1. Logout if logged in
2. Go to signup page
3. Enter new username and password
4. Click Sign Up
5. Should see error: "System is limited to a single admin user. Signup is disabled."
6. Should NOT create new account
```

### 3. Test All Modules

For each logged-in user, test:

**Companies Module**:
- [ ] List companies (should only show user's companies)
- [ ] Create new company (should be associated with user)
- [ ] Edit company (should only edit user's companies)
- [ ] Delete company (should only delete user's companies)
- [ ] Upload files (should be associated with user)

**Clients Module**:
- [ ] List clients (should only show user's clients)
- [ ] Create new client (should be associated with user)
- [ ] Edit client (should only edit user's clients)
- [ ] Delete client (should only delete user's clients)
- [ ] Add payment (should be associated with user)

**Skills Module**:
- [ ] List skills (should only show user's skills)
- [ ] Create new skill (should be associated with user)
- [ ] Update progress (should only update user's skills)
- [ ] Delete skill (should only delete user's skills)

**Todos Module**:
- [ ] List todos (should only show user's todos)
- [ ] Create new todo (should be associated with user)
- [ ] Mark as complete (should only update user's todos)
- [ ] Delete todo (should only delete user's todos)

**Password Vault**:
- [ ] List passwords (should only show user's passwords)
- [ ] Create new password (should be associated with user)
- [ ] View password (should only view user's passwords)
- [ ] Delete password (should only delete user's passwords)

**Finance Module**:
- [ ] View wallet balance (should show user's balance)
- [ ] Add income (should update user's wallet)
- [ ] Add expense (should update user's wallet)
- [ ] View transactions (should only show user's transactions)

**Reports Module**:
- [ ] List reports (should only show user's reports)
- [ ] Generate report (should be associated with user)
- [ ] View report (should only view user's reports)
- [ ] Delete report (should only delete user's reports)

### 4. Test Dashboard Metrics

**For First Admin (atif)**:
```
Dashboard should show:
- Companies count: [number of atif's companies]
- Clients count: [number of atif's clients]
- Skills count: [number of atif's skills]
- Files count: [number of atif's files]
- Todos: [atif's todo statistics]
- Wallet: [atif's balance]
- Monthly income/expenses: [atif's transactions]
```

**For Second Admin (bilal)**:
```
Dashboard should show:
- Companies count: 0 (or bilal's count if created)
- Clients count: 0 (or bilal's count if created)
- Skills count: 0 (or bilal's count if created)
- Files count: 0 (or bilal's count if created)
- Todos: 0 pending, 0 completed, 0 missed
- Wallet: 0.00 (or bilal's balance)
- Monthly income/expenses: 0.00
```

### 5. Test Session Persistence

**Test Session Across Page Refreshes**:
```
1. Login as atif
2. Navigate to Companies page
3. Refresh browser (F5)
4. Should remain logged in as atif
5. Should still see atif's companies
6. Navigate to different pages
7. Should consistently see atif's data
```

**Test Logout**:
```
1. Login as atif
2. Click Logout
3. Should redirect to login page
4. Try to access /dashboard directly
5. Should redirect to login page
6. Login again
7. Should see atif's data again
```

### 6. Test Error Handling

**Test Invalid Login**:
```
1. Try to login with wrong username
2. Should show error message
3. Try to login with wrong password
4. Should show error message
```

**Test Unauthorized Access**:
```
1. Logout
2. Try to access /dashboard directly
3. Should redirect to login
4. Try to access /companies directly
5. Should redirect to login
```

### 7. Browser Console Checks

**Check for Errors**:
```
1. Open browser console (F12)
2. Login and navigate through pages
3. Should see NO errors related to:
   - user_id missing
   - authentication failures
   - RLS policy violations
   - TypeScript errors
```

**Check Network Requests**:
```
1. Open Network tab in browser console
2. Create a new company
3. Check the request payload
4. Should include user_id field
5. Check response
6. Should return company with user_id
```

---

## Expected Behavior Summary

### ✅ Correct Behavior
- Each admin sees only their own data
- Dashboard metrics reflect only user's data
- Cannot create additional admin accounts
- All new records include user_id
- Session persists across page refreshes
- Logout clears session properly

### ❌ Incorrect Behavior (Should NOT Happen)
- Seeing other users' data
- Creating records without user_id
- Able to create multiple admin accounts
- Session lost on page refresh
- Accessing protected routes without login
- Editing/deleting other users' records

---

## Database Verification Queries

If you have direct database access, run these queries to verify:

### Check user_id columns exist:
```sql
SELECT 
  table_name,
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns
WHERE table_name IN ('companies', 'clients', 'todos', 'skills', 'passwords', 'transactions', 'files', 'reports')
  AND column_name = 'user_id'
ORDER BY table_name;
```

### Check RLS policies:
```sql
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename IN ('companies', 'clients', 'todos', 'skills', 'passwords', 'transactions', 'files', 'reports')
ORDER BY tablename;
```

### Check admin count:
```sql
SELECT COUNT(*) as admin_count
FROM profiles
WHERE role = 'admin';
```

### Check data distribution:
```sql
-- Companies per user
SELECT user_id, COUNT(*) as company_count
FROM companies
GROUP BY user_id;

-- Clients per user
SELECT user_id, COUNT(*) as client_count
FROM clients
GROUP BY user_id;

-- Skills per user
SELECT user_id, COUNT(*) as skill_count
FROM skills
GROUP BY user_id;
```

---

## Troubleshooting

### Issue: User sees no data after login
**Solution**: Check if user_id in data tables matches user's auth.uid()

### Issue: User sees other users' data
**Solution**: Verify RLS policies are enabled and filtering by user_id

### Issue: Cannot create new records
**Solution**: Check if getCurrentUserId() is working and user is authenticated

### Issue: Signup still works
**Solution**: Verify database trigger is in place and frontend check is working

### Issue: Session lost on refresh
**Solution**: Check Supabase session persistence and auth state listener

---

## Success Criteria

All tests pass when:
- ✅ Data isolation works (users only see their own data)
- ✅ Signup prevention works (cannot create additional admins)
- ✅ All create operations include user_id
- ✅ Dashboard shows user-specific metrics
- ✅ Session persists across page refreshes
- ✅ No console errors
- ✅ All modules work correctly
- ✅ Lint passes with no errors

---

## Test Results Template

Use this template to document your test results:

```
## Test Results - [Date]

### Data Isolation
- [ ] First admin sees own data only
- [ ] Second admin sees own data only
- [ ] No cross-user data visibility

### Signup Prevention
- [ ] Cannot create additional admin accounts
- [ ] Error message displayed correctly

### Module Testing
- [ ] Companies module works
- [ ] Clients module works
- [ ] Skills module works
- [ ] Todos module works
- [ ] Password vault works
- [ ] Finance module works
- [ ] Reports module works

### Dashboard Metrics
- [ ] Shows user-specific counts
- [ ] Updates correctly when data changes

### Session Management
- [ ] Login works correctly
- [ ] Logout works correctly
- [ ] Session persists on refresh
- [ ] Protected routes work

### Error Handling
- [ ] Invalid login shows error
- [ ] Unauthorized access redirects
- [ ] No console errors

### Notes
[Add any observations or issues found during testing]
```
