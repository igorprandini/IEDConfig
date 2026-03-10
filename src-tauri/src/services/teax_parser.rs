use crate::models::teax::{TeaxItem, TeaxStore}; // Importa nossas estruturas de dados.
use quick_xml::events::Event; // Importa os eventos de tags (Start, End, Empty).
use quick_xml::reader::Reader; // Importa o motor de leitura XML.
use std::collections::HashMap; // Importa o mapa para manipulação de atributos.

pub fn parse_teax_file(path: String) -> Result<TeaxStore, String> {
    // Função que inicia a leitura do arquivo.
    let xml_content = std::fs::read_to_string(&path).map_err(|e| e.to_string())?; // Lê o arquivo .teax como string.
    let mut reader = Reader::from_str(&xml_content); // Inicializa o leitor XML.
    reader.config_mut().trim_text(true); // Remove espaços em branco entre as tags para evitar nós de texto vazios.

    let mut store = TeaxStore {
        // Cria o objeto de armazenamento sem o ied_name redundante.
        file_path: path,
        communication: None,
    };

    let mut buf = Vec::new(); // Buffer para processar os bytes lidos.
    loop {
        match reader.read_event_into(&mut buf) {
            // Percorre o XML até encontrar a tag de comunicação.
            Ok(Event::Start(ref e)) => {
                let tag_name = String::from_utf8_lossy(e.local_name().as_ref()).into_owned();

                if tag_name == "Communication" {
                    // Encontrou o container raiz <tea-x:Communication>.
                    // Inicia o processamento recursivo diretamente a partir deste container.
                    store.communication = Some(parse_recursive(&mut reader, e)?);
                }
            }
            Ok(Event::Eof) => break, // Finaliza a leitura ao chegar no fim do arquivo.
            Err(e) => return Err(format!("Erro XML: {}", e)), // Retorna erro em caso de falha no parser.
            _ => (),                                          // Ignora outros eventos.
        }
        buf.clear(); // Limpa o buffer para a próxima tag.
    }
    Ok(store) // Retorna a estrutura montada para o comando.
}

fn parse_recursive(
    reader: &mut Reader<&[u8]>,
    start_event: &quick_xml::events::BytesStart,
) -> Result<TeaxItem, String> {
    let mut item = TeaxItem::new(); // Cria o container para a tag XML atual.
    let mut buf = Vec::new(); // Buffer para processamento de tags filhas.

    // Coleta todos os atributos da tag atual e armazena em 'params'.
    for attr in start_event.attributes().flatten() {
        let key = String::from_utf8_lossy(attr.key.local_name().as_ref()).into_owned();
        let val = String::from_utf8_lossy(&attr.value).into_owned();
        item.params.insert(key, val);
    }

    loop {
        match reader.read_event_into(&mut buf) {
            // Lê os eventos internos desta tag.
            Ok(Event::Start(ref e)) => {
                // Se encontrar uma sub-tag de abertura.
                let tag = String::from_utf8_lossy(e.local_name().as_ref()).into_owned();

                if tag.ends_with("Ref") {
                    // Filtro: Se a tag for uma referência (ex: HardwareUnitRef), ignora.
                    reader.read_to_end_into(e.name(), &mut Vec::new()).ok(); // Pula o conteúdo dessa tag.
                } else {
                    let child = parse_recursive(reader, e)?; // Chama a recursão para processar os filhos da tag.

                    if tag == "CommunicationModule" {
                        // Filtro especial para módulos de comunicação.
                        if has_ethernet_config(&child) {
                            // Só adiciona se o módulo possuir configuração IPV4.
                            let mut map = HashMap::new();
                            map.insert(tag, child);
                            item.sub_itens.push(map); // Adiciona na lista de itens válidos.
                        }
                    } else {
                        // Para todas as outras tags permitidas (ex: CommunicationUnit, EthernetAccessPoint).
                        let mut map = HashMap::new();
                        map.insert(tag, child);
                        item.sub_itens.push(map); // Mantém a estrutura hierárquica original.
                    }
                }
            }
            Ok(Event::Empty(ref e)) => {
                // Se encontrar uma tag auto-fechada (ex: <IPV4 ... />).
                let tag = String::from_utf8_lossy(e.local_name().as_ref()).into_owned();

                if !tag.ends_with("Ref") {
                    // Ignora se for uma referência vazia.
                    let mut child = TeaxItem::new(); // Cria o objeto para a tag vazia.
                    for attr in e.attributes().flatten() {
                        // Coleta os atributos da tag vazia.
                        let key =
                            String::from_utf8_lossy(attr.key.local_name().as_ref()).into_owned();
                        let val = String::from_utf8_lossy(&attr.value).into_owned();
                        child.params.insert(key, val);
                    }
                    let mut map = HashMap::new();
                    map.insert(tag, child);
                    item.sub_itens.push(map); // Registra a tag vazia na lista de filhos.
                }
            }
            Ok(Event::End(_)) => break, // Sai da recursão ao encontrar a tag de fechamento correspondente.
            Ok(Event::Eof) => break,    // Segurança contra fim de arquivo inesperado.
            _ => (),                    // Ignora comentários ou textos.
        }
        buf.clear(); // Limpa o buffer local.
    }
    Ok(item) // Retorna o item com seus parâmetros e filhos filtrados.
}

fn has_ethernet_config(item: &TeaxItem) -> bool {
    // Verifica se o item possui um caminho até um IPV4.
    for sub_map in &item.sub_itens {
        // Itera pelos filhos do módulo.
        if let Some(eth_point) = sub_map.get("EthernetAccessPoint") {
            // Se encontrar o ponto de acesso Ethernet.
            for eth_sub in &eth_point.sub_itens {
                // Procura dentro do ponto de acesso.
                if eth_sub.contains_key("IPV4") {
                    // Se encontrar a tag IPV4, confirma que o módulo é de rede.
                    return true;
                }
            }
        }
    }
    false // Caso contrário, descarta o módulo (ex: módulos seriais).
}
