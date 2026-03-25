// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {TestERC20} from "../src/TestERC20.sol";

contract TestERC20Test is Test {
    TestERC20 public token;
    address public owner;
    address public alice = address(0x1);
    address public bob = address(0x2);

    function setUp() public {
        owner = address(this);
        token = new TestERC20(1000); // 1000 tokens
    }

    function test_InitialSupply() public view {
        assertEq(token.totalSupply(), 1000 * 10 ** 18);
        assertEq(token.balanceOf(owner), 1000 * 10 ** 18);
    }

    function test_Transfer() public {
        uint256 amount = 100 * 10 ** 18;
        bool success = token.transfer(alice, amount);

        assertTrue(success);
        assertEq(token.balanceOf(owner), 900 * 10 ** 18);
        assertEq(token.balanceOf(alice), amount);
    }

    function test_TransferInsufficientBalance() public {
        uint256 amount = 2000 * 10 ** 18;
        vm.expectRevert("Insufficient balance");
        bool success = token.transfer(alice, amount);
    }

    function test_Approve() public {
        uint256 amount = 500 * 10 ** 18;
        bool success = token.approve(alice, amount);

        assertTrue(success);
        assertEq(token.allowance(owner, alice), amount);
    }

    function test_TransferFrom() public {
        uint256 amount = 200 * 10 ** 18;
        token.approve(alice, amount);

        vm.prank(alice);
        bool success = token.transferFrom(owner, bob, amount);

        assertTrue(success);
        assertEq(token.balanceOf(owner), 800 * 10 ** 18);
        assertEq(token.balanceOf(bob), amount);
        assertEq(token.allowance(owner, alice), 0);
    }

    function test_TransferFromInsufficientAllowance() public {
        uint256 amount = 200 * 10 ** 18;
        token.approve(alice, 100 * 10 ** 18);

        vm.prank(alice);
        vm.expectRevert("Insufficient allowance");
        bool success = token.transferFrom(owner, bob, amount);
    }

    function test_TransferToZeroAddress() public {
        uint256 amount = 100 * 10 ** 18;
        vm.expectRevert("Invalid address");
        bool success = token.transfer(address(0), amount);
    }

    function test_Name() public view {
        assertEq(token.name(), "TestToken");
    }

    function test_Symbol() public view {
        assertEq(token.symbol(), "TTK");
    }

    function test_Decimals() public view {
        assertEq(token.decimals(), 18);
    }
}
