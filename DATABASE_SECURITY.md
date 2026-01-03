# 🔒 Database Security & Structure Documentation

## 📊 **Firestore Collections Structure**

### **1. `items` Collection**
**Purpose**: Main data store for lost and found items
**Security**: Public read, authenticated write, owner/admin modify

```javascript
{
  id: "auto-generated-doc-id",
  itemName: "iPhone 13 Pro",           // string, 1-100 chars
  category: "Electronics",             // enum: Electronics|Clothing|Books|Accessories|Documents|Other
  description: "Blue iPhone with...",  // string, 1-1000 chars
  location: "Library 2nd Floor",       // string, 1-200 chars
  status: "Lost",                      // enum: Lost|Found
  keywords: ["iphone", "blue", "13"],  // array of strings (auto-generated)
  imageUrl: "https://...",             // string, optional, max 2000 chars
  userId: "firebase-user-uid",         // string, owner's UID
  userEmail: "user@campus.edu",        // string, validated email format
  createdAt: Timestamp,                // server timestamp
  updatedAt: Timestamp,                // server timestamp
  metadata: {                          // object, system metadata
    source: "web_app",
    version: "1.0",
    userAgent: "Mozilla/5.0..."
  }
}
```

### **2. `users` Collection** (Optional - Future Use)
**Purpose**: User profiles and preferences
**Security**: User can only access their own profile

```javascript
{
  id: "firebase-user-uid",
  email: "user@campus.edu",
  displayName: "John Doe",
  createdAt: Timestamp,
  preferences: {
    notifications: true,
    darkMode: false
  },
  stats: {
    itemsPosted: 5,
    itemsFound: 2
  }
}
```

### **3. `adminLogs` Collection**
**Purpose**: Audit trail for admin actions
**Security**: Only admins can read/write

```javascript
{
  id: "auto-generated-doc-id",
  action: "delete_item",               // string, action type
  itemId: "deleted-item-id",           // string, reference to affected item
  adminEmail: "admin@campus.edu",      // string, admin who performed action
  adminId: "admin-firebase-uid",       // string, admin's UID
  timestamp: Timestamp,                // server timestamp
  metadata: {                          // object, additional context
    userAgent: "Mozilla/5.0...",
    ip: "client_side"
  }
}
```

## 🛡️ **Security Rules Breakdown**

### **Items Collection Security**
- ✅ **Public Read**: Anyone can browse items (no auth required)
- ✅ **Authenticated Create**: Only logged-in users can post items
- ✅ **Owner Modify**: Users can only edit/delete their own items
- ✅ **Admin Override**: Admins can modify/delete any item
- ✅ **Data Validation**: Strict validation on all fields
- ✅ **Email Verification**: User email must match auth token

### **Storage Security**
- ✅ **Organized Structure**: `items/{userId}/{timestamp}_{filename}`
- ✅ **File Type Validation**: Only image files allowed
- ✅ **Size Limits**: Maximum 5MB per image
- ✅ **User Isolation**: Users can only upload to their folder
- ✅ **Admin Access**: Admins can manage all files

### **Admin Security**
- ✅ **Email Whitelist**: Only specific emails have admin access
- ✅ **Action Logging**: All admin actions are logged
- ✅ **Audit Trail**: Complete history of admin operations

## 🔐 **Data Classification**

### **Public Data** (No Authentication Required)
- Item names, descriptions, categories
- Item status (Lost/Found)
- Item locations
- Item images
- Creation dates

### **Protected Data** (Authentication Required)
- User email addresses
- User IDs
- Item ownership information

### **Restricted Data** (Admin Only)
- Admin action logs
- User management operations
- System metadata

### **Sensitive Data** (Encrypted/Hashed)
- User passwords (handled by Firebase Auth)
- Admin credentials (handled by Firebase Auth)

## 📋 **Data Validation Rules**

### **Field Validations**
- **itemName**: 1-100 characters, required
- **category**: Must be from predefined list
- **description**: 1-1000 characters, required
- **location**: 1-200 characters, required
- **status**: Must be "Lost" or "Found"
- **userEmail**: Valid email format
- **imageUrl**: Valid URL format, max 2000 chars
- **keywords**: Auto-generated array
- **timestamps**: Server-generated only

### **Security Validations**
- User can only create items with their own UID
- User email must match authenticated email
- Creation timestamp must match server time
- Admin emails verified against whitelist

## 🚀 **Performance Optimizations**

### **Indexing Strategy**
- **Composite Index**: status + createdAt (for filtering)
- **Single Indexes**: category, userId, userEmail
- **Search Optimization**: keywords array for text search

### **Query Optimization**
- **Pagination**: Limit queries to 50 items per page
- **Real-time Updates**: Only for active collections
- **Caching**: Client-side caching for static data

## 🔄 **Backup & Recovery**

### **Automated Backups**
- Daily Firestore exports
- Storage file backups
- Admin log preservation

### **Data Retention**
- Items: Indefinite (until manually deleted)
- Admin logs: 1 year retention
- User data: Until account deletion

This structure ensures maximum security, proper data classification, and optimal performance for the Campus Lost & Found system.