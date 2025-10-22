# Art E-commerce Marketplace

This is a full-stack e-commerce web platform for selling art pieces, inspired by Amazon, but focused on art and artists.

## Tech Stack

- **Framework:** Next.js (React)
- **Database:** MongoDB (with Mongoose)
- **Styling:** Tailwind CSS
- **Authentication:** Next-Auth
- **Payments:** Paystack

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- MongoDB

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/art-ecommerce.git
   cd art-ecommerce
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env.local` file in the root of the project and add the following variables:

   ```env
   MONGODB_URI="your-mongodb-connection-string"
   AUTH_SECRET="your-super-secret-auth-secret"
   NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY="your-paystack-public-key"
   ```

### Running the Application

1. **Seed the database (optional):**

   To populate the database with some test data, run the seed script:

   ```bash
   npm run seed
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Lints the code using ESLint.
- `npm run seed`: Seeds the database with test data.

## Project Structure

```
art-ecommerce/
├── scripts/
│   └── seed.ts         # Database seed script
├── src/
│   ├── app/            # Next.js App Router pages and API routes
│   ├── components/     # Reusable React components
│   ├── context/        # React context providers
│   ├── lib/            # Utility functions (e.g., database connection)
│   └── models/         # Mongoose schemas
├── auth.ts             # Next-Auth configuration
├── middleware.ts       # Next.js middleware for route protection
└── ...
```
