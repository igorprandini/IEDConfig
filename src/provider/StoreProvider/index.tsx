import { useState, useEffect, useCallback } from 'react';
import { IPropsChildren, IPropsAppConfig, IPropsStoreContext } from '@/interface';
import { StoreContext } from './StoreContext';
import { AppConfig } from '@/app/config';
import { Store, load } from '@tauri-apps/plugin-store';
import Loading from '@/app/components/loading';

// Definindo a variavel de cache
let tauriStoreCache: Store | null = null;

// Função para criar/retornar a instancia do Store
const getStoreInstance = async (file: string): Promise<Store> => {
    if (tauriStoreCache) return tauriStoreCache;

    const store = await load(file);
    tauriStoreCache = store;

    return store;
};

function StoreProvider({ children }: IPropsChildren) {
    const [config, setConfig] = useState<IPropsAppConfig | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    // Lendo o arquivo de configuração
    useEffect(() => {
        let isMounted = true;

        // Função para ler o arquivo de configuração
        const loadSetup = async () => {
            try {
                const loadedConfig = await AppConfig();
                
                if (!isMounted) return;
                
                setConfig(loadedConfig);
            } catch (error) {
                console.error("Erro ao ler o arquivo de configuração:", error);
            } finally {
                if (isMounted) {
                    setIsLoaded(true);
                }
            }
        };

        // Executando a leitura
        loadSetup();

        return () => { isMounted = false; };
    }, []);

    // Função para retornar a instancia
    const storeInstance = useCallback((): Promise<Store> => {
        // Confirma se a configuração não foi carregada
        if (!config) {
            // Retornando o erro
            throw new Error("Configuração não carregada para instanciar a Store.");
        }

        // Retornando a instancia do Store
        return getStoreInstance(config.system.store.file);
    }, [config]); // Depende de config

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
                <Loading mensagem='Aguarde...' dot_color={"#faa33eff"} txt_color={"#343746ff"} />;
            </div>
        );
    }

    // Aplicando as funções e variaveis ao Contexto
    const contextValue: IPropsStoreContext = {
        config: config,
        storeInstance: storeInstance,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    );
}

export default StoreProvider;