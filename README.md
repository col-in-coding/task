# Technical Test: API Integration & Blockchain

This repo contains the **task description** and a **React frontend** starter for the technical test.

## Contents

| Item | Description |
|------|-------------|
| **contract** | Smart Contract, Local Node Environment |
| **mock** | json server + mock data |
| **frontend/** | React + TypeScript app with API client and Web3 (viem) integration |
| **docs/** | Placeholder for Swagger/OpenAPI spec and notes (see [docs/SWAGGER.md](./docs/SWAGGER.md)) |

## How to start

1. Run local ethereum node (Optional)

PRIVATE_KEY - test account private key

```bash
cd contract
forge install
cp .env.example .env
# Edit .env (PRIVATE_KEY, ALCHEMY_API_KEY, ETHERSCAN_API_KEY)
anvil --fork-url sepolia
```

2. deploy the test contract to sepolia testnet (--rpc-url sepolia) or local node (--rpc-url http://127.0.0.1:8545)


```bash
forge script script/TestERC20.s.sol --rpc-url http://127.0.0.1:8545 --broadcast
```

3. Run the mock services, and use Postman to verify

```bash
cd mock
npm install
npm start
```

In the Postman app, import the docs/api-spec.json and test api services.

4. Run the frontend:

config for our json server VITE_API_BASE_URL=http://localhost:3000/api

VITE_CHAIN_ID options: 11155111 (sepolia) 31337 (Local Node).

VITE_CONTRACT_ADDRESS: ERC20 Address (eg. USDC on sepolia 0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238 or the test contract deployed above).

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env (VITE_API_BASE_URL, VITE_CHAIN_ID, VITE_CONTRACT_ADDRESS)
npm run dev
```

## Other Notes

### Design Decisions

- **API Client**: Used `openapi-typescript-codegen` to generate a type-safe client from `docs/api-spec.json`. Wrapped generated services with **TanStack Query** hooks (`useItemsList`, `useCreateItem`, etc.) for caching and loading/error states without manual `useEffect` boilerplate.
- **State Management**: No global store — TanStack Query handles server state; `useState` is sufficient for local UI state (form inputs, edit mode).
- **Blockchain**: Used **viem** over ethers.js for its TypeScript-native API and smaller bundle size. Chain and contract address are configurable via `.env` (`VITE_CHAIN_ID`, `VITE_CONTRACT_ADDRESS`) to support Anvil local, Sepolia, and mainnet without code changes.

### What I Would Improve With More Time

- **Testing**: Add more Foundry test cases (events, edge cases).
- **Error Handling**: Parse field-level API errors instead of generic messages; handle wallet errors (wrong network, rejected transaction) more specifically.
- **UX**: Add optimistic updates for create/delete, toast notifications, and pagination controls.