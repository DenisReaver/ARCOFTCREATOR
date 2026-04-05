// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import { OFT } from "@layerzerolabs/oft-evm/contracts/OFT.sol";
import { Ownable } from "@openzeppelin/contracts/access/Ownable.sol";

contract siski is OFT {
    constructor(
        string memory _name,
        string memory _symbol,
        address _lzEndpoint,   // Адрес LayerZero Endpoint V2 на текущей сети
        address _delegate      // Адрес владельца/делегата (обычно deployer)
    )
        OFT(_name, _symbol, _lzEndpoint, _delegate)
        Ownable(_delegate)     // Инициализируем Ownable с тем же _delegate
    {}
    
    // Опционально: добавь mint-функцию, если нужно минтить токены после деплоя
    function mint(address _to, uint256 _amount) external onlyOwner {
        _mint(_to, _amount);
    }
}