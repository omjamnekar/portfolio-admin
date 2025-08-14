# Portfolio Admin Panel

A modern, dark-themed admin panel built with Next.js for managing portfolio data. This application provides a comprehensive interface to manage certifications, skills, projects, work experience, and more through your Portfolio Backend API.

## Features

- 🌙 **Dark Theme**: Beautiful dark UI optimized for long working sessions
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🔐 **Authentication**: Secure admin authentication with JWT tokens
- 📊 **Dashboard**: Overview of all portfolio data with statistics
- 🎯 **CRUD Operations**: Full Create, Read, Update, Delete functionality for all data types
- 🔄 **Real-time Updates**: Live data synchronization with the backend API
- 📋 **Data Management**: Manage certifications, skills, projects, work experience, and more
- 🐙 **GitHub Integration**: Sync and manage GitHub repositories
- 📝 **Blog Management**: Create and manage blog posts
- 🎨 **Modern UI**: Built with Tailwind CSS and React Icons

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons (Feather Icons)
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Portfolio Backend API running (see OVERVIEW.md)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3001](http://localhost:3001)

## Project Structure

```
portfolio-admin/
├── app/                    # Next.js App Router pages
│   ├── certifications/     # Certifications management
│   ├── skills/            # Skills management
│   ├── projects/          # Projects management
│   ├── work-experience/   # Work experience management
│   ├── mywork/           # MyWork case studies management
│   ├── github/           # GitHub integration
│   ├── blog/             # Blog management
│   ├── settings/         # Settings and configuration
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Dashboard page
├── components/            # Reusable React components
│   ├── Sidebar.tsx       # Navigation sidebar
│   ├── DashboardLayout.tsx # Main layout wrapper
│   └── ui/               # UI components
├── lib/                  # Utility functions and configurations
│   ├── api.ts           # API client and endpoints
│   ├── types.ts         # TypeScript type definitions
│   └── utils.ts         # Utility functions
├── public/              # Static assets
└── README.md           # This file
```

## API Integration

This admin panel integrates with the Portfolio Backend API documented in `OVERVIEW.md`. Key endpoints include:

### Authentication
- `POST /admin/login` - Admin login
- `GET /admin/profile` - Get admin profile
- `PATCH /admin/profile` - Update admin profile

### Portfolio Management
- `GET /api/portfolio/admin/certifications` - Get certifications
- `POST /api/portfolio/admin/certifications` - Create certification
- `PATCH /api/portfolio/admin/certifications/:id` - Update certification
- `DELETE /api/portfolio/admin/certifications/:id` - Delete certification

Similar endpoints exist for skills, projects, work experience, and other data types.

## Features Overview

### Dashboard
- Portfolio data statistics
- Recent activity feed
- Quick action buttons
- API status monitoring

### Data Management
- **Certifications**: Professional certifications and credentials
- **Skills**: Technical skills organized by categories
- **Projects**: Development projects with technologies and links
- **Work Experience**: Professional work history
- **MyWork**: Detailed case studies with screenshots and metrics
- **Additional Sections**: Interests, languages, achievements

### GitHub Integration
- Sync repositories from GitHub
- Manage which repos to display publicly
- Featured repository selection
- GitHub statistics

### Blog Management
- Create and edit blog posts
- Draft and publish workflow
- Tag management
- SEO optimization

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

This project uses:
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting (recommended)
- Tailwind CSS for styling

### Adding New Features

1. Create new pages in the `app/` directory
2. Add API endpoints to `lib/api.ts`
3. Define types in `lib/types.ts`
4. Create reusable components in `components/`
5. Update the sidebar navigation in `components/Sidebar.tsx`

## Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Environment Variables

Make sure to set the following environment variables in production:

```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Check the API documentation in `OVERVIEW.md`
- Review the Portfolio Backend API endpoints
- Ensure your backend API is running and accessible

---

Built with ❤️ using Next.js and TypeScript