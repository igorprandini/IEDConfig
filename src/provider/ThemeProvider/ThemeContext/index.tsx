import { createContext, useContext } from 'react';
import { IPropsThemeContext } from '@/interface';

// Iniciando o contexto
export const ThemeContext = createContext<IPropsThemeContext>(
    {} as IPropsThemeContext
);

// Função para retornar os parametros do contexto
export const useThemeContext = () => {
    // Coletando o contexto criado
    const context = useContext(ThemeContext);

    // Retornando o contexto
    return context;
};
