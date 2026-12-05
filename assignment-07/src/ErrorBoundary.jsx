import React from "react";
export default class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error("React application error:", error, info); }
  render() {
    if (this.state.hasError) return (
      <main style={{ fontFamily: "system-ui", maxWidth: 760, margin: "48px auto", padding: 24 }}>
        <h1 style={{ color: "#b42318" }}>The page encountered an error</h1>
        <p>Check this message and the VS Code terminal for details.</p>
        <pre style={{ whiteSpace: "pre-wrap", background: "#fff1f0", padding: 16, borderRadius: 8 }}>{String(this.state.error?.message || this.state.error)}</pre>
        <button onClick={() => window.location.reload()}>Reload page</button>
      </main>
    );
    return this.props.children;
  }
}
