// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import "forge-std/console.sol";
import {Script} from "forge-std/Script.sol";
import {TestERC20} from "../src/TestERC20.sol";

contract TestERC20Script is Script {
    function setUp() public {}

    function run() public {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        // Deploy TestERC20 with 1,000,000 tokens
        TestERC20 token = new TestERC20(1_000_000);

        vm.stopBroadcast();

        // Log the deployed contract address
        console.log("TestERC20 deployed to:", address(token));
    }
}
