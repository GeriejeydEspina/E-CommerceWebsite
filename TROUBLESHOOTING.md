# 🔧 Troubleshooting Guide - Blank Page Issue

## If you see a blank white page at `localhost:5173`:

### Step 1: Check Browser Console
1. **Open Developer Tools**: Press `F12` or `Ctrl+Shift+I`
2. **Go to Console tab**
3. **Look for red error messages**
4. **Copy any errors** you see

Common errors:
- `Failed to fetch` - WAMP is not running or API URL is wrong
- `Cannot read property of undefined` - Missing component or data
- `Module not found` - Missing dependency

### Step 2: Check Terminal Output
1. **Look at the terminal** where you ran `npm run dev`
2. **Check for error messages** (usually in red)
3. **Look for the Vite server URL** - should show `http://localhost:5173`

### Step 3: Verify WAMP is Running
1. **Check WAMP icon** in system tray (should be green)
2. **Test API directly**: Open `http://localhost/ecommerce-api/api/products.php` in browser
3. **Should see JSON** (even if empty `[]`)

### Step 4: Clear Cache and Restart
1. **Stop the dev server**: Press `Ctrl+C` in terminal
2. **Clear browser cache**: `Ctrl+Shift+Delete` → Clear cached images and files
3. **Restart dev server**: `npm run dev`
4. **Hard refresh browser**: `Ctrl+F5` or `Ctrl+Shift+R`

### Step 5: Check Network Tab
1. **Open Developer Tools** (`F12`)
2. **Go to Network tab**
3. **Refresh the page** (`F5`)
4. **Look for failed requests** (red entries)
5. **Check if `main.tsx` is loading** (should be 200 status)

### Step 6: Verify Files Exist
Make sure these files exist:
- ✅ `src/main.tsx`
- ✅ `src/app/App.tsx`
- ✅ `src/styles/index.css`
- ✅ `index.html`

### Step 7: Reinstall Dependencies
If nothing works:
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Start dev server
npm run dev
```

### Step 8: Check Port 5173
If port 5173 is already in use:
1. **Kill the process** using port 5173
2. **Or change Vite port** in `vite.config.ts`:
   ```ts
   export default defineConfig({
     server: {
       port: 3000  // Use different port
     },
     // ... rest of config
   })
   ```

---

## Common Issues & Solutions

### Issue: "Failed to fetch" error
**Solution**: 
- Make sure WAMP is running (Apache + MySQL both green)
- Test API: `http://localhost/ecommerce-api/api/products.php`
- Check CORS headers in `config.php`

### Issue: "Module not found" error
**Solution**:
```bash
npm install
```

### Issue: Blank page but no errors
**Solution**:
- Check if `index.html` has `<div id="root"></div>`
- Check if `src/main.tsx` is importing `App` correctly
- Check browser console for silent errors

### Issue: CSS not loading
**Solution**:
- Check if `src/styles/index.css` exists
- Check if it's imported in `src/main.tsx`
- Check browser Network tab for CSS file requests

---

## Quick Diagnostic Commands

```bash
# Check if React is installed
npm list react react-dom

# Check for TypeScript errors
npm run typecheck

# Build the project (to see build errors)
npm run build
```

---

## Still Not Working?

1. **Check the exact error message** in browser console
2. **Check terminal output** for Vite errors
3. **Verify WAMP is running** and API is accessible
4. **Try a different browser** (Chrome, Firefox, Edge)
5. **Check Windows Firewall** isn't blocking port 5173

---

## Expected Behavior

When everything works:
- ✅ Terminal shows: `VITE v6.x.x  ready in xxx ms`
- ✅ Terminal shows: `➜  Local:   http://localhost:5173/`
- ✅ Browser shows the ShopHub website with header, hero section, etc.
- ✅ Browser console shows no red errors
- ✅ Network tab shows successful requests (200 status)

---

**Need more help?** Share the exact error message from browser console or terminal!
