/// <reference types="vite/client" />

declare namespace JSX {
  interface IntrinsicElements {
    'spline-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
      url?: string;
      loading?: 'lazy' | 'eager';
      'events-target'?: string;
      'mouse-controls'?: boolean;
      'touch-controls'?: boolean;
    }, HTMLElement>;
  }
}
