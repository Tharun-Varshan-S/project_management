import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('FlowSync error boundary', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center px-6 text-center">
          <div className="glass max-w-xl rounded-3xl p-8 shadow-glass">
            <h1 className="font-display text-3xl font-bold text-white">FlowSync hit a rendering error</h1>
            <p className="mt-3 text-sm text-slate-300">Refresh the page or navigate back to a stable area of the app.</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
