import React from 'react';
import { Container, Spinner, Dot, Message} from "./style";
import { IPropsLoading } from '@/interface';

// Criando o componente
const Loading: React.FC<IPropsLoading> = ({ mensagem = null, dot_color = null, txt_color = null }) => {
    return (
        <Container>
            <Spinner>
                <Dot $dot_color={dot_color} />
                <Dot $dot_color={dot_color} />
                <Dot $dot_color={dot_color} />
            </Spinner>

            {!!mensagem && <Message $txt_color={txt_color}>{mensagem}</Message>}
        </Container>
    );
};

export default Loading;