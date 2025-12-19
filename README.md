# Fetch Wallet Balance with Moralis (React)

This example shows how to use the **Moralis Wallet API** to fetch the native balance
of a wallet address using a simple React application.

The goal of this sample is to demonstrate:
- How to call the Moralis API from a frontend application
- How to structure the code with a clear separation of concerns
- A minimal and easy-to-follow React setup

## ✨ What this example does

- Renders a basic form to input a wallet address
- Fetches the wallet balance using the Moralis API
- Displays the API response

## 🧱 Project structure

```text
src/
├── api/
│ └── moralis.js # Moralis API calls
├── App.jsx # React UI and state handling
└── main.jsx # Application entry point
```

## 🔑 Prerequisites

- Node.js 18+
- A Moralis API key

Create a `.env` file at the root of the project:

```text
VITE_MORALIS_API_KEY=YOUR_MORALIS_API_KEY=xxxx
```

> ⚠️ This example uses a client-side API key for demonstration purposes only.
> For production applications, proxy API requests through a backend.

## 🚀 Run the example

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Open your browser at
http://localhost:5173
```
## 🧠 Implementation details

### API layer

All Moralis API calls are isolated in a dedicated file (api/moralis.js).  
This keeps the React components focused on rendering and user interactions.

### UI layer

The React component (App.jsx) handles:

- Form state
- API call orchestration
- Loading and error states
- Rendering the API response

This structure keeps the example simple while remaining scalable.

## 📄 License

MIT