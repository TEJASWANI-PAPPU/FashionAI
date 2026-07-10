import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <main className="min-h-screen bg-[#fff7ed] px-4 py-16 text-ink">
          <div className="mx-auto max-w-3xl rounded-lg border border-black/10 bg-white p-6 shadow-xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">FashionAI runtime check</p>
            <h1 className="editorial-text mt-3 text-4xl font-black">The app loaded, but React hit an error.</h1>
            <pre className="mt-5 overflow-auto rounded bg-black p-4 text-sm text-white">
              {this.state.error.message}
            </pre>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
