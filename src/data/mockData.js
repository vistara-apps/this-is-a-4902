// Mock data for development and demonstration
export const mockL2Data = [
  {
    id: 'arbitrum',
    name: 'Arbitrum One',
    chainId: 42161,
    type: 'optimistic',
    logo: '/arbitrum-logo.png',
    color: 'blue',
    isActive: true,
    featured: true,
    gasPrice: 0.0012,
    tps: 4000,
    tvl: 2.1e9,
    activeAddresses: 45000,
    bridgeVolume24h: 125e6,
    transactionCount24h: 567000,
    change24h: 12.5,
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    explorerUrl: 'https://arbiscan.io'
  },
  {
    id: 'optimism',
    name: 'Optimism',
    chainId: 10,
    type: 'optimistic',
    logo: '/optimism-logo.png',
    color: 'red',
    isActive: true,
    featured: false,
    gasPrice: 0.0015,
    tps: 2100,
    tvl: 1.8e9,
    activeAddresses: 38000,
    bridgeVolume24h: 89e6,
    transactionCount24h: 234000,
    change24h: 8.2,
    rpcUrl: 'https://mainnet.optimism.io',
    explorerUrl: 'https://optimistic.etherscan.io'
  },
  {
    id: 'base',
    name: 'Base',
    chainId: 8453,
    type: 'optimistic',
    logo: '/base-logo.png',
    color: 'blue',
    isActive: true,
    featured: false,
    gasPrice: 0.0008,
    tps: 5500,
    tvl: 1.2e9,
    activeAddresses: 52000,
    bridgeVolume24h: 156e6,
    transactionCount24h: 678000,
    change24h: 24.8,
    rpcUrl: 'https://mainnet.base.org',
    explorerUrl: 'https://basescan.org'
  },
  {
    id: 'zkSync',
    name: 'zkSync Era',
    chainId: 324,
    type: 'zk',
    logo: '/zksync-logo.png',
    color: 'purple',
    isActive: true,
    featured: true,
    gasPrice: 0.0006,
    tps: 2000,
    tvl: 0.8e9,
    activeAddresses: 28000,
    bridgeVolume24h: 67e6,
    transactionCount24h: 145000,
    change24h: 15.3,
    rpcUrl: 'https://mainnet.era.zksync.io',
    explorerUrl: 'https://explorer.zksync.io'
  },
  {
    id: 'polygon-zkevm',
    name: 'Polygon zkEVM',
    chainId: 1101,
    type: 'zk',
    logo: '/polygon-logo.png',
    color: 'purple',
    isActive: true,
    featured: false,
    gasPrice: 0.0004,
    tps: 1800,
    tvl: 0.5e9,
    activeAddresses: 19000,
    bridgeVolume24h: 34e6,
    transactionCount24h: 89000,
    change24h: 6.7,
    rpcUrl: 'https://zkevm-rpc.com',
    explorerUrl: 'https://zkevm.polygonscan.com'
  },
  {
    id: 'scroll',
    name: 'Scroll',
    chainId: 534352,
    type: 'zk',
    logo: '/scroll-logo.png',
    color: 'orange',
    isActive: true,
    featured: false,
    gasPrice: 0.0005,
    tps: 1200,
    tvl: 0.3e9,
    activeAddresses: 15000,
    bridgeVolume24h: 23e6,
    transactionCount24h: 56000,
    change24h: -2.1,
    rpcUrl: 'https://rpc.scroll.io',
    explorerUrl: 'https://scrollscan.com'
  },
  {
    id: 'linea',
    name: 'Linea',
    chainId: 59144,
    type: 'zk',
    logo: '/linea-logo.png',
    color: 'green',
    isActive: true,
    featured: false,
    gasPrice: 0.0007,
    tps: 1500,
    tvl: 0.4e9,
    activeAddresses: 22000,
    bridgeVolume24h: 45e6,
    transactionCount24h: 78000,
    change24h: 9.4,
    rpcUrl: 'https://rpc.linea.build',
    explorerUrl: 'https://lineascan.build'
  },
  {
    id: 'mantle',
    name: 'Mantle',
    chainId: 5000,
    type: 'optimistic',
    logo: '/mantle-logo.png',
    color: 'green',
    isActive: true,
    featured: false,
    gasPrice: 0.0003,
    tps: 800,
    tvl: 0.6e9,
    activeAddresses: 18000,
    bridgeVolume24h: 28e6,
    transactionCount24h: 45000,
    change24h: 3.2,
    rpcUrl: 'https://rpc.mantle.xyz',
    explorerUrl: 'https://explorer.mantle.xyz'
  }
]

export const mockWhaleData = [
  {
    id: 'whale-1',
    address: '0x742d...5678',
    label: 'Jump Trading',
    totalValue: 2.8e9,
    primaryNetwork: 'arbitrum',
    isTracked: false,
    lastActivityTimestamp: '2 hours ago',
    change24h: 5.7,
    recentActivities: [
      {
        type: 'bridge',
        networkId: 'arbitrum',
        valueUSD: 45e6,
        timestamp: '2 hours ago',
        protocol: 'Arbitrum Bridge'
      },
      {
        type: 'swap',
        networkId: 'optimism',
        valueUSD: 12e6,
        timestamp: '5 hours ago',
        protocol: 'Uniswap V3'
      },
      {
        type: 'stake',
        networkId: 'base',
        valueUSD: 8e6,
        timestamp: '8 hours ago',
        protocol: 'Aave V3'
      }
    ]
  },
  {
    id: 'whale-2',
    address: '0x123a...4567',
    label: 'Alameda Research',
    totalValue: 1.9e9,
    primaryNetwork: 'optimism',
    isTracked: true,
    lastActivityTimestamp: '4 hours ago',
    change24h: -2.3,
    recentActivities: [
      {
        type: 'bridge',
        networkId: 'base',
        valueUSD: 78e6,
        timestamp: '4 hours ago',
        protocol: 'Base Bridge'
      },
      {
        type: 'swap',
        networkId: 'arbitrum',
        valueUSD: 23e6,
        timestamp: '7 hours ago',
        protocol: 'GMX'
      }
    ]
  },
  {
    id: 'whale-3',
    address: '0x456b...8901',
    label: 'Three Arrows Capital',
    totalValue: 1.2e9,
    primaryNetwork: 'zkSync',
    isTracked: false,
    lastActivityTimestamp: '1 hour ago',
    change24h: 12.8,
    recentActivities: [
      {
        type: 'stake',
        networkId: 'zkSync',
        valueUSD: 156e6,
        timestamp: '1 hour ago',
        protocol: 'Lido'
      }
    ]
  }
]

export const mockProtocolData = [
  {
    id: 'uniswap',
    name: 'Uniswap',
    category: 'dex',
    logo: '/uniswap-logo.png',
    website: 'https://uniswap.org',
    deployments: [
      {
        id: 'uniswap-arbitrum',
        protocolId: 'uniswap',
        networkId: 'arbitrum',
        contractAddress: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        tvl: 450e6,
        volume24h: 89e6,
        userCount: 15600,
        apy: 12.5
      },
      {
        id: 'uniswap-optimism',
        protocolId: 'uniswap',
        networkId: 'optimism',
        contractAddress: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        tvl: 280e6,
        volume24h: 45e6,
        userCount: 8900,
        apy: 8.3
      },
      {
        id: 'uniswap-base',
        protocolId: 'uniswap',
        networkId: 'base',
        contractAddress: '0x33128a8fC17869897dcE68Ed026d694621f6FDeD',
        tvl: 340e6,
        volume24h: 67e6,
        userCount: 12400,
        apy: 15.7
      },
      {
        id: 'uniswap-polygon',
        protocolId: 'uniswap',
        networkId: 'polygon-zkevm',
        contractAddress: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        tvl: 120e6,
        volume24h: 23e6,
        userCount: 4500,
        apy: 9.8
      }
    ]
  },
  {
    id: 'aave',
    name: 'Aave',
    category: 'lending',
    logo: '/aave-logo.png',
    website: 'https://aave.com',
    deployments: [
      {
        id: 'aave-arbitrum',
        protocolId: 'aave',
        networkId: 'arbitrum',
        contractAddress: '0x794a61358D6845594F94dc1DB02A252b5b4814aD',
        tvl: 890e6,
        volume24h: 34e6,
        userCount: 8900,
        apy: 4.2
      },
      {
        id: 'aave-optimism',
        protocolId: 'aave',
        networkId: 'optimism',
        contractAddress: '0x794a61358D6845594F94dc1DB02A252b5b4814aD',
        tvl: 560e6,
        volume24h: 19e6,
        userCount: 5600,
        apy: 3.8
      },
      {
        id: 'aave-base',
        protocolId: 'aave',
        networkId: 'base',
        contractAddress: '0xA238Dd80C259a72e81d7e4664a9801593F98d1c5',
        tvl: 340e6,
        volume24h: 12e6,
        userCount: 3400,
        apy: 5.1
      }
    ]
  },
  {
    id: 'gmx',
    name: 'GMX',
    category: 'derivatives',
    logo: '/gmx-logo.png',
    website: 'https://gmx.io',
    deployments: [
      {
        id: 'gmx-arbitrum',
        protocolId: 'gmx',
        networkId: 'arbitrum',
        contractAddress: '0x489ee077994B6658eAfA855C308275EAd8097C4A',
        tvl: 420e6,
        volume24h: 78e6,
        userCount: 2800,
        apy: 18.4
      }
    ]
  }
]