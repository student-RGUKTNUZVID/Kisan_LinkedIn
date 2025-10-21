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
    console.error("Error Caught by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <h2 style={{ color: "red", textAlign: "center" }}>
          ⚠️ Something went wrong. Please try again later.
        </h2>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
