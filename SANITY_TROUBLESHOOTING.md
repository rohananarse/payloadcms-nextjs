# Sanity Studio Fields Not Showing - Troubleshooting Guide

## Problem
Fields are not displayed when creating a new document at `localhost:3333/intent/create/template=stat;type=stat/`

## Solutions (try in order)

### 1. Clear Cache & Restart Dev Server
```bash
# Kill the running dev server (Ctrl+C in the terminal)

# Clean all Sanity caches
rm -rf .sanity
rm -rf node_modules/.cache

# Reinstall fresh
npm install

# Restart the dev server
npm run sanity:dev
```

### 2. Hard Refresh Browser
- Go to `http://localhost:3333`
- Press **Cmd+Shift+R** (Mac) or **Ctrl+Shift+F5** (Windows/Linux) to hard refresh
- Try creating a document again

### 3. Verify Environment Variables
Check `.env.local` has these fields:
```env
SANITY_STUDIO_PROJECT_ID=06sl6cnc
SANITY_STUDIO_DATASET=production
```

### 4. Verify Project Access
1. Go to https://sanity.io/manage
2. Sign in with the account that created project **06sl6cnc**
3. Verify you have **Editor** (or higher) permissions
4. Check the dataset **production** exists

### 5. Check Schema Compilation
```bash
# Build the project to find TypeScript errors
npm run build 2>&1 | grep -i "error\|sanity"
```

### 6. Verify Sanity Dev Server Starts Without Errors
```bash
npm run sanity:dev 2>&1
# Look for any errors mentioning:
# - "Cannot find schema"
# - "Missing field"
# - "Type error"
# - "Module not found"
```

## If Still Not Working

### Check Browser Console
1. Open **Developer Tools** (F12 or Cmd+Option+I)
2. Go to **Console** tab
3. Look for red error messages - screenshot them
4. Common errors:
   - `Unexpected token` - schema syntax error
   - `Cannot read property` - missing schema definition
   - `fetch failed` - API connectivity issue

### Verify Schema is Recognized
Run this in terminal:
```bash
grep -r "name: 'stat'" sanity/schemas/
# Should output: sanity/schemas/stat.ts:    name: 'stat',
```

### Reset Complete Project
**⚠️ Warning: This removes all local files and starts fresh**
```bash
rm -rf node_modules .next .sanity
npm install
npm run sanity:dev
```

## Common Causes

| Issue | Solution |
|-------|----------|
| Project ID not set | Update `.env.local` with correct ID |
| Dataset doesn't exist | Create dataset in sanity.io/manage |
| Schema syntax error | Check `npm run build` output |
| Browser cache | Hard refresh (Cmd+Shift+R) |
| Node version | May need v18+, current: `node --version` |
| Permission denied | Check user role at sanity.io/manage |

## Next Steps After Fields Show

1. Create a test document in the CMS
2. Add content to the fields
3. Verify it appears in Sanity dashboard
4. Update `.env.local` in Next.js root if needed for frontend access

## Get Help

If still stuck:
1. Check browser console for error messages
2. Run: `npm run build 2>&1 | head -50`
3. Verify all `sanity/schemas/*.ts` files are syntactically correct
4. Try in an incognito browser tab (bypasses cache)
