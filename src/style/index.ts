import { createGlobalStyle } from 'styled-components'
import RobotoVariable from '@/assets/fonts/Roboto-Variable.ttf'

export const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: 'Roboto';
        src: url(${RobotoVariable}) format('truetype');
        font-weight: 100 900; 
        font-style: normal;
        font-display: swap;
    }

    :root {
        font-size: 62.5%;
        font-synthesis: none;
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        -webkit-text-size-adjust: 100%;

        --font-family-base: 'Roboto', sans-serif;
    }
    
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        outline: 0;
    }
    
    body {
        background: ${props => props.theme.palette.background.primary};
        -webkit-font-smoothing: antialiased;
        -webkit-tap-highlight-color: transparent;
        font-family: var(--font-family-base);
        transition: 0.5s all ease-in-out;
    }
    
    a, span, p, strong, h1, h2, h3, h4, h5, h6{
        user-select: none;
    }
    
    strong, h1, h2, h3, h4, h5, h6 {
        font-weight: 700;
    }
    
    h1, h2, h3, h4, h5, h6 {
        letter-spacing: 0.15rem;
    }
    
    a {
        text-decoration: none;
        user-select: none;
    }

    .Toastify__toast-container--top-right {
        top: 40px;
        right: 4px;
    }

    .Toastify__toast {
        font-size: 1.2rem;
        font-weight: 600;
        border-radius: 0.5rem;
        user-select: none;
        background: ${props => props.theme.palette.background.secundary};
        color: ${props => props.theme.palette.color.tertiary};
    }
    
    .Toastify__close-button {
        color: ${props => props.theme.palette.color.tertiary};
    }

    ::-webkit-scrollbar-corner {
        background-color: transparent;
    }
    
    ::-webkit-scrollbar{
        width: 5px;
        background: transparent;
    }
    
    ::-webkit-scrollbar:horizontal{
        height: 5px;
        background: transparent;
    }

    ::-webkit-scrollbar-thumb:vertical {
        -webkit-border-radius: 3px;
        -moz-border-radius: 3px;
        border-radius: 3px;
        background: ${props => props.theme.palette.more.app};
    }

    ::-webkit-scrollbar-thumb:horizontal {
        -webkit-border-radius: 3px;
        -moz-border-radius: 3px;
        border-radius: 3px;
        background: ${props => props.theme.palette.more.app};
    }

`