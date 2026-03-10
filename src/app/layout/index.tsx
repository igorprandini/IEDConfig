import React from "react";
import { IPropsChildren } from "@/interface";
import { Container, Content, Viewer } from "./style";
import CustomTitlebar from "@/app/components/titlebar";
import Footer from "@/app/components/footer";

const Layout: React.FC<IPropsChildren> = ({ children }) => {
    return (
        <Container>
            <CustomTitlebar />
            <Content>
                <Viewer>
                    { children }
                </Viewer>
            </Content>
            <Footer />
        </Container>
    )
}

export default Layout;