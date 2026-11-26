export type Metadata = {
  title?: string | { default?: string; template?: string };
  description?: string;
  keywords?: string[] | string;
  icons?: Record<string, any>;
  [key: string]: any;
};

export default {};
