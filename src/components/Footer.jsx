import styled from "styled-components";
import logo from "../assets/logo.png";

const Container = styled.footer`
  padding: 60px 10%;
  background: #ffffff;

  @media (max-width: 768px) {
    padding: 40px 6%;
  }
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
`;

const Logo = styled.img`
  width: 200px;

  @media (max-width: 480px) {
    width: 140px;
  }
`;

const Copy = styled.p`
  color: #888;

  @media (max-width: 480px) {
    font-size: 13px;
  }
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