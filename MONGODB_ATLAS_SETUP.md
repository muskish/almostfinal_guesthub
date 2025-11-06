# MongoDB Atlas Setup Guide

Complete step-by-step guide to set up MongoDB Atlas and connect it to your GuestHub project.

## Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Click **"Try Free"** or **"Sign Up"**
3. Sign up with:
   - Google account (recommended), or
   - Email address
4. Verify your email if required

## Step 2: Create Your First Cluster

1. After logging in, you'll see **"Deploy a cloud database"**
2. Click **"Create"** or **"Build a Database"**
3. Choose **FREE tier (M0)**
   - **Provider**: AWS (recommended) or Google Cloud
   - **Region**: Choose closest to your location (e.g., `us-east-1` for US East)
   - **Cluster Name**: `guesthub-cluster` (or any name you prefer)
4. Click **"Create Cluster"**
5. Wait 2-3 minutes for cluster to be created

## Step 3: Create Database User

1. In the **Security** section, click **"Database Access"** (or **"Add New Database User"**)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter:
   - **Username**: `guesthub-admin` (or your preferred username)
   - **Password**: Generate a strong password (click "Autogenerate Secure Password" or create your own)
   - **⚠️ IMPORTANT**: **Copy and save the password** - you won't see it again!
5. Under **"Database User Privileges"**: Select **"Atlas admin"** (or "Read and write to any database")
6. Click **"Add User"**

## Step 4: Configure Network Access

1. In the **Security** section, click **"Network Access"**
2. Click **"Add IP Address"** or **"Add Entry"**
3. For development, you have two options:

   **Option A: Allow All IPs (Easier for Development)**
   - Click **"Allow Access from Anywhere"**
   - This adds `0.0.0.0/0` (allows all IPs)
   - ⚠️ **Warning**: Only use this for development/testing!

   **Option B: Add Your Current IP (More Secure)**
   - Click **"Add Current IP Address"** (your IP will be auto-detected)
   - Or manually enter your IP address
   - Click **"Confirm"**

4. Click **"Finish"** or **"Add Entry"**

## Step 5: Get Your Connection String

1. Go back to **"Database"** → **"Deployments"** → Click on your cluster
2. Click **"Connect"** button
3. Select **"Drivers"** (or "Connect your application")
4. Choose:
   - **Driver**: Java
   - **Version**: Latest (Java 17+)
5. Copy the connection string - it looks like:
   ```
   mongodb+srv://<username>:<password>@guesthub-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 6: Update Your Connection String

Replace `<username>` and `<password>` in the connection string:
- `<username>` → Your database username (e.g., `guesthub-admin`)
- `<password>` → Your database password (URL-encode special characters)

**Example:**
```
Before: mongodb+srv://<username>:<password>@guesthub-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
After:  mongodb+srv://guesthub-admin:MyP@ssw0rd123@guesthub-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**⚠️ Password Special Characters:**
If your password contains special characters, URL-encode them:
- `@` → `%40`
- `#` → `%23`
- `$` → `%24`
- `%` → `%25`
- `&` → `%26`
- `+` → `%2B`
- `=` → `%3D`
- `?` → `%3F`

**Example:**
- Password: `MyP@ss#123`
- Encoded: `MyP%40ss%23123`

## Step 7: Connect to Your Spring Boot Project

### Method 1: Environment Variables (Recommended)

**PowerShell (Windows):**
```powershell
cd backend

# Set MongoDB Atlas connection string (replace with your actual values)
$env:MONGO_URL="mongodb+srv://guesthub-admin:YourPasswordHere@guesthub-cluster.xxxxx.mongodb.net"

# Set database name
$env:DB_NAME="guesthub_db"

# Set JWT secret (must be at least 32 characters/256 bits)
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$bytes = New-Object byte[] 64
$rng.GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)

# Run the application
mvn spring-boot:run
```

**Command Prompt (Windows):**
```cmd
cd backend

set MONGO_URL=mongodb+srv://guesthub-admin:YourPasswordHere@guesthub-cluster.xxxxx.mongodb.net
set DB_NAME=guesthub_db
set JWT_SECRET=your-very-long-secret-key-at-least-32-characters-long-for-security

mvn spring-boot:run
```

**macOS/Linux:**
```bash
cd backend

export MONGO_URL="mongodb+srv://guesthub-admin:YourPasswordHere@guesthub-cluster.xxxxx.mongodb.net"
export DB_NAME="guesthub_db"
export JWT_SECRET="your-very-long-secret-key-at-least-32-characters-long"

mvn spring-boot:run
```

### Method 2: Update application.yml (Less Secure - Not Recommended for Production)

Edit `backend/src/main/resources/application.yml`:
```yaml
spring:
  data:
    mongodb:
      uri: mongodb+srv://guesthub-admin:YourPasswordHere@guesthub-cluster.xxxxx.mongodb.net
      database: guesthub_db
```

⚠️ **Warning**: Don't commit passwords to git! Use environment variables instead.

## Step 8: Test the Connection

1. Start your backend:
   ```powershell
   mvn spring-boot:run
   ```

2. Look for these log messages:
   ```
   Started GuestHubApplication in X.XXX seconds
   ```
   (No MongoDB connection errors)

3. Check Swagger UI:
   - Open: http://localhost:8001/api/swagger-ui.html
   - Should load without errors

4. Test API:
   - Try registering a user via Swagger or frontend
   - Check MongoDB Atlas → **"Database"** → **"Browse Collections"**
   - You should see your `guesthub_db` database with collections

## Step 9: Verify Data in Atlas

1. In MongoDB Atlas, go to **"Database"** → **"Browse Collections"**
2. Click on your cluster
3. Select database: `guesthub_db`
4. You should see collections:
   - `users` - User accounts
   - `rooms` - Room information
   - `bookings` - Booking records

## Troubleshooting

### Error: "Authentication failed"
- **Cause**: Wrong username/password
- **Fix**: Double-check credentials in connection string

### Error: "IP not whitelisted"
- **Cause**: Your IP address not in Network Access list
- **Fix**: Add your IP to Network Access (Step 4)

### Error: "Connection timeout"
- **Cause**: Firewall blocking connection
- **Fix**: 
  - Check firewall settings
  - Try allowing MongoDB port (27017) or HTTPS (443)
  - Verify Network Access includes your IP or `0.0.0.0/0`

### Error: "DNS resolution failed"
- **Cause**: Network/DNS issues
- **Fix**: 
  - Try different network
  - Check internet connection
  - Verify cluster name in connection string

### Error: "WeakKeyException" (JWT)
- **Cause**: JWT_SECRET too short
- **Fix**: Use at least 32 characters (256 bits)

## Quick Reference

### Connection String Format:
```
mongodb+srv://<username>:<password>@<cluster-name>.<cluster-id>.mongodb.net/<database-name>?retryWrites=true&w=majority
```

### Required Environment Variables:
- `MONGO_URL` - Your Atlas connection string
- `DB_NAME` - Database name (default: `guesthub_db`)
- `JWT_SECRET` - At least 32 characters for JWT signing

### Atlas Dashboard Links:
- **Clusters**: https://cloud.mongodb.com/v2#/clusters
- **Database Access**: https://cloud.mongodb.com/v2#/security/database/users
- **Network Access**: https://cloud.mongodb.com/v2#/security/network/whitelist

## Security Best Practices

1. ✅ Use environment variables for sensitive data
2. ✅ Use strong passwords for database users
3. ✅ Restrict IP access in production (don't use `0.0.0.0/0`)
4. ✅ Rotate passwords regularly
5. ✅ Use different users for different environments
6. ✅ Enable MongoDB Atlas monitoring and alerts
7. ❌ Never commit passwords to git
8. ❌ Never share connection strings publicly

## Next Steps

Once connected:
1. Register your first admin user via `/api/auth/register`
2. Create rooms via `/api/rooms` (requires admin/management role)
3. Test bookings via `/api/bookings`
4. Start your frontend and test the full flow!

---

**Need Help?**
- MongoDB Atlas Documentation: https://docs.atlas.mongodb.com/
- Connection String Guide: https://docs.atlas.mongodb.com/troubleshoot-connection/

