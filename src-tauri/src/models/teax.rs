use serde::{Deserialize, Serialize}; // Importa macros para converter a estrutura em JSON para o Frontend.
use std::collections::HashMap; // Importa o mapa de hash para armazenar atributos dinâmicos das tags.

#[derive(Debug, Serialize, Deserialize, Clone)] // Permite depuração, serialização e clonagem dos dados.
pub struct TeaxItem {
    // Estrutura genérica para representar cada tag do arquivo TEA-X.
    pub params: HashMap<String, String>, // Armazena os atributos (ex: displayName, address, subnetMask).
    pub sub_itens: Vec<HashMap<String, TeaxItem>>, // Lista de tags filhas, preservando a hierarquia do XML.
}

#[derive(Debug, Serialize, Deserialize, Clone)] // Estrutura principal que reside no Store da aplicação.
pub struct TeaxStore {
    pub file_path: String, // Caminho completo do arquivo no disco para futuras atualizações.
    pub communication: Option<TeaxItem>, // Nó raiz "Communication" que conterá toda a árvore filtrada.
}

impl TeaxItem {
    // Implementação de métodos para o item.
    pub fn new() -> Self {
        // Construtor para criar um novo item vazio e limpo.
        Self {
            params: HashMap::new(), // Inicializa o mapa de parâmetros sem dados.
            sub_itens: Vec::new(),  // Inicializa a lista de sub-itens vazia.
        }
    }
}
