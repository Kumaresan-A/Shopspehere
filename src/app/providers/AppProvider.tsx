import { BrowserRouter } from "react-router-dom";

import { QueryProvider } from "./QueryProvider";

const AppProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <QueryProvider>
            <BrowserRouter>
                {children}
            </BrowserRouter>
        </QueryProvider>
    )
};

export default AppProvider;