import { EndpointId } from '@layerzerolabs/lz-definitions'
import { ExecutorOptionType } from '@layerzerolabs/lz-v2-utilities'
import { TwoWayConfig, generateConnectionsConfig } from '@layerzerolabs/metadata-tools'
import { OAppEnforcedOption } from '@layerzerolabs/toolbox-hardhat'

import type { OmniPointHardhat } from '@layerzerolabs/toolbox-hardhat'

const baseContract: OmniPointHardhat = {
    eid: EndpointId.BASE_V2_MAINNET,          // 30184
    contractName: 'Kuks',
}

const optimismContract: OmniPointHardhat = {
    eid: EndpointId.OPTIMISM_V2_MAINNET,      // 30111
    contractName: 'Kuks',
}

// Enforced options — минимальные значения для LZ_RECEIVE (газ на приём)
// Для теста 80k–100k обычно хватает, но в проде протестируй реальный _lzReceive
// (можно увеличить до 150k–200k если у тебя сложная логика в receive)
const EVM_ENFORCED_OPTIONS: OAppEnforcedOption[] = [
    {
        msgType: 1,
        optionType: ExecutorOptionType.LZ_RECEIVE,
        gas: 100_000,   // ← подбери под свой контракт (начни с 80k–150k)
        value: 0,
    },
    // Если используешь LZ_EXECUTE (редко для OFT), добавь сюда тоже
]

// Pathways — bidirectional автоматически
const pathways: TwoWayConfig[] = [
    [
        baseContract,
        optimismContract,
        [['LayerZero Labs'], []],   // required DVN: LayerZero Labs (самый надёжный дефолт)
                                    // optional DVN: пусто, threshold не нужен
        [1, 1],                     // confirmations: 1 на Base, 1 на Optimism (достаточно)
        [EVM_ENFORCED_OPTIONS, EVM_ENFORCED_OPTIONS],
    ],
]

export default async function () {
    const connections = await generateConnectionsConfig(pathways)

    return {
        contracts: [
            { contract: baseContract },
            { contract: optimismContract },
        ],
        connections,
    }
}