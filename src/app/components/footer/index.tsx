import React from 'react'
import { AreaInfo, Info, Container } from './style'
import { useStoreContext } from '@/provider/StoreProvider/StoreContext';

const Footer: React.FC<{}> = () => {
    const { config } = useStoreContext();
    
    return (
        <Container>
            <AreaInfo>
                <Info>
                    <span>Copyright &copy; 2025 - {config.company.name}</span>
                </Info>
            </AreaInfo>
            <AreaInfo>
                <Info>
                    <span>Versão - {config.system.appVersion}</span>
                </Info>
            </AreaInfo>
        </Container>
    )
}

export default Footer