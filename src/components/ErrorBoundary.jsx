import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Caught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="min-h-[160px] flex items-center justify-center p-4 text-center">
          <div className="glass-panel p-5 rounded-2xl border border-cyan-500/20 max-w-sm">
            <div className="text-cyan-400 font-mono text-xs font-semibold mb-1">
              Interactive 3D Preview
            </div>
            <div className="text-[11px] text-slate-400">
              High-performance fallback active.
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
