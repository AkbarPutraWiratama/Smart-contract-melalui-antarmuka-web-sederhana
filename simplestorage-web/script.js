import { ethers } from "https://cdnjs.cloudflare.com/ajax/libs/ethers/6.7.0/ethers.min.js";
import { abi, contractAddress } from "./constant.js";

const connectBtn = document.getElementById("connectMetamask");
const storeBtn = document.getElementById("store");
const retrieveBtn = document.getElementById("retrieve");
const inputField = document.getElementById("inputStore");
const favNumText = document.getElementById("fav-num");

let provider;
let signer;
let contract;

// Connect Wallet
async function connectWallet() {
  if (window.ethereum) {
    await window.ethereum.request({ method: "eth_requestAccounts" });
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(contractAddress, abi, signer);
    alert("MetaMask Connected!");
  } else {
    alert("Please install MetaMask!");
  }
}

connectBtn.onclick = connectWallet;

// Retrieve Favorite Number
async function retrieveNumber() {
  if (!contract) return alert("Connect wallet first!");
  const number = await contract.retrieve();
  favNumText.innerText = "Current Favorite Number: " + number;
}

retrieveBtn.onclick = retrieveNumber;

// Store Favorite Number
async function storeNumber() {
  if (!contract) return alert("Connect wallet first!");
  const value = inputField.value;
  if (!value) return alert("Enter a number first!");

  const tx = await contract.store(value);
  await tx.wait();
  alert("Favorite number updated!");
}

storeBtn.onclick = storeNumber;
