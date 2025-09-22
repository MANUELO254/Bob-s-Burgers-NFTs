// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {Test} from "forge-std/Test.sol";
import {BoBBurgersNfts} from "src/BobBurgers.sol";

contract BoBBurgersNftsTest is Test {
    BoBBurgersNfts nft;
    address alice = vm.addr(1);
    address bob   = vm.addr(2);

    function setUp() public {
        nft = new BoBBurgersNfts();
    }

    function testInitialTokenCounterIsZero() public view {
        assertEq(nft.s_tokenCounter(), 0);
    }

    function testMintIncreasesCounterAndAssignsOwner() public {
        vm.prank(alice);
        nft.mintBobNft("ipfs://bob1");

        assertEq(nft.s_tokenCounter(), 1);
        assertEq(nft.ownerOf(0), alice);
    }

    function testMintMultipleTokens() public {
        vm.prank(alice);
        nft.mintBobNft("ipfs://bob1");

        vm.prank(bob);
        nft.mintBobNft("ipfs://bob2");

        assertEq(nft.s_tokenCounter(), 2);
        assertEq(nft.ownerOf(0), alice);
        assertEq(nft.ownerOf(1), bob);
    }

    function testTokenUriRevertsIfTokenDoesNotExist() public {
        // with current OZ ERC721, this reverts with ERC721NonexistentToken
        vm.expectRevert();
        nft.tokenURI(0);
    }

    function testTokenUriReturnsStoredUri() public {
        string memory expectedUri = "ipfs://bob1";

        vm.prank(alice);
        nft.mintBobNft(expectedUri);

        string memory returnedUri = nft.tokenURI(0);
        assertEq(returnedUri, expectedUri);
    }
}
