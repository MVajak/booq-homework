import './index.css';
import '@booq/i18n';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import ReactDOM from 'react-dom/client';

import { routeTree } from './routeTree.gen';

const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: 'intent',
  // Default is 1000ms — longer than our mock latency, so the pending UI never
  // showed and navigation appeared to freeze. Show it ~150ms after nav starts
  // (cached/intent-preloaded navs resolve faster and stay flash-free), and
  // once shown keep it ≥500ms to avoid flicker.
  defaultPendingMs: 150,
  defaultPendingMinMs: 500,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Failed to find the root element');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
);
