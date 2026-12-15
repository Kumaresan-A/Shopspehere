import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";

import { QueryProvider } from "./QueryProvider";

const AppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryProvider>
      <BrowserRouter>
        {children}
        <Toaster richColors position="top-right" />
      </BrowserRouter>
    </QueryProvider>
  );
};

export default AppProvider;
