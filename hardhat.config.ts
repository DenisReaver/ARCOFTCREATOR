// hardhat.config.ts

// Автоматическая загрузка .env
import 'dotenv/config';

// Плагины
import 'hardhat-deploy';
import 'hardhat-contract-sizer';
import '@nomiclabs/hardhat-ethers';
import '@layerzerolabs/toolbox-hardhat';

import { HardhatUserConfig, HttpNetworkAccountsUserConfig } from 'hardhat/types';
import { EndpointId } from '@layerzerolabs/lz-definitions';

import './tasks/index'; // если у тебя есть кастомные задачи, оставь

// Аккаунты из .env
const MNEMONIC = process.env.MNEMONIC;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

const accounts: HttpNetworkAccountsUserConfig | undefined = MNEMONIC
    ? { mnemonic: MNEMONIC }
    : PRIVATE_KEY
      ? [PRIVATE_KEY]
      : undefined;

if (accounts == null) {
    console.warn(
        'Could not find MNEMONIC or PRIVATE_KEY in .env. Transactions will not work.'
    );
}

const config: HardhatUserConfig = {
    solidity: {
        compilers: [
            {
                version: '0.8.22',
                settings: {
                    optimizer: {
                        enabled: true,
                        runs: 200,
                    },
                },
            },
        ],
    },

    paths: {
        cache: 'cache/hardhat',
        // deployments: 'deployments',  // можно явно указать, но по умолчанию и так работает
    },

    networks: {
        hardhat: {
            allowUnlimitedContractSize: true,
        },

        'base-sepolia': {
            eid: EndpointId.BASESEP_V2_TESTNET,
            url: process.env.RPC_URL_BASE_SEPOLIA || 'https://sepolia.base.org',
            accounts,
            chainId: 84532,
        },

        'base-mainnet': {
            eid: EndpointId.BASE_V2_MAINNET,
            url: process.env.RPC_URL_BASE || 'https://mainnet.base.org',
            accounts,
            chainId: 8453,
        },

        'optimism-mainnet': {
            eid: EndpointId.OPTIMISM_V2_MAINNET,
            url: process.env.RPC_URL_OPTIMISM || 'https://mainnet.optimism.io',
            accounts,
            chainId: 10,
        },

        // если используешь другие сети — добавляй сюда
    },

    // Самое важное — без этого getNamedAccounts() возвращает пустой объект
    namedAccounts: {
        deployer: {
            default: 0,           // первый аккаунт из PRIVATE_KEY или MNEMONIC
            'base-mainnet': 0,
            'optimism-mainnet': 0,
            'base-sepolia': 0,
        },
    },

    // Для hardhat-deploy — чтобы всегда сохранял deployments
    mocha: {
        timeout: 100000,
    },
};

export default config;