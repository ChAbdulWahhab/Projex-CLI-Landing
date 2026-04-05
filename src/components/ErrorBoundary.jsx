import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white">Something went wrong</h2>
          <p className="mb-8 text-white/50">Please refresh the page or try again later.</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-[#02C753] px-8 py-3 font-semibold text-black transition-transform hover:scale-105"
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
