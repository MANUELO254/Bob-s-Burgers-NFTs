//SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {BoBBurgersNfts} from "src/BobBurgers.sol";
import {Script} from "forge-std/Script.sol";
import {DevOpsTools} from "lib/foundry-devops/src/DevOpsTools.sol";
import {Strings} from "openzeppelin-contracts/contracts/utils/Strings.sol";  // Add this import

contract MintBobBurgersOnContract is Script {
    string constant METADATA_CID = "bafybeiaotr5bqekydgptwwi7yn4pv5otwgps7sfjeoblnqmjlkz46swnvi";  // Folder CID (no "ipfs://" here!)
    uint256 constant NUM_NFTS = 11;  // Mint 0 through 10 (adjust as needed)
    
    function run() external {
        address bobBurgersNftOnContract = DevOpsTools.get_most_recent_deployment("BoBBurgersNfts", block.chainid);
        
        vm.startBroadcast();  // Start batching transactions
        for (uint256 i = 0; i < NUM_NFTS; i++) {
            string memory tokenUri = string.concat(
                "ipfs://", 
                METADATA_CID, 
                "/", 
                Strings.toString(i), 
                ".json"
            );  // Builds: ipfs://<cid>/<i>.json for each i
            
            BoBBurgersNfts(bobBurgersNftOnContract).mintBobNft(tokenUri);
        }
        vm.stopBroadcast();  // End batching
    }
}