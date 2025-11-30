# Miracle Community Platform

A comprehensive community engagement platform built with Next.js, featuring 5 core services to connect and empower community members.

## Features

### 1. Information Hub Service
- Community announcements and news
- Category-based organization
- Priority levels and pinned posts
- Comments and likes
- Search and filtering

### 2. Communication Service
- Direct messaging between members
- Group conversations
- Real-time updates
- Message search and filtering

### 3. Marketplace Service
- Buy and sell goods locally
- Product listings with images
- Category organization
- Price negotiation
- Favorites and saved items

### 4. Services Directory
- Find local service providers
- Verified professionals
- Ratings and reviews
- Appointment booking
- Category-based search

### 5. Emergency Service
- One-touch emergency alerts
- Emergency contacts directory
- Real-time response coordination
- First aid guides
- Location sharing

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** SQLite with Prisma ORM
- **Authentication:** NextAuth.js
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or compatible package manager (npm, pnpm, yarn)
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd miracle-community
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and update the values (especially `NEXTAUTH_SECRET`):
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-a-secure-random-string"
```

4. Set up the database:
```bash
pnpm prisma generate
pnpm prisma db push
```

5. Seed the database with initial data:
```bash
pnpm seed
```

6. Start the development server:
```bash
pnpm dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Test Accounts

After seeding, you can log in with these test accounts:

- **Admin Account:**
  - Email: admin@miracle.com
  - Password: password123

- **User Account 1:**
  - Email: john@miracle.com
  - Password: password123

- **User Account 2:**
  - Email: jane@miracle.com
  - Password: password123

## Project Structure

```
miracle-community/
├── app/                      # Next.js app directory
│   ├── announcements/       # Information Hub pages
│   ├── api/                 # API routes
│   ├── auth/                # Authentication pages
│   ├── emergency/           # Emergency service pages
│   ├── marketplace/         # Marketplace pages
│   ├── messages/            # Communication pages
│   └── services/            # Services directory pages
├── components/              # Reusable React components
├── lib/                     # Utility functions and configurations
│   ├── auth.ts             # NextAuth configuration
│   └── prisma.ts           # Prisma client instance
├── prisma/                  # Database schema and migrations
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeding script
└── public/                  # Static assets
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm seed` - Seed database with initial data

## Database Schema

The application uses Prisma ORM with SQLite. The schema includes:

- Users and authentication
- Announcements and categories
- Conversations and messages
- Marketplace listings
- Service providers
- Emergency alerts and contacts

To view the database schema, see `prisma/schema.prisma`.

## Features by Service

### Information Hub
- ✅ Create and publish announcements
- ✅ Category organization
- ✅ Priority levels (High, Medium, Low)
- ✅ Pin important announcements
- ✅ Comments and likes
- ✅ Search and filter
- ✅ View tracking

### Communication
- ✅ Direct messaging
- ✅ Conversation list
- ✅ Real-time updates
- ✅ Message search
- ✅ Unread count tracking

### Marketplace
- ✅ Product listings
- ✅ Category filtering
- ✅ Price negotiation
- ✅ Item conditions
- ✅ Seller information
- ✅ Featured listings

### Services Directory
- ✅ Service provider listings
- ✅ Category organization
- ✅ Verified badges
- ✅ Ratings and reviews
- ✅ Contact information
- ✅ Featured services

### Emergency Service
- ✅ Emergency alert system
- ✅ Quick access button
- ✅ Emergency types selection
- ✅ Location sharing
- ✅ Emergency contacts directory
- ✅ First aid guides

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Session management
- Protected API routes
- Role-based access control (Admin, Moderator, User)

## Customization

### Adding New Categories

1. Navigate to the appropriate model in `prisma/schema.prisma`
2. Use Prisma Studio or create via API
3. Categories can be managed by admins

### Styling

The application uses Tailwind CSS. To customize:

1. Edit `tailwind.config.js` for theme changes
2. Modify `app/globals.css` for global styles
3. Component styles use Tailwind utility classes

## Deployment

### Recommended Platforms

- **Vercel** (Recommended for Next.js)
- **Netlify**
- **Railway**
- **Render**

### Deployment Steps

1. Set up a production database (PostgreSQL recommended)
2. Update `DATABASE_URL` in environment variables
3. Generate a secure `NEXTAUTH_SECRET`
4. Run migrations: `pnpm prisma migrate deploy`
5. Build the application: `pnpm build`
6. Deploy to your chosen platform

### Environment Variables for Production

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-production-secret"
NODE_ENV="production"
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on GitHub.

## Acknowledgments

Built with modern web technologies to serve community needs.
