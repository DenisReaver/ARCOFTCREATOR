import { ethers } from "hardhat";

async function main() {
  // ---------------------- SETTINGS ----------------------
  const SOURCE_CONTRACT = "0x8b6bA39FB6A420D50C11313674aC34fDEb8f3cdd"; // your token on ARC (VAMPIR test token)
  const AMOUNT_STR = "9999"; //NUMBER OF TOKENS
  const RECIPIENT = "0xD5635DaE1b8D3f4484eeE01225eD641f367cE40a"; //Your EVM address is Metamask
  const DST_EID = 40161; //Ethereum Sepolia recipient EID 40161
  const SOURCE_NETWORK = "arc-testnet";//current network
  // ---------------------- END OF SETTINGS ----------------------

  const amount = ethers.utils.parseUnits(AMOUNT_STR, 18);

  const vasiliy = await ethers.getContractAt("vasiliy", SOURCE_CONTRACT);

  const balance = await vasiliy.balanceOf(await (await ethers.getSigners())[0].address);
  console.log(`Sender's balance: ${ethers.utils.formatUnits(balance, 18)} vasiliy`);

  if (balance.lt(amount)) {
    throw new Error(`Not enough vasiliy. need to ${AMOUNT_STR}, There is ${ethers.utils.formatUnits(balance, 18)}`);
  }

  console.log(`\n=== BRIDGE ===`);
  console.log(`We send ${AMOUNT_STR} vasiliy`);
  console.log(`Net: ${SOURCE_NETWORK} → DST_EID ${DST_EID}`);
  console.log(`Recipient: ${RECIPIENT}`);

  const sendParam = {
    dstEid: DST_EID,
    to: ethers.utils.hexZeroPad(RECIPIENT, 32),
    amountLD: amount,
    minAmountLD: amount.mul(99).div(100),
    extraOptions: "0x",
    composeMsg: "0x",
    oftCmd: "0x"
  };

  const quote = await vasiliy.quoteSend(sendParam, false);
  console.log(`Bridge cost: ${ethers.utils.formatEther(quote.nativeFee)} ETH`);

  console.log(`\nSend? (y/n)`);
  const answer = await new Promise(resolve => process.stdin.once('data', d => resolve(d.toString().trim().toLowerCase())));
  if (answer !== 'y') {
    console.log("Canceled.");
    process.exit(0);
  }

  const tx = await vasiliy.send(
    sendParam,
    quote,
    RECIPIENT,
    {
      value: quote.nativeFee,
      gasLimit: 500000
    }
  );

  console.log(`\nTransaction sent: ${tx.hash}`);
  console.log(`Check status: https://testnet.layerzeroscan.com/tx/${tx.hash}`);

  await tx.wait();
  console.log("The bridge is complete and confirmed!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});