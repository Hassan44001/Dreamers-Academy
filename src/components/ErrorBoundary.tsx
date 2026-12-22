import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application error:', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-6 text-slate-900">
          <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 p-8 text-center space-y-4">
            <h1 className="text-xl font-bold text-[#245096]">Dreamers Academy</h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Something went wrong while loading the page. Refresh to try again.
            </p>
            <p className="text-xs font-mono text-slate-500 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="h-10 px-5 rounded-full bg-[#245096] hover:bg-[#1B3D75] text-white text-sm font-semibold cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
