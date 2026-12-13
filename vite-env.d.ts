/// <reference types="vite/client" />

interface Window {
  clarity?: (action: 'event', name: string) => void;
}
