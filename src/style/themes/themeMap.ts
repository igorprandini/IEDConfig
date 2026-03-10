import { DefaultTheme } from 'styled-components/dist/types';
import Light from './light';
import Dark from './dark';

// Exportando o mapa de temas
export const ThemeMap: { [key: string]: DefaultTheme } = {
    'Light': Light as DefaultTheme,
    'Dark': Dark as DefaultTheme,
};

// Exportando os valores padrão
export const DefaultThemeTitle = 'Dark';
export const DefaultThemeObject = Dark as DefaultTheme;