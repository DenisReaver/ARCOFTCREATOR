import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployments, getNamedAccounts, ethers } = hre;
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();

  console.log(`Deploying vasiliy on ${hre.network.name} from ${deployer}`);

  // Получаем адрес LayerZero Endpoint для текущей сети (автоматически из toolbox-hardhat)
  const endpointDeployment = await deployments.get("EndpointV2");
  const lzEndpoint = endpointDeployment.address;

  const tx = await deploy("vasiliy", {
    from: deployer,
    contract: "vasiliy",
    args: [
      "vasiliy",          // _name
      "vasiliy",          // _symbol
      lzEndpoint,      // _lzEndpoint
      deployer,        // _delegate (owner)
    ],
    log: true,
    skipIfAlreadyDeployed: false,  // принудительно передеплоить, если нужно
  });

  console.log("vasiliy deployed at:", tx.address);
};

func.tags = ["vasiliy"];

export default func;