import { useThemeContext } from "@/provider/ThemeProvider/ThemeContext";
import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "@/style";
import React from "react";
import Layout from "./layout";
import ViewerIED from "@/pages/ViewerIED";

const App: React.FC = () => {
    
    // Coletando o tema do contexto
    const { theme } = useThemeContext();
    
    return (
        <ThemeProvider theme={theme}>
            <Layout>
                <ViewerIED />
            </Layout>
            <GlobalStyle />
        </ThemeProvider>
    )
}

export default App;
