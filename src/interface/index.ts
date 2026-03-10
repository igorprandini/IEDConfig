import React from "react";
import { Store } from "@tauri-apps/plugin-store";
import { DefaultTheme } from "styled-components/dist/types";


export interface IPropsChildren {
    children: React.ReactNode;
};

export interface IPropsAppConfig {
  system: {
    appName: string;
    appDescription: string;
    appVersion: string;
    store: {
        file: string;
        keys: {
            theme: string;
            iedData: any;
        };
    };
  };
  company: {
    name: string;
    description: string;
  };
};

export interface IPropsStoreContext {
    config: IPropsAppConfig;
    storeInstance: () => Promise<Store>; 
};

export interface IPropsThemeContext {
    theme: DefaultTheme;      
    toggleTheme: () => void; 
};

// export interface IPropsToast {
//     success: (message: string, options?: ToastOptions) => void;
//     error: (message: string, options?: ToastOptions) => void;
//     info: (message: string, options?: ToastOptions) => void;
//     warn: (message: string, options?: ToastOptions) => void;
// };

export interface IPropsLoading {
    mensagem?: string | null;
    dot_color?: string | null;
    txt_color?: string | null;
}

export interface IPropsFiles {
    name: string;
    path: string;
    size: number;
    type: string;
    isValid: boolean;
}

export interface IPropsDropZone {
    allowedTypes: string;
    maxFiles: number;
    disabled?: boolean; // Agora opcional
    onFilesSelected: (files: IPropsFiles[]) => void;
}

/**
 * Representa um elemento individual do XML TEA-X filtrado.
 */
export interface TeaxItem {
  // Atributos da tag (Ex: displayName, id, address, subnetMask).
  params: Record<string, string>;
  
  // Lista de filhos onde a chave é o nome da tag XML (Ex: "CommunicationUnit").
  sub_itens: Record<string, TeaxItem>[];
}

/**
 * Representa o estado global do arquivo carregado no Store.
 */
export interface TeaxStore {
  // Caminho físico do arquivo no sistema.
  file_path: string;
  
  // Objeto raiz da seção de comunicação.
  // Note que o nome do IED agora deve ser lido de communication -> sub_itens[0] (CommunicationUnit).
  communication: TeaxItem | null;
}