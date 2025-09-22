//SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {ERC721} from "openzeppelin-contracts/contracts/token/ERC721/ERC721.sol";

contract BoBBurgersNfts is ERC721 {

    error BoBBurgersNfts__InvalidUri();
    error BoBBurgersNfts__NotOwner();

    uint256 public s_tokenCounter;
    mapping(uint256 => string) s_tokenIdToUri;

    address public owner;

    constructor () ERC721 ("BOB'S BURGERS", "BOB") {
        s_tokenCounter = 0;
        owner = msg.sender;
    }

    function setOwner(address newOwner) external {
        if (msg.sender != owner) {
            revert BoBBurgersNfts__NotOwner();
        }
        owner = newOwner;
    }

    function mintBobNft (string memory tokenUri) external {
        s_tokenIdToUri[s_tokenCounter] = tokenUri;
        _safeMint(msg.sender, s_tokenCounter);
        s_tokenCounter++;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        if (ownerOf(tokenId) == address(0)) {
            revert BoBBurgersNfts__InvalidUri();
        }
        return s_tokenIdToUri[tokenId];
    }
}
