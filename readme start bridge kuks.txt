All the contracts and scripts you will need are Kuks. They are located in the contracts and deploy folder. 
It is advisable to work through GitBash.

// Example SEND FUNCTION LAYERZERO: 3 PARAMETRS 3 CONST
const kuks = await ethers.getContractAt("Kuks", "0x4B2b88cdAB15F50b3de98D96dcd6E7B638977d7C"); //DEPLOY SMARTCONTRACTS

const amount = ethers.utils.parseUnits("10", 18); // TEST 10 KUKS

const sendParam = {
  dstEid: 30111,
  to: ethers.utils.hexZeroPad("0xD5635DaE1b8D3f4484eeE01225eD641f367cE40a", 32),
  amountLD: amount,
  minAmountLD: amount.mul(99).div(100),
  extraOptions: "0x",
  composeMsg: "0x",
  oftCmd: "0x"
};

const quote = await kuks.quoteSend(sendParam, false);
console.log("Цена ETH:", ethers.utils.formatEther(quote.nativeFee));

const tx = await kuks.send(
  sendParam,
  quote,
  "0xD5635DaE1b8D3f4484eeE01225eD641f367cE40a", // refundAddress
  { value: quote.nativeFee, gasLimit: 500000 }
);

console.log("Tx hash:", tx.hash);
console.log("Проверить: https://layerzeroscan.com/tx/" + tx.hash);