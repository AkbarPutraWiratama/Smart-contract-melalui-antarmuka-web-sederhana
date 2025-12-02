require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    ganache: {
      url: "HTTP://127.0.0.1:7545", // ganti sesuai RPC kamu
      accounts: [
        "0x3d683cdb69cb06b9b2fddb158ba1fc45898b7a6f750d7e2adaec88328c70a8d1",
      ],
    },
  },
};
