// scripts/bridge-kuks.ts
import { ethers } from "hardhat";

async function main() {
  // ---------------------- НАСТРОЙКИ (меняй здесь) ----------------------
  const SOURCE_CONTRACT = "0xA489b41d4A00124aA67831d5242485A9E83C9029"; // Kuks на OPTIMISM
  // если бриджим с Optimism → "0xA489b41d4A00124aA67831d5242485A9E83C9029"

  const AMOUNT_STR = "10";                     // сколько токенов перевести
  const RECIPIENT = "0xD5635DaE1b8D3f4484eeE01225eD641f367cE40a"; // адрес получателя на другой сети
  const DST_EID = 30184;                         // Optimism = 30111, Base = 30184

  const SOURCE_NETWORK = "optimism-mainnet";         // для вывода в консоль
  // ---------------------- КОНЕЦ НАСТРОЕК ----------------------

  const amount = ethers.utils.parseUnits(AMOUNT_STR, 18);

  const kuks = await ethers.getContractAt("Kuks", SOURCE_CONTRACT);

  console.log(`\n=== БРИДЖ ===`);
  console.log(`Отправляем ${AMOUNT_STR} KUKS`);
  console.log(`Сеть: ${SOURCE_NETWORK} → DST_EID ${DST_EID}`);
  console.log(`Получатель: ${RECIPIENT}`);

  // Формируем sendParam (точно как в quoteSend)
  const sendParam = {
    dstEid: DST_EID,
    to: ethers.utils.hexZeroPad(RECIPIENT, 32),
    amountLD: amount,
    minAmountLD: amount.mul(99).div(100), // 1% защита от slippage
    extraOptions: "0x",
    composeMsg: "0x",
    oftCmd: "0x"
  };

  // Получаем точную цену и fee
  const quote = await kuks.quoteSend(sendParam, false);
  console.log(`Стоимость бриджинга: ${ethers.utils.formatEther(quote.nativeFee)} ETH`);

  // Отправляем токены
  const tx = await kuks.send(
    sendParam,                    // _sendParam
    quote,                        // _fee (из quote)
    RECIPIENT,                    // _refundAddress
    {
      value: quote.nativeFee,
      gasLimit: 500000              // запас на всякий случай
    }
  );

  console.log(`\nТранзакция отправлена: ${tx.hash}`);
  console.log(`Проверить статус: https://layerzeroscan.com/tx/${tx.hash}`);

  await tx.wait();
  console.log("Бридж завершён и подтверждён!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});