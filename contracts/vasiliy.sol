// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import { OFT } from "@layerzerolabs/oft-evm/contracts/OFT.sol";
import { Ownable } from "@openzeppelin/contracts/access/Ownable.sol";

contract vasiliy is OFT {
    constructor(
        string memory _name,
        string memory _symbol,
        address _lzEndpoint,   // LayerZero Endpoint V2 address on the current network
        address _delegate      // Address of owner/delegate (usually deployer)
    )
        OFT(_name, _symbol, _lzEndpoint, _delegate)
        Ownable(_delegate)     // Initialize Ownable with the same _delegate
    {}
    
    // Optional: Add a mint function if you need to mint tokens after deployment
    function mint(address _to, uint256 _amount) external onlyOwner {
        _mint(_to, _amount);
    }
}