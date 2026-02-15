# 🚨 Quick Fix for Blank Page

If the app crashes, you may now see **"Something went wrong"** with an error message instead of a totally blank screen. Use that text or the browser console to fix the issue.

## Immediate Steps to Fix Blank Page

### 1. Stop Current Dev Server
Press `Ctrl+C` in the terminal where `npm run dev` is running.

### 2. Clear Browser Cache
- Press `Ctrl+Shift+Delete`
- Select "Cached images and files"
- Click "Clear data"

### 3. Check Browser Console
1. Open `http://localhost:5173` in browser
2. Press `F12` to open Developer Tools
3. Go to **Console** tab
4. **Look for red error messages**
5. **Copy the exact error** you see

### 4. Restart Dev Server
```bash
npm run dev
```

### 5. Hard Refresh Browser
- Press `Ctrl+F5` or `Ctrl+Shift+R`
- Or close and reopen the browser tab

---

## Most Common Causes

### Cause 1: API Connection Error
**Symptom**: Blank page, console shows "Failed to fetch"

**Fix**:
1. Make sure WAMP is running (green icon)
2. Test: `http://localhost/ecommerce-api/api/products.php`
3. Should return JSON (even if `[]`)

### Cause 2: JavaScript Error
**Symptom**: Blank page, console shows red error

**Fix**: Share the error message - it will tell us what's wrong

### Cause 3: Port Already in Use
**Symptom**: Terminal shows "port already in use"

**Fix**:
```bash
# Kill process on port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F

# Then restart
npm run dev
```

### Cause 4: Missing Dependencies
**Symptom**: "Module not found" errors

**Fix**:
```bash
npm install
npm run dev
```

---

## Diagnostic: Test if React is Working

1. Open browser console (`F12`)
2. Type this in console:
   ```javascript
   document.getElementById('root')
   ```
3. Should return: `<div id="root"></div>`
4. If it returns `null`, the HTML isn't loading

---

## Still Blank?

**Please share**:
1. ✅ Screenshot of browser console (F12 → Console tab)
2. ✅ Terminal output when running `npm run dev`
3. ✅ What you see when visiting `http://localhost/ecommerce-api/api/products.php`

This will help identify the exact issue!
