import styled from 'styled-components';

export const DashboardContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 30px;
  transition: 0.5s all ease-in-out;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid ${props => props.theme.palette.background.tertiary};
  transition: 0.5s all ease-in-out;

  .info {
    display: flex;
    align-items: center;
    gap: 20px;

    svg {
      color: ${props => props.theme.palette.more.brand};
    }

    .text-container {
      display: flex;
      flex-direction: column;
      gap: 4px;

      .title-edit {
        display: flex;
        align-items: center;
        gap: 12px;

        h1 {
          font-size: 24px;
          font-weight: 700;
          color: ${props => props.theme.palette.color.primary};
          margin: 0;
        }

        button {
          background: none;
          border: none;
          color: ${props => props.theme.palette.color.tertiary};
          cursor: pointer;
          transition: 0.2s all ease;
          display: flex;
          align-items: center;

          &:hover {
            color: ${props => props.theme.palette.more.brand};
          }
        }
      }

      .path-status {
        display: flex;
        align-items: center;
        gap: 8px;
        color: ${props => props.theme.palette.color.tertiary};
        font-size: 12px;

        .status-indicator {
          display: flex;
          align-items: center;
          transition: 0.5s all ease-in-out;

          /* Forçando a cor via SVG para garantir que o tema seja aplicado */
          &.valid svg { 
            color: ${props => props.theme.palette.more.sucess} !important; 
          }
          &.invalid svg { 
            color: ${props => props.theme.palette.more.error} !important; 
          }
        }
      }
    }
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  gap: 15px;
`;

export const NetworkSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  text-transform: uppercase;
  color: ${props => props.theme.palette.color.secundary};
  transition: 0.5s all ease-in-out;
`;

export const NetworkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 20px;
`;

export const FormModal = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 10px 0;

  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;

    label {
      font-size: 13px;
      color: ${props => props.theme.palette.color.tertiary};
    }

    input {
      background: ${props => props.theme.palette.background.tertiary};
      border: 1px solid transparent;
      border-radius: 4px;
      padding: 12px;
      color: ${props => props.theme.palette.color.primary};
      font-size: 14px;
      transition: 0.5s all ease-in-out;

      &:focus {
        border-color: ${props => props.theme.palette.more.brand};
        outline: none;
      }
    }
  }
`;

export const EmptyState = styled.div`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 100px 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;
  transition: 0.5s all ease-in-out;

  h2 { color: ${props => props.theme.palette.color.primary}; }
`;