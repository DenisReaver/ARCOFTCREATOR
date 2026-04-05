import { EndpointId } from '@layerzerolabs/lz-definitions'
import { ExecutorOptionType } from '@layerzerolabs/lz-v2-utilities'
import { TwoWayConfig, generateConnectionsConfig } from '@layerzerolabs/metadata-tools'
import { OAppEnforcedOption } from '@layerzerolabs/toolbox-hardhat'

import type { OmniPointHardhat } from '@layerzerolabs/toolbox-hardhat'

// Контракты
const arcContract: OmniPointHardhat = {
  eid: 40434,  // ARC Testnet
  contractName: 'vasiliy',
}

const sepoliaContract: OmniPointHardhat = {
  eid: EndpointId.SEPOLIA_V2_TESTNET,  // 40161
  contractName: 'vasiliy',
}

// Enforced options для ARC Testnet (отправка и приём)
const ARC_OPTIONS: OAppEnforcedOption[] = [
  {
    msgType: 1,
    optionType: ExecutorOptionType.LZ_RECEIVE,
    gas: 100000,      // 60k — оптимально для ARC, чтобы fee не улетал
    value: 0,
  },
]

// Enforced options для Ethereum Sepolia (отправка и приём)
const SEPOLIA_OPTIONS: OAppEnforcedOption[] = [
  {
    msgType: 1,
    optionType: ExecutorOptionType.LZ_RECEIVE,
    gas: 100000,     // 100k — стандарт для Sepolia
    value: 0,
  },
]

// Пути соединения (bidirectional)
const pathways: TwoWayConfig[] = [
  // ARC Testnet → Ethereum Sepolia
  [
    arcContract,
    sepoliaContract,
    [['LayerZero Labs'], []],   // DVN
    [1, 1],                     // confirmations
    [ARC_OPTIONS, SEPOLIA_OPTIONS],   // ARC отправляет → Sepolia принимает
  ],
  // Ethereum Sepolia → ARC Testnet
  [
    sepoliaContract,
    arcContract,
    [['LayerZero Labs'], []],
    [1, 1],
    [SEPOLIA_OPTIONS, ARC_OPTIONS],   // Sepolia отправляет → ARC принимает
  ],
]

export default async function () {
  const connections = await generateConnectionsConfig(pathways)

  return {
    contracts: [
      { contract: arcContract },
      { contract: sepoliaContract },
    ],
    connections,
  }
}