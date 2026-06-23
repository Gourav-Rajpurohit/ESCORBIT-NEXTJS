"use client";
import React from 'react';
import { ArrowRight } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service here (e.g. Sentry)
    console.error('React ErrorBoundary Caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] w-full bg-brand-black text-brand-white flex flex-col items-center justify-center p-8 font-sans">
          <div className="max-w-2xl w-full border border-gray-800 bg-[#050505] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-600"></div>
            
            <h1 className="text-[clamp(2rem,5vw,4rem)] font-black uppercase tracking-tighter mb-4 text-stroke-bg-dark text-transparent">
              SYSTEM ERROR
            </h1>
            
            <div className="w-16 h-[2px] bg-gray-700 mb-8"></div>
            
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-8">
              A critical rendering failure has occurred.
            </p>
            
            <div className="bg-[#0A0A0A] p-4 border border-gray-800 mb-12">
              <code className="text-[10px] sm:text-xs text-red-400 font-mono break-all">
                {this.state.error?.toString() || 'Unknown Error'}
              </code>
            </div>
            
            <button 
              onClick={() => window.location.reload()}
              className="group w-full sm:w-auto bg-brand-white text-brand-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-all duration-300 flex items-center justify-between gap-8"
            >
              <span>Reload System</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}
