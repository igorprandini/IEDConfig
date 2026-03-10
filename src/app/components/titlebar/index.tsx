import React, { useLayoutEffect, useState, useCallback} from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { UnlistenFn } from "@tauri-apps/api/event";
import { useStoreContext } from "@/provider/StoreProvider/StoreContext";
import { useThemeContext } from '@/provider/ThemeProvider/ThemeContext';
import { Container, Content, Icon, WindowActions, ActionButton, Divider } from "./style";
import { VscChromeMinimize, VscChromeMaximize, VscChromeRestore, VscChromeClose } from "react-icons/vsc";
import { MdOutlineLightMode, MdDarkMode } from "react-icons/md";

// Componente Customizado
const CustomTitlebar: React.FC<{}> = () => {
    const currentWindow = getCurrentWindow();
    const [isMaximized, setIsMaximized] = useState(true);
    const { config } = useStoreContext();
    const { theme, toggleTheme } = useThemeContext();

    const changeThemeTitle = theme.title === "Light" ? "Modo claro" : "Modo escuro";
    const maximizeRestoreTitle = isMaximized ? "Restaurar" : "Maximizar";

    // Monitorando o onResize da janela da aplicação
    useLayoutEffect(() => {
        let unlistenFn: UnlistenFn | null = null;
        
        const setupListener = async () => {
            unlistenFn = await currentWindow.onResized(async () => {
                try {
                    const status = await currentWindow.isMaximized();
                    setIsMaximized(status);
                } catch (e) {
                    console.error("Erro ao verificar status de maximização:", e);
                }
            });
        };

        setupListener();

        return () => {
            if (unlistenFn) {
                unlistenFn();
            }
        };
    }, [currentWindow]);

    // Função para maximizar/restaurar a janela
    const handleMaximizeRestore = useCallback(async () => {
        if (isMaximized) {
            await currentWindow.unmaximize();
        } else {
            await currentWindow.maximize();
        }
    }, [currentWindow, isMaximized]);

    // Retornando o componente
    return (
        <Container data-tauri-drag-region>
            <Content>
                <Icon />
                <strong>{`${config?.system?.appName} - ${config?.system?.appDescription}`}</strong>
            </Content>
            <WindowActions>
                <Divider />
                <ActionButton onClick={() => toggleTheme()} title={changeThemeTitle}>
                    {
                        theme.title === "Light" ? (
                            <MdOutlineLightMode />
                        ) : (
                            <MdDarkMode />
                        )
                    }
                </ActionButton>
                <Divider />
                <ActionButton onClick={() => currentWindow.minimize()} title="Minimizar">
                    <VscChromeMinimize />
                </ActionButton>
                
                <ActionButton onClick={handleMaximizeRestore} title={maximizeRestoreTitle}>
                    {
                        isMaximized ? (
                            <VscChromeRestore />
                        ) : (
                            <VscChromeMaximize />
                        )
                    }
                </ActionButton>
                
                <ActionButton onClick={() => currentWindow.close()} title="Fechar">
                    <VscChromeClose />
                </ActionButton>
            </WindowActions>
        </Container>
    )
}

export default CustomTitlebar;
