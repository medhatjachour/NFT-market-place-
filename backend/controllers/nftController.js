/**
 * NFT Controller
 * Handles NFT CRUD operations
 */

const NFT = require('../models/NFT');
const { ethers } = require('ethers');

// ERC721 minimal ABI - only the function we need
const ERC721_ABI = [
  "function ownerOf(uint256 tokenId) view returns (address)"
];
// Verify NFT ownership on-chain
exports.verifyOwnership = async (req, res) => {
  try {
    const { id } = req.params; // NFT ID from URL
    const { walletAddress, signature, message } = req.body;

    // Validation
    if (!walletAddress || !signature || !message) {
      return res.status(400).json({ 
        error: 'Missing required fields: walletAddress, signature, message' 
      });
    }

    // Find the NFT
    const nft = await NFT.findById(id);
    if (!nft) {
      return res.status(404).json({ error: 'NFT not found' });
    }

    if (!nft.contract_address || !nft.token_id) {
      return res.status(400).json({ 
        error: 'NFT missing contract address or token ID' 
      });
    }

    // STEP 1: Verify signature (proves user controls the wallet)
    let recoveredAddress;
    try {
      recoveredAddress = ethers.verifyMessage(message, signature);
    } catch (error) {
      return res.status(400).json({ 
        error: 'Invalid signature',
        details: error.message 
      });
    }

    // Check if recovered address matches claimed wallet
    if (recoveredAddress.toLowerCase() !== walletAddress.toLowerCase()) {
      return res.status(400).json({ 
        error: 'Signature does not match wallet address' 
      });
    }

    // STEP 2: Query blockchain for actual owner
    let onChainOwner;
    try {
      // Connect to Ethereum network
      const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
      
      // Create contract interface
      const contract = new ethers.Contract(
        nft.contract_address,
        ERC721_ABI,
        provider
      );

      // Query the blockchain: who owns this token?
      onChainOwner = await contract.ownerOf(nft.token_id);
      
    } catch (error) {
      // Handle blockchain errors
      if (error.code === 'CALL_EXCEPTION') {
        return res.status(400).json({ 
          error: 'Token does not exist or invalid contract',
          details: 'Contract call failed - token may not exist or contract is not ERC721'
        });
      }
      
      return res.status(500).json({ 
        error: 'Blockchain query failed',
        details: error.message 
      });
    }

    // STEP 3: Compare wallet address with on-chain owner
    const isOwner = onChainOwner.toLowerCase() === walletAddress.toLowerCase();

    // STEP 4: Update database
    const verificationData = {
      address: walletAddress,
      verified_at: new Date()
    };

    if (isOwner) {
      // Add to verified owners if they actually own it
      nft.verified_owners.push(verificationData);
      nft.last_verification = new Date();
      await nft.save();
    }

    // STEP 5: Return result
    res.json({
      verified: isOwner,
      onChainOwner: onChainOwner,
      claimedAddress: walletAddress,
      verifiedAt: isOwner ? verificationData.verified_at : null,
      message: isOwner 
        ? 'Ownership verified successfully' 
        : 'Wallet does not own this NFT'
    });

  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ 
      error: 'Verification failed',
      details: error.message 
    });
  }
};

/**
 * Get all NFTs with pagination
 */
exports.getAllNFTs = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const nfts = await NFT.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await NFT.countDocuments();

        res.json({
            nfts,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Get NFTs error:', error);
        res.status(500).json({ error: 'Failed to fetch NFTs' });
    }
};

/**
 * Get NFT by ID
 */
exports.getNFTById = async (req, res) => {
    try {
        const nft = await NFT.findById(req.params.id);
        if (!nft) {
            return res.status(404).json({ error: 'NFT not found' });
        }

        res.json({ nft });
    } catch (error) {
        console.error('Get NFT error:', error);
        if (error.name === 'CastError') {
            return res.status(404).json({ error: 'NFT not found' });
        }
        res.status(500).json({ error: 'Failed to fetch NFT' });
    }
};

/**
 * Create new NFT (admin only)
 */
exports.createNFT = async (req, res) => {
    try {
        const { name, description, image_url, price, token_id, contract_address, owner_address } = req.body;

        if (!name || !price) {
            return res.status(400).json({ error: 'Name and price are required' });
        }

        const nft = await NFT.create({
            name,
            description: description || '',
            image_url: image_url || '',
            price,
            token_id: token_id || null,
            contract_address: contract_address || null,
            owner_address: owner_address || null
        });

        res.status(201).json({ nft });
    } catch (error) {
        console.error('Create NFT error:', error);
        res.status(500).json({ error: 'Failed to create NFT' });
    }
};


/**
 * Search NFTs
 */
exports.searchNFTs = async (req, res) => {
    try {
        const query = req.query.q || '';
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        if (!query) {
            return res.json({ nfts: [], pagination: { page, limit, total: 0, totalPages: 0 } });
        }

        const searchRegex = new RegExp(query, 'i');
        const nfts = await NFT.find({
            $or: [
                { name: searchRegex },
                { description: searchRegex }
            ]
        })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await NFT.countDocuments({
            $or: [
                { name: searchRegex },
                { description: searchRegex }
            ]
        });

        res.json({
            nfts,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Search NFTs error:', error);
        res.status(500).json({ error: 'Search failed' });
    }
};


module.exports = {
  getAllNFTs,
  getNFTById,
  createNFT,
  searchNFTs,
  verifyOwnership 
};