import { DeployFunction } from 'hardhat-deploy/types';
import assert from 'assert';

const contractName = 'Kuks';  // Должно совпадать с именем контракта в contracts/Kuks.sol

const deploy: DeployFunction = async (hre) => {
    const { getNamedAccounts, deployments } = hre;
    const { deploy } = deployments;

    const namedAccounts = await getNamedAccounts();
    const deployer = namedAccounts.deployer;

    assert(deployer, 'Missing named deployer account. Проверь .env (PRIVATE_KEY или MNEMONIC) и hardhat.config.ts → namedAccounts');

    console.log(`Network: ${hre.network.name}`);
    console.log(`Deployer: ${deployer}`);

    // Получаем EndpointV2 — toolbox-hardhat должен сам подтянуть его из конфига (eid в networks)
    const endpointV2Deployment = await hre.deployments.get('EndpointV2');

    const { address } = await deploy(contractName, {
        from: deployer,
        contract: contractName,  // имя .sol файла без .sol
        args: [
            'Kuks',                     // name
            'KUKS',                     // symbol
            endpointV2Deployment.address, // _lzEndpoint (из external deployment)
            deployer                    // _delegate / owner
        ],
        log: true,
        skipIfAlreadyDeployed: true,  // безопаснее для mainnet
    });

    console.log(`Deployed contract: ${contractName}, network: ${hre.network.name}, address: ${address}`);
};

deploy.tags = [contractName.toLowerCase()];  // или ['Kuks'] — чтобы выбирать в CLI

export default deploy;