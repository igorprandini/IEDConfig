import { invoke } from "@tauri-apps/api/core";
import { IedConfig } from "@/interface";

export const iedService = {
  /**
   * Envia o caminho do arquivo .teax para o backend processar
   */
  async parseTeaxFile(filePath: string): Promise<IedConfig> {
    try {
      const response = await invoke<IedConfig>("parse_teax_command", { path: filePath });
      return response;
    } catch (error) {
      console.error("Erro ao processar arquivo TEA-X:", error);
      throw error;
    }
  }
};