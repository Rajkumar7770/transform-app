import React from "react";

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: "white", background: "#080B12", minHeight: "100vh", fontFamily: "sans-serif" }}>
          <h2 style={{ color: "#EF4444" }}>App Crashed!</h2>
          <p>Please take a screenshot of this error and send it to me:</p>
          <pre style={{ background: "#161B2E", padding: 10, borderRadius: 8, overflowX: "auto", fontSize: 12 }}>
            {this.state.error?.toString()}
          </pre>
          <pre style={{ background: "#161B2E", padding: 10, borderRadius: 8, overflowX: "auto", fontSize: 10, marginTop: 10 }}>
            {this.state.error?.stack}
          </pre>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            style={{
              marginTop: 20,
              padding: "10px 20px",
              background: "#F97316",
              color: "white",
              border: "none",
              borderRadius: 8,
              fontWeight: "bold",
            }}
          >
            Clear Data & Reload (Fixes Corruption)
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
