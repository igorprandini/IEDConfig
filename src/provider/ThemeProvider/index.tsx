// themeProvider.tsx
import { useMemo, useState, useEffect } from 'react';
import { IPropsChildren, IPropsThemeContext } from '@/interface';
import { ThemeMap, DefaultThemeObject } from '@/style/themes/themeMap';
import { DefaultTheme } from 'styled-components/dist/types';
import Loading from '@/app/components/loading';
import { useStoreContext } from '@/provider/StoreProvider/StoreContext'; 
import { ThemeContext } from '@/provider/ThemeProvider/ThemeContext'; 

function ThemeProvider({ children }: IPropsChildren) {
    const { config, storeInstance } = useStoreContext();
    const [theme, setTheme] = useState<DefaultTheme>(DefaultThemeObject);
    const [isLoaded, setIsLoaded] = useState(false);
    
    // Coletando e aplicando o tema salvo no Stroe
    useEffect(() => {
        let isMounted = true;

        // Função para ler e aplicar o tema
        const loadSetup = async () => {
            try {
                // Coletando a instancia do Store e a key do Tema
                const tauriStore = await storeInstance();
                const THEME_KEY = config.system.store.keys.theme;

                // Coletando o tema salvo no Store
                const storedThemeTitle = await tauriStore.get(THEME_KEY) as string;
                
                if (!isMounted) return;

                // Se houver um tema salvo no Store e ele existir no mapa de themas
                if (storedThemeTitle && ThemeMap[storedThemeTitle]) {
                    // Aplicando o tema salvo
                    setTheme(ThemeMap[storedThemeTitle]);
                }
                
            } catch (error) {
                // Exibindo erro
                console.error("Erro ao carregar tema:", error);
            } finally {
                // Aplicando que a leitura do tema foi finalizada
                if (isMounted) {
                    setIsLoaded(true);
                }
            }
        };

        // Executando a função se o arquivo de configuração estiver carregado
        if (config) {
            loadSetup();
        }

        return () => { isMounted = false; };
    }, [config, storeInstance]); 
    
    // Função para alterar o tema
    const toggleTheme = useMemo(() => {
        return () => {
            // Alternando e aplicando o tema
            const newTheme = theme.title === 'Light' ? ThemeMap['Dark'] : ThemeMap['Light'];
            setTheme(newTheme);
            
            // Salvando no Store o novo tema
            storeInstance()
                .then(store => {
                    store.set(config.system.store.keys.theme, newTheme.title);
                    store.save();
                })
                .catch(e => console.error("Erro ao salvar tema:", e));
        };
    }, [theme, config, storeInstance]);


    // Enquanto o arquivo de configuração e a instancia não estiverem carregadas
    if (!isLoaded || !config) {
        // Exibindo a tela de Loading
        return (
            <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '100vw',
                height: '100vh',
            }}>
             <Loading mensagem='Aplicando o tema...' dot_color={theme.palette.more.app} txt_color={theme.palette.color.primary} />
            </div>
        );
    }

    // Aplicando as funções e variaveis ao Contexto
    const contextValue: IPropsThemeContext = {
        theme: theme,
        toggleTheme: toggleTheme,
    };

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;