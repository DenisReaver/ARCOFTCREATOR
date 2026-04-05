// hardhat.config.ts

// Automatically load .env
import 'dotenv/config';

// Plugins
import 'hardhat-deploy';
import 'hardhat-contract-sizer';
import '@nomiclabs/hardhat-ethers';
import '@layerzerolabs/toolbox-hardhat';

import { HardhatUserConfig, HttpNetworkAccountsUserConfig } from 'hardhat/types';
import { EndpointId } from '@layerzerolabs/lz-definitions';

import './tasks/index'; // if you have custom tasks, leave them

// Accounts from .env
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
        // deployments: 'deployments',  // you can specify it explicitly, but it works by default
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
//ADDING THE ARS,SEPOLIA TESTNET BRIDGE
          'arc-testnet': {
    eid: 40434,
    url: process.env.RPC_URL_ARC_TESTNET || 'https://rpc.testnet.arc.network',
    accounts,
    chainId: 5042002,
  },
  'ethereum-sepolia': {
    eid: EndpointId.SEPOLIA_V2_TESTNET, // 40161
    url: process.env.RPC_URL_SEPOLIA || 'https://0xrpc.io/sep',
    accounts,
    chainId: 11155111,
  },
//ADDING THE BRIDGE OF THE ARC, SEPOLIA TESTNET END 
    },

    // The most important thing is that without this, getNamedAccounts() returns an empty object
    namedAccounts: {
        deployer: {
            default: 0,           // first account from PRIVATE_KEY or MNEMONIC
            'base-mainnet': 0,
            'optimism-mainnet': 0,
            'base-sepolia': 0,
        },
    },

    // For hardhat-deploy - to always save deployments
    mocha: {
        timeout: 100000,
    },
};

export default config;