import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Prevents blank white screens in production by presenting a calm,
 * brand-aligned recovery screen if an unexpected render error occurs.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error reporting endpoint can be connected here at launch if desired.
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="min-h-screen bg-ivory text-ink flex items-center justify-center px-6 py-16">
        <div className="max-w-md text-center space-y-5 border-y border-hairline py-12">
          <p className="text-[12px] tracking-[0.14em] uppercase text-ink-soft">
            NovaTemplates
          </p>
          <h1 className="font-serif text-[34px] font-medium leading-[1.1] text-ink">
            Something interrupted this page.
          </h1>
          <p className="text-[15px] leading-[1.68] text-ink-muted">
            Please reload to return to the collection. Your saved selection remains stored in this browser.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center bg-ink text-ivory px-7 min-h-[46px] text-[13px] font-medium tracking-[0.05em] hover:bg-charcoal active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              Reload page
            </button>
          </div>
        </div>
      </main>
    );
  }
}
