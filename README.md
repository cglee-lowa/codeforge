# C WASM Playground

A sleek, modern, and entirely client-side C language playground built with WebAssembly. Write, compile, and execute C code directly in your browser without any backend server.

![C Playgeound Logo](https://raw.githubusercontent.com/cglee-lowa/codeforge/main/public/logo_placeholder.png)

## 🚀 Features

- **In-Browser Compilation**: Uses a custom WASM-based C compiler (TCC-WASM) for lightning-fast execution.
- **Monaco Editor**: A professional-grade editor with syntax highlighting and intelligent features.
- **Real-Time Terminal**: Xterm.js integration for a true CLI experience with ANSI color support.
- **Premium UI**: Modern dark theme with smooth animations and responsive layout.
- **Zero Server Overhead**: The entire compilation and execution pipeline runs on the client side.

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Editor**: [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- **Terminal**: [Xterm.js](https://xtermjs.org/)
- **Compiler**: TCC (Tiny C Compiler) via WebAssembly
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🏁 Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/cglee-lowa/codeforge.git
   cd codeforge
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📖 Usage

1. Write your C code in the editor on the left.
2. Click the **Run** button to compile and execute.
3. Observe the output in the terminal at the bottom.
4. Use the **Reset** button to restore the default "Hello World" template.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests to improve the playground.

## 📄 License

This project is licensed under the MIT License.

---
Built with ❤️ by the CodeForge team.
