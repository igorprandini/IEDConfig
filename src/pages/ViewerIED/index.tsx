import { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { useStoreContext } from '@/provider/StoreProvider/StoreContext';
import { TeaxStore, IPropsFiles } from '@/interface';

import { Button } from '@/components/button';
import { Modal } from '@/components/modal';
import Dropzone from '@/components/dropzone';
import { NetworkCard } from './components/NetworkCard';

import { 
  MdRouter, 
  MdSettingsEthernet, 
  MdEdit, 
  MdCheckCircle, 
  MdWarning, 
  MdFileUpload 
} from 'react-icons/md';
import { TbTableExport } from 'react-icons/tb';
import * as S from './style';

export default function ViewerIED() {
  const { config, storeInstance } = useStoreContext();
  const [data, setData] = useState<TeaxStore | null>(null);
  const [loading, setLoading] = useState(false);
  const [isFileValid, setIsFileValid] = useState<boolean | null>(null);
  const [pendingFile, setPendingFile] = useState<IPropsFiles | null>(null);
  const [editMode, setEditMode] = useState<'import' | 'network' | 'ied_name' | null>(null);

  const [tempIedName, setTempIedName] = useState('');
  const [tempNetwork, setTempNetwork] = useState({
    displayName: '',
    address: '',
    subnetMask: '',
    position: '' 
  });

  const STORE_KEY = config.system.store.keys.iedData;

  useEffect(() => {
    let unlistenFn: any;

    const init = async () => {
      const store = await storeInstance();
      const saved = await store.get<TeaxStore>(STORE_KEY);

      if (saved) {
        setData(saved);
        const exists = await invoke<boolean>('check_file_exists', { path: saved.file_path });
        setIsFileValid(exists);

        // Listener de integridade
        unlistenFn = await listen<boolean>('file-integrity-change', (e) => {
          setIsFileValid(e.payload);
        });

        // Watcher no Rust
        await invoke('watch_file', { path: saved.file_path });
      }
    };

    init();

    return () => {
      if (unlistenFn) unlistenFn();
      invoke('unwatch_file').catch(() => {});
    };
  }, [storeInstance, STORE_KEY]);

  // Função para persistir as alterações sem deletar nada
  const handleSaveToStore = async (updatedData: TeaxStore) => {
    try {
      setLoading(true);
      const store = await storeInstance();
      
      // Criamos um clone profundo para garantir que o objeto seja tratado como novo pelo Tauri
      const dataToSave = JSON.parse(JSON.stringify(updatedData));
      
      // Atualizamos a chave com o objeto completo modificado
      await store.set(STORE_KEY, dataToSave);
      
      // Forçamos a escrita física no app_data_store.dat
      await store.save();

      // Atualizamos o estado local
      setData(dataToSave); 
      setEditMode(null);
    } catch (err) {
      console.error("Erro ao salvar Store:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateIedName = () => {
    if (!data) return;

    // 1. Clonamos o objeto inteiro para manter a integridade
    const newData = JSON.parse(JSON.stringify(data)) as TeaxStore;
    
    // 2. Localizamos o ponto exato da alteração
    const commUnitWrapper = newData.communication?.sub_itens.find(i => i["CommunicationUnit"]);

    if (commUnitWrapper) {
      // 3. Alteramos apenas o campo necessário
      commUnitWrapper["CommunicationUnit"].params.displayName = tempIedName;
      
      // 4. Salvamos o objeto inteiro de volta
      handleSaveToStore(newData);
    }
  };

  const handleUpdateNetwork = () => {
    if (!data) return;

    // 1. Clonamos o objeto inteiro
    const newData = JSON.parse(JSON.stringify(data)) as TeaxStore;
    const commUnit = newData.communication?.sub_itens.find(i => i["CommunicationUnit"])?.["CommunicationUnit"];

    // 2. Localizamos o CommunicationModule pela posição (ex: 'J' ou 'E')
    const moduleWrapper = commUnit?.sub_itens.find(i =>
      i["CommunicationModule"]?.params.position === tempNetwork.position
    );

    if (moduleWrapper) {
      const module = moduleWrapper["CommunicationModule"];
      const ethAP = module.sub_itens.find(i => i["EthernetAccessPoint"])?.["EthernetAccessPoint"];
      const ipv4 = ethAP?.sub_itens.find(i => i["IPV4"])?.["IPV4"];

      if (ipv4) {
        // 3. Alteramos apenas IP e Máscara
        ipv4.params.address = tempNetwork.address;
        ipv4.params.subnetMask = tempNetwork.subnetMask;
        
        // 4. Salvamos o objeto inteiro de volta preservando todo o resto
        handleSaveToStore(newData);
      }
    }
  };

  const handleImportFile = async (file: IPropsFiles) => {
    try {
      setLoading(true);
      const result = await invoke<TeaxStore>('import_teax', { path: file.path });
      
      // Na importação, o objeto vem novo do Rust, então salvamos direto
      await handleSaveToStore(result);
      
      setIsFileValid(true);
      setPendingFile(null);
      await invoke('watch_file', { path: file.path });
    } catch (err) { 
      console.error(err); 
    } finally { 
      setLoading(false); 
    }
  };

  if (!data) return (
    <S.EmptyState>
      <h2>Importar Projeto Siemens</h2>
      <div style={{ width: '100%', maxWidth: '600px' }}>
        <Dropzone allowedTypes=".teax" maxFiles={1} onFilesSelected={(files) => setPendingFile(files[0] || null)} />
      </div>
      <Button disabled={!pendingFile || loading} onClick={() => pendingFile && handleImportFile(pendingFile)}>
        {loading ? 'Processando...' : 'Confirmar Importação'}
      </Button>
    </S.EmptyState>
  );

  const commUnit = data.communication?.sub_itens.find(i => i["CommunicationUnit"])?.["CommunicationUnit"];
  const modules = commUnit?.sub_itens.filter(i => i["CommunicationModule"]).map(i => i["CommunicationModule"]);

  return (
    <S.DashboardContainer>
      <S.Header>
        <div className="info">
          <MdRouter size={50} />
          <div className="text-container">
            <div className="title-edit">
              <h1>{commUnit?.params.displayName || 'Dispositivo'}</h1>
              <button onClick={() => {
                setTempIedName(commUnit?.params.displayName || '');
                setEditMode('ied_name');
              }}>
                <MdEdit size={20} />
              </button>
            </div>
            <div className="path-status">
              <div className={`status-indicator ${isFileValid ? 'valid' : 'invalid'}`}>
                {isFileValid ? <MdCheckCircle size={16} /> : <MdWarning size={16} />}
              </div>
              <span>{data.file_path}</span>
            </div>
          </div>
        </div>
        <S.HeaderActions>
          <Button onClick={() => setEditMode('import')} $secondary><MdFileUpload size={20} /> Importar novo</Button>
          <Button onClick={() => {}} disabled={!isFileValid || loading}><TbTableExport size={20} /> Exportar</Button>
        </S.HeaderActions>
      </S.Header>

      <S.NetworkSection>
        <S.SectionTitle><MdSettingsEthernet size={24} /> Módulos Ethernet</S.SectionTitle>
        <S.NetworkGrid>
          {modules?.map((m, idx) => {
            const ethAP = m.sub_itens.find(i => i["EthernetAccessPoint"])?.["EthernetAccessPoint"];
            const ipv4 = ethAP?.sub_itens.find(i => i["IPV4"])?.["IPV4"];
            return (
              <NetworkCard
                key={idx}
                displayName={m.params.displayName}
                ip={ipv4?.params.address || '0.0.0.0'}
                mask={ipv4?.params.subnetMask || '0.0.0.0'}
                position={m.params.position}
                onEdit={() => {
                  setTempNetwork({
                    displayName: m.params.displayName,
                    address: ipv4?.params.address || '',
                    subnetMask: ipv4?.params.subnetMask || '',
                    position: m.params.position
                  });
                  setEditMode('network');
                }}
              />
            );
          })}
        </S.NetworkGrid>
      </S.NetworkSection>

      <Modal isOpen={editMode === 'ied_name'} title="Editar Nome do IED" onClose={() => setEditMode(null)}
        actions={<Button disabled={loading} onClick={handleUpdateIedName}>Salvar</Button>}>
        <S.FormModal>
          <div className="field">
            <label>Nome do Dispositivo</label>
            <input type="text" value={tempIedName} onChange={(e) => setTempIedName(e.target.value)} />
          </div>
        </S.FormModal>
      </Modal>

      <Modal isOpen={editMode === 'network'} title={`Configurar Módulo: ${tempNetwork.displayName}`} onClose={() => setEditMode(null)}
        actions={<Button disabled={loading} onClick={handleUpdateNetwork}>Aplicar Alterações</Button>}>
        <S.FormModal>
          <div className="field">
            <label>Endereço IP</label>
            <input type="text" value={tempNetwork.address} onChange={(e) => setTempNetwork({...tempNetwork, address: e.target.value})} />
          </div>
          <div className="field">
            <label>Máscara de Rede</label>
            <input type="text" value={tempNetwork.subnetMask} onChange={(e) => setTempNetwork({...tempNetwork, subnetMask: e.target.value})} />
          </div>
        </S.FormModal>
      </Modal>

      <Modal isOpen={editMode === 'import'} title="Importar Arquivo .teax" onClose={() => setEditMode(null)}
        actions={<Button disabled={!pendingFile || loading} onClick={() => pendingFile && handleImportFile(pendingFile)}>Confirmar</Button>}>
        <Dropzone allowedTypes=".teax" maxFiles={1} onFilesSelected={(files) => setPendingFile(files[0] || null)} />
      </Modal>
    </S.DashboardContainer>
  );
}