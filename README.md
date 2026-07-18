# SocialApp – Facebook-Inspired Social Media Platform

A frontend-only social media platform built with React and modern frontend technologies. Users can create accounts, log in, create and manage posts, interact with posts through likes and comments, and manage their profiles.

## 🚀 Live Demo

[Add your deployed project link here]

## 📸 Screenshots

### News Feed

![alt text](<news 1.PNG>)
![alt text](<feed 1.PNG>)

### Login Page

![alt text](<login button.PNG>)

### Signup Page

![alt text](signup.PNG)

### Post Detail Page

![alt text](new.PNG)
![alt text](feed.PNG)

### Dashboard

![alt text](dashboard.PNG)

### Profile Page

![alt text](<pro 1-1.PNG>)
![alt text](<pro 2.PNG>)


## ✨ Features

### Authentication

* User signup and login
* Logout functionality
* Protected routes
* Current user management
* Authentication using Context API
* User data stored in LocalStorage

### Posts

* Create new posts
* Add images to posts
* Publish posts
* Save posts as drafts
* Edit posts
* Delete posts with confirmation modal
* Make posts public or private
* View posts in the news feed

### Social Interaction

* Like and unlike posts
* Add comments
* Delete your own comments
* View post details
* View author profiles

### Profile

* View user profiles
* Edit profile information
* Update name, bio, and location
* View user's public posts

### Dashboard

* Manage personal posts
* View drafts
* Publish drafts
* Make posts public or private
* Edit and delete posts
* Profile settings

### Responsive Design

* Desktop responsive layout
* Tablet responsive layout
* Mobile bottom navigation
* Responsive dashboard sidebar
* Responsive forms and post cards

## 🛠️ Technologies Used

* React
* Vite
* React Router
* Tailwind CSS
* React Hook Form
* Context API
* LocalStorage
* JavaScript
* HTML
* CSS

## 📁 Project Structure

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   │
│   ├── post/
│   │   ├── PostCard.jsx
│   │   └── CommentSection.jsx
│   │
│   └── RequireAuth.jsx
│
├── context/
│   └── AuthContext.jsx
│
├── hooks/
│   ├── useAuth.js
│   ├── usePosts.js
│   └── useLocalStorage.js
│
├── pages/
│   ├── FeedPage.jsx
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── PostDetailPage.jsx
│   ├── ProfilePage.jsx
│   ├── NotFoundPage.jsx
│   │
│   └── dashboard/
│       ├── DashboardLayout.jsx
│       ├── CreatePost.jsx
│       ├── PostsDashboard.jsx
│       ├── EditPost.jsx
│       └── ProfileSettings.jsx
│
├── utils/
│   ├── storage.js
│   └── helpers.js
│
├── App.jsx
└── main.jsx
```

## 💾 LocalStorage Data

The application uses LocalStorage to persist application data.

### Users

```javascript
{
  id: "user_123",
  name: "User Name",
  email: "user@example.com",
  password: "password",
  bio: "",
  location: "",
  joinedAt: "2026-01-01T00:00:00.000Z"
}
```

### Posts

```javascript
{
  id: "post_123",
  authorId: "user_123",
  description: "This is a post",
  image: null,
  isPublic: true,
  isDraft: false,
  createdAt: "2026-01-01T00:00:00.000Z"
}
```

### Comments

```javascript
{
  id: "comment_123",
  postId: "post_123",
  userId: "user_123",
  text: "Great post!",
  createdAt: "2026-01-01T00:00:00.000Z"
}
```

### Likes

```javascript
{
  id: "like_123",
  postId: "post_123",
  userId: "user_123",
  createdAt: "2026-01-01T00:00:00.000Z"
}
```

## 🔐 Authentication Flow

1. User creates an account through the Signup page.
2. User information is saved in LocalStorage.
3. User logs in using email and password.
4. The current user is stored in LocalStorage.
5. Protected routes are accessible only to authenticated users.
6. User can log out at any time.

## 🧭 Application Routes

| Route                     | Description      |
| ------------------------- | ---------------- |
| `/`                       | News Feed        |
| `/login`                  | Login Page       |
| `/signup`                 | Signup Page      |
| `/posts/:postId`          | Post Details     |
| `/profile/:userId`        | User Profile     |
| `/dashboard`              | Dashboard        |
| `/dashboard/posts`        | Manage Posts     |
| `/dashboard/create`       | Create Post      |
| `/dashboard/edit/:postId` | Edit Post        |
| `/dashboard/settings`     | Profile Settings |

## 🧩 React Concepts Used

* Functional Components
* Props
* State Management with `useState`
* Side Effects with `useEffect`
* Custom Hooks
* Context API
* React Router
* Protected Routes
* Conditional Rendering
* Lists and `.map()`
* Form Handling
* LocalStorage
* Component Reusability

## 📦 Installation and Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Go to the project folder:

```bash
cd social-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal.

## 🎓 What I Learned

While building this project, I learned how to build a complete frontend application using React. I practiced creating reusable components, managing authentication using Context API, handling forms with React Hook Form, creating protected routes with React Router, and storing application data using LocalStorage.

I also learned how to manage posts, likes, comments, drafts, public and private content, and user profiles. This project improved my understanding of React state management, custom hooks, component-based architecture, responsive design, and frontend application structure.

## 🚀 Future Improvements

* Backend integration with Node.js and MongoDB
* Real-time notifications
* Image hosting using cloud storage
* Real-time chat
* Follow and unfollow functionality
* Search functionality
* Advanced post filtering

## 👩‍💻 Author

**Summiya Fatima**

Built as a React frontend project.
