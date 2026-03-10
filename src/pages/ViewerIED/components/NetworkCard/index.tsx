import { MdLan, MdEdit } from 'react-icons/md';
import * as S from './style';

interface NetworkCardProps {
  displayName: string;
  ip: string;
  mask: string;
  position: string;
  onEdit: () => void;
}

export function NetworkCard({ displayName, ip, mask, position, onEdit }: NetworkCardProps) {
  return (
    <S.CardContainer>
      <S.CardHeader>
        <div className="title-group">
          <MdLan size={24} />
          <span>{displayName}</span>
        </div>
        <button onClick={onEdit}>
          <MdEdit size={22} />
        </button>
      </S.CardHeader>
      
      <S.CardBody>
        <div className="field">
          <label>Endereço IP:</label>
          <span>{ip}</span>
        </div>
        <div className="field">
          <label>Máscara de Rede:</label>
          <span>{mask}</span>
        </div>
        <div className="field">
          <label>Posição:</label>
          <span>{position}</span>
        </div>
      </S.CardBody>
    </S.CardContainer>
  );
}