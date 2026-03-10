import styled from 'styled-components';

export const CardContainer = styled.div`
  background: ${props => props.theme.palette.background.secundary};
  border-radius: 12px;
  border: 1px solid ${props => props.theme.palette.background.tertiary};
  overflow: hidden;
  min-width: 400px;
  flex: 1;
  max-width: 550px;
  transition: 0.5s all ease-in-out;

  &:hover { 
    transition: 0.2s all ease;
    border-color: ${props => props.theme.palette.more.brand}; 
    transform: translateY(-4px); 
  }
`;

export const CardHeader = styled.div`
  background: ${props => props.theme.palette.background.tertiary};
  padding: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
  color: ${props => props.theme.palette.more.info};
  transition: 0.5s all ease-in-out;
  
  .title-group { 
    display: flex; 
    align-items: center; 
    gap: 0.8rem; 
    font-size: 1.2rem; 
    transition: 0.5s all ease-in-out;
  }
  
  button { 
    background: transparent; 
    border: none; 
    color: ${props => props.theme.palette.color.tertiary}; 
    cursor: pointer; 
    transition: 0.5s all ease-in-out;

    &:hover { 
      transition: 0.2s all ease;
      color: ${props => props.theme.palette.more.brand}; 
    }
  }
`;

export const CardBody = styled.div`
  padding: 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  transition: 0.5s all ease-in-out;

  .field {
    display: flex; 
    justify-content: space-between; 
    align-items: center;
    transition: 0.5s all ease-in-out;

    label { 
      color: ${props => props.theme.palette.color.tertiary}; 
      font-size: 1.05rem; 
      transition: 0.5s all ease-in-out;
    }
    span { 
      font-family: 'JetBrains Mono', monospace; 
      font-weight: 600; 
      color: ${props => props.theme.palette.color.primary}; 
      font-size: 1.15rem; 
      transition: 0.5s all ease-in-out;
    }
  }
`;