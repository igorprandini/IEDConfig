import { createContext, useContext } from 'react';
import { IPropsStoreContext } from '@/interface';


// Iniciando o contexto
export const StoreContext = createContext<IPropsStoreContext>(
    {} as IPropsStoreContext
);

// Função para retornar os parametros do contexto
export const useStoreContext = () => {
    // Coletando o contexto criado
    const context = useContext(StoreContext);

    // Retornando o contexto
    return context;
};