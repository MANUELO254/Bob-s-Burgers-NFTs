//SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {BoBBurgersNfts} from "src/BobBurgers.sol";
import {Script} from "forge-std/Script.sol";



contract DeployBobBurgers is Script {

    function run ( ) external returns (BoBBurgersNfts) {
        vm.startBroadcast();
        BoBBurgersNfts bobBurgers = new BoBBurgersNfts();
        vm.stopBroadcast();
        return bobBurgers;
    }
}