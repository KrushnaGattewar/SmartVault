# 🎯 Campus Lost & Found Portal

**Smart Item Matching + Auto Email Notifications**

A modern web application that helps students find their lost items using intelligent matching algorithms and instant email notifications.

## 🚀 Live Demo

- **Frontend**: [Deploy on Netlify](https://netlify.com)
- **Backend**: Firebase (Firestore + Cloud Functions)

## ✨ Key Features

### 🧠 Smart Matching Algorithm
- **Category Matching**: +50 points for same category
- **Location Matching**: +30 points for same location  
- **Keyword Matching**: +10 points per matching keyword
- **Auto-trigger**: Matches found items with lost items (score ≥ 60)

### 📧 Instant Email Notifications
- Beautiful HTML email templates
- Automatic notifications when matches are found
- Contact information for item coordination

### 🔐 Secure Authentication
- Email/Password login
- Google Sign-In integration
- Protected routes and data access

### 📱 Modern UI/UX
- Responsive design with Tailwind CSS
- Real-time updates with Firestore
- Image upload with Firebase Storage
- Clean, intuitive interface

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Firebase (Auth, Firestore, Storage, Functions)
- **Styling**: Tailwind CSS
- **Email**: Nodemailer
- **Deployment**: Netlify + Firebase

## 📋 Prerequisites

- Node.js 18+
- Firebase CLI
- Gmail account (for email notifications)

## 🚀 Quick Setup

### 1. Clone & Install
```bash
git clone <repository-url>
cd campus-lost-found
npm install
cd functions && npm install && cd ..
```

### 2. Firebase Setup
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Create new Firebase project
firebase projects:create your-project-id

# Initialize Firebase in project
firebase init
```

### 3. Configure Firebase

**Update `src/firebase/config.js`** with your Firebase config:
```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 4. Email Configuration

**Update `functions/index.js`** with your email credentials:
```javascript
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password' // Generate app password in Gmail
  }
});
```

### 5. Deploy

```bash
# Deploy Firestore rules and Cloud Functions
firebase deploy

# Build and deploy frontend
npm run build
# Deploy to Netlify or Firebase Hosting
```

## 📊 Firestore Data Structure

### Items Collection
```javascript
{
  itemName: "iPhone 13",
  category: "Electronics", 
  description: "Black iPhone with cracked screen",
  location: "Library 2nd Floor",
  status: "Lost", // "Lost" | "Found"
  keywords: ["iphone", "black", "cracked", "library"],
  userEmail: "student@college.edu",
  userId: "firebase-user-id",
  imageUrl: "https://storage.googleapis.com/...",
  createdAt: timestamp
}
```

## 🔒 Security Rules

### Firestore Rules
- ✅ Public read access for all items
- ✅ Only authenticated users can create items
- ✅ Users can only edit/delete their own items
- ✅ Data validation for required fields

### Storage Rules  
- ✅ Public read access for item images
- ✅ Only authenticated users can upload
- ✅ 5MB file size limit
- ✅ Images only (content type validation)

## 🎯 Smart Matching Logic

```javascript
// Matching Algorithm
function calculateMatchScore(foundItem, lostItem) {
  let score = 0;
  
  // Category match: +50 points
  if (foundItem.category === lostItem.category) score += 50;
  
  // Location match: +30 points  
  if (foundItem.location === lostItem.location) score += 30;
  
  // Keyword matches: +10 points each
  foundItem.keywords.forEach(keyword => {
    if (lostItem.keywords.includes(keyword)) score += 10;
  });
  
  return score; // Match if score >= 60
}
```

## 📧 Email Notification Flow

1. **User A** posts a **Lost** item
2. **User B** posts a **Found** item  
3. **Cloud Function** triggers automatically
4. **Smart algorithm** calculates match score
5. If **score ≥ 60**: **Email sent** to User A
6. **Beautiful HTML email** with match details

## 🎨 UI Components

- **Login/Register**: Email + Google authentication
- **Home Dashboard**: Statistics and quick actions
- **Add Item Form**: Multi-step form with image upload
- **Items List**: Filterable grid with search
- **Navigation**: Responsive header with user menu

## 🧪 Demo Flow

1. **Register** with email/password
2. **Post Lost Item**: "Black iPhone, Library"
3. **Switch accounts** (or use incognito)
4. **Post Found Item**: "iPhone, Library, Black color"
5. **Check email**: Instant match notification! 📧

## 🔧 Development

```bash
# Start development server
npm run dev

# Start Firebase emulators
firebase emulators:start

# Deploy functions only
firebase deploy --only functions

# Deploy Firestore rules only  
firebase deploy --only firestore:rules
```

## 📱 Mobile Responsive

- ✅ Mobile-first design
- ✅ Touch-friendly interface
- ✅ Optimized images
- ✅ Fast loading

## 🏆 Hackathon Highlights

### Innovation
- **Smart matching algorithm** with scoring system
- **Real-time email notifications** 
- **Keyword extraction** from descriptions
- **Automated workflow** end-to-end

### Technical Excellence  
- **Scalable Firebase architecture**
- **Secure authentication & authorization**
- **Clean, maintainable code**
- **Production-ready deployment**

### User Experience
- **Intuitive interface** for all users
- **Instant feedback** and notifications  
- **Mobile-responsive** design
- **Accessibility** considerations

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

Built with ❤️ for the hackathon by [Your Team Name]

---

**🎯 Smart. Simple. Secure.**  
*Reuniting students with their belongings through technology.*