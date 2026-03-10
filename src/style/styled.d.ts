import 'styled-components';

declare module 'styled-components' {
    export interface DefaultTheme {
        title: string;
        palette: {
            background: {
                primary: string;
                secundary: string;
                tertiary: string;
            };
            color: {
                primary: string;
                secundary: string;
                tertiary: string;
            };
            more: {
                app: string;
                brand: string;
                backdrop: string;
                info: string;
                sucess: string;
                alert: string;
                error: string;
            };
        };
    }
}
