import styled from "styled-components";
import logo from "../assets/logo.png";

const Container = styled.footer`
  padding: 60px 10%;
  background: #ffffff;
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: auto;

  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const Logo = styled.img`
  width: 200px;
`;

const Copy = styled.p`
  color: #888;
`;

const Footer = () => {
  return (
    <Container>
      <Inner>
        <Logo src={logo} />
        <Copy>© 2026 Plank. All Rights Reserved.</Copy>
      </Inner>
    </Container>
  );
};

export default Footer;