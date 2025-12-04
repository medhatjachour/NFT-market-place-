# Full-Stack NFT Developer Assessment

## 📋 Overview

**Delivery Time**: 2-3 days  
**Difficulty**: Intermediate to Advanced  
**Submission**: Complete the assessment and share your Git repository link containing the completed assessment

This assessment evaluates your full-stack development skills with NFT/Web3 experience. You'll implement features for an NFT E-Commerce Platform.

## 🚀 Quick Setup

### Prerequisites
- Node.js 18+, MongoDB, MetaMask, Git

### Setup Steps
1. Backend: `cd backend && npm install`
   - Create `.env` (see `backend/ENV_SETUP.md`)
2. Frontend: `cd frontend && npm install`
3. Database: `cd backend && npm run migrate`
4. Run: `npm run dev` in both `backend/` and `frontend/`

## 📝 Assessment Tasks

### Task 1: NFT Ownership Verification (Required)

**Objective**: Implement on-chain ownership verification backend API.

**Backend**:
- Create `POST /api/nfts/:id/verify-ownership` endpoint
- Verify signature with ethers.js
- Check on-chain ownership via contract `ownerOf(tokenId)`
- Update NFT model: add `verified_owners[]` array and `verification_timestamp` field
- Handle errors gracefully (invalid contract, network issues, invalid signatures)
- Return verification status and on-chain owner address

**Requirements**:
- Accept wallet address and signature in request body
- Verify the signature matches the wallet address
- Query the NFT contract to check actual on-chain ownership
- Store verification results in the database
- Return appropriate error messages for different failure scenarios

**Evaluation**: ✅ Signature verification works | ✅ On-chain check accurate | ✅ Error handling comprehensive | ✅ Database updates correct

---

### Task 2: NFT Detail Page (Required)

**Objective**: Build a comprehensive NFT detail page with verification UI and purchase flow.

**Frontend**:
- Display NFT details: high-res image, metadata, owner/contract addresses (with copy button), token ID
- Verification UI: "Verify Ownership" button, status indicators, show on-chain vs listed owner
- Purchase flow: "Add to Cart", "Buy Now" buttons, transaction status display
- Related NFTs section: display NFTs from same contract or similar price range
- Responsive design: mobile-optimized layout
- Loading states: skeleton loaders during data fetch
- Error handling: user-friendly error messages

**Requirements**:
- Integrate with Task 1's verification endpoint
- Show verification status (verified/not verified/pending)
- Display both on-chain owner and listed owner (if different)
- Implement copy-to-clipboard for addresses
- Handle wallet connection for verification
- Show related NFTs with navigation

**Evaluation**: ✅ Detail page complete | ✅ Verification UI functional | ✅ Purchase flow works | ✅ Responsive design | ✅ Error states handled

---

## 📊 Evaluation Criteria

| Category | Weight | Focus Areas |
|----------|--------|-------------|
| **Functionality** | 40% | Requirements met, features work, edge cases handled |
| **Code Quality** | 30% | Clean code, good structure, documentation |
| **Web3 Knowledge** | 20% | Proper ethers.js usage, security practices |
| **UI/UX** | 10% | Intuitive interface, responsive, error states |

## 📤 Submission

1. **Complete Tasks 1-2** (both required)
2. **Push all completed assessment code to Git repository**:
   - All source code with implemented features
   - Updated README (if needed)
   - `.env.example` files (without sensitive data)
3. **Share your Git repository link** with the assessment coordinator
   - Ensure the repository contains the completed assessment
   - Make sure the repository is accessible (public or shared access)
   - Code should be well-organized and documented

## 🎓 Tips

- Complete both tasks (Task 1 and Task 2)
- Test each feature as you build
- Understand existing codebase first
- Focus on quality over quantity
- Handle errors gracefully
- Add comments to explain complex logic

## 📚 Resources

- [Ethers.js](https://docs.ethers.org/) | [React](https://react.dev/) | [Express](https://expressjs.com/)
- [MongoDB Mongoose](https://mongoosejs.com/docs/guide.html) | [MetaMask](https://docs.metamask.io/guide/)

---

**Good luck!** Focus on clean, maintainable code and demonstrating your full-stack & Web3 expertise.
