# Environment Variables Setup

Create a `.env` file in the `backend/` directory with the following content:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection (Local)
MONGODB_URI=mongodb://localhost:27017/dcuk-assessment

# Alternative: MongoDB Atlas (cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dcuk-assessment?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=7d

# CORS
FRONTEND_URL=http://localhost:3012

# Web3
RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
# Or use: https://rpc.sepolia.org (public, rate-limited)

# Web3Auth Configuration (for SSO authentication)
WEB3AUTH_CLIENT_ID=your_web3auth_client_id_here
```

## Instructions

1. Copy the content above
2. Create a new file named `.env` in the `backend/` directory
3. Paste the content
4. Replace the placeholder values:
   - `MONGODB_URI` - Your MongoDB connection string
     - Local: `mongodb://localhost:27017/dcuk-assessment`
     - Atlas: `mongodb+srv://username:password@cluster.mongodb.net/dcuk-assessment`
   - `your_super_secret_jwt_key_change_in_production` - A random secret string (use a strong random string)
   - `YOUR_INFURA_KEY` - Your Infura API key (optional, for Web3 RPC)
   - `WEB3AUTH_CLIENT_ID` - Get this from https://dashboard.web3auth.io after creating an account

## Quick Setup

For local development with MongoDB installed locally:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/dcuk-assessment
JWT_SECRET=dev_secret_key_12345
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3012
WEB3AUTH_CLIENT_ID=your_web3auth_client_id_here
```

## Web3Auth Setup

1. Create a free account at https://web3auth.io
2. Create a new project in the Web3Auth dashboard
3. Get your Client ID from the dashboard
4. Configure authentication methods:
   - Email (magic link)
   - Google OAuth
5. Configure network settings:
   - Chain: Ethereum Sepolia (for testing)
   - RPC URL: Use Infura or public RPC endpoint
6. Configure redirect URLs:
   - Development: `http://localhost:3012`
   - Add your production URL when deploying
7. Copy your Client ID to the `.env` file
