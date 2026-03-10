import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: 0.5s all ease-in-out;
`;

export const DetailsArea = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: ${props => props.theme.palette.color.secundary};

  strong {
    color: ${props => props.theme.palette.more.brand};
  }
`;

export const FileListContainer = styled.div`
  width: 100%;
  background: ${props => props.theme.palette.background.secundary};
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid ${props => props.theme.palette.background.tertiary};
  transition: 0.5s all ease-in-out;

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
`;

export const HeaderFileList = styled.div`
  display: flex;
  background: ${props => props.theme.palette.background.tertiary};
  padding: 10px;
  border-bottom: 1px solid ${props => props.theme.palette.background.tertiary};
`;

export const ParamItemFileList = styled.div<{ $size: string; $align?: string }>`
  width: ${props => props.$size};
  display: flex;
  justify-content: ${props => props.$align || 'flex-start'};
  align-items: center;
  font-size: 0.8rem;
  color: ${props => props.theme.palette.color.tertiary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  span {
    font-weight: bold;
  }
`;

export const LineFileList = styled.li`
  display: flex;
  padding: 10px;
  border-bottom: 1px solid ${props => props.theme.palette.background.tertiary};
  background: ${props => props.theme.palette.background.secundary};
  transition: 0.5s all ease-in-out;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    transition: 0.2s all ease;
    background: ${props => props.theme.palette.background.tertiary};
  }

  span {
    color: ${props => props.theme.palette.color.primary};
  }
`;

export const IconArea = styled.div<{ $type: 'ok' | 'nok' }>`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  color: ${props => props.$type === 'ok' ? props.theme.palette.more.sucess : props.theme.palette.more.error};
  transition: 0.2s all ease;

  &:hover {
    transform: scale(1.1);
  }
`;

export const DropArea = styled.div<{ $isDragging: boolean; $isDisabled: boolean }>`
  width: 100%;
  height: 100px;
  border: 2px dashed ${props => 
    props.$isDragging ? props.theme.palette.more.brand : props.theme.palette.background.tertiary
  };
  background: ${props => 
    props.$isDragging ? props.theme.palette.background.tertiary : 'transparent'
  };
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${props => props.$isDisabled ? 'not-allowed' : 'pointer'};
  transition: 0.5s all ease-in-out;

  &:hover {
    transition: 0.2s all ease;
    border-color: ${props => !props.$isDisabled && props.theme.palette.more.brand};
    background: ${props => !props.$isDisabled && props.theme.palette.background.tertiary};
  }
`;

export const DropzoneText = styled.span`
  color: ${props => props.theme.palette.color.secundary};
  font-size: 0.9rem;
`;