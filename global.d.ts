// Global type definitions for AI Studio integration

interface AIStudio {
  hasSelectedApiKey(): Promise<boolean>;
  openSelectKey(): Promise<void>;
}

interface Window {
  readonly aistudio: AIStudio;
}
