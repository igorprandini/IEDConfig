use crate::models::teax::TeaxStore; // Importa o modelo de dados.
use crate::services::teax_parser; // Importa o serviço de processamento.

#[tauri::command] // Define como um comando executável via Frontend (Tauri).
pub async fn import_teax(path: String) -> Result<TeaxStore, String> { // Função assíncrona para não travar a UI.
    teax_parser::parse_teax_file(path) // Chama o serviço e retorna o resultado.
}