# Course Explorer

A modern, responsive React application for exploring courses, tracking progress, and managing users. Built with React, Vite, and Tailwind CSS.

## 🚀 Features

### 🎓 Course Explorer
- **Interactive Sidebar**: Browse courses, topics, and subtopics with a nested accordion interface.
- **Search & Filter**: Quickly find courses or topics using the real-time search bar.
- **Markdown Rendering**: Rich content display with support for code blocks, syntax highlighting, and standard Markdown formatting.
- **Progress Tracking**: Mark subtopics as completed and track your progress at the course level.
- **Responsive Design**: Fully responsive layout optimized for desktop and mobile devices.

### 🛠 Admin Panel
- **User Management**: View a list of registered users (students and teachers).
- **System Stats**: Dashboard with key metrics like total users, students, and teachers.
- **Data Management**: Reset course data to defaults (Bonus feature).

### 🎨 UI/UX
- **Dark Mode**: Sleek, modern dark theme using Tailwind CSS.
- **Glassmorphism**: Stylish UI elements with backdrop blur effects.
- **Accessibility**: Keyboard navigation support and ARIA labels.

## ⚙️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v6
- **Markdown**: react-markdown, rehype-highlight, remark-gfm
- **State Management**: React Hooks + LocalStorage

## 📂 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── AppShell.tsx   # Main layout wrapper
│   ├── SidebarCourses.tsx # Navigation sidebar
│   ├── SubtopicView.tsx   # Content renderer
│   └── ...
├── pages/            # Page components
│   ├── Home.tsx      # Landing page
│   ├── CourseView.tsx # Main course interface
│   └── Admin.tsx     # Admin dashboard
├── hooks/            # Custom React hooks
│   ├── useCourses.ts # Course data logic
│   ├── useUsers.ts   # User data logic
│   └── useProgress.ts # Progress tracking logic
├── data/             # Static JSON data
│   ├── courses.json  # Course content
│   └── users.json    # User data
└── utils/            # Helper functions
```

## 🏃‍♂️ Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/himavarshini28/course.git
    cd course
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Build for production**
    ```bash
    npm run build
    ```

## 🌟 Key Design Choices

- **Client-Side Persistence**: `localStorage` is used to persist course data and user progress, allowing the app to function without a backend while retaining state across reloads.
- **Component Composition**: The UI is built with small, focused components (e.g., `TopicList`, `SubtopicView`) to ensure maintainability and reusability.
- **Tailwind v4**: Utilizes the latest Tailwind CSS features for performant and flexible styling.

## ✅ Implemented Features

- [x] Course Explorer & Renderer
- [x] Basic Admin Surface
- [x] UX & Accessibility
- [x] Project Hygiene
- [x] Progress Tracking (Nice-to-have)
- [x] Markdown Extras (Nice-to-have)
- [x] Reset Data (Bonus)
- [x] Route-based deep links (Bonus)

## 📝 Known Issues

- The "Create/Edit Course" form is currently a placeholder in the data logic but not fully exposed in the UI (Admin panel focuses on "Reset Data").
- Tailwind v4 linter may report warnings about gradient syntax (`bg-gradient-to-r` vs `bg-linear-to-r`), but styles render correctly.
