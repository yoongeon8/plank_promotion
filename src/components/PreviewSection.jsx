import styled from "styled-components";
import login from "../assets/login.png";
import home from "../assets/home.png";
import schedule from "../assets/schedule.png";
import project from "../assets/project.png";

const Section = styled.section`
  padding: 140px 10%;
  background: #ffffff;

  @media (max-width: 768px) {
    padding: 80px 6%;
  }

  @media (max-width: 480px) {
    padding: 60px 5%;
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: auto;
`;

const Top = styled.div`
  text-align: center;
  margin-bottom: 80px;

  @media (max-width: 768px) {
    margin-bottom: 48px;
  }
`;

const SmallTitle = styled.p`
  color: #b7d54d;
  font-weight: 700;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 56px;

  @media (max-width: 768px) {
    font-size: 36px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;

  @media (max-width: 480px) {
    gap: 30px;
  }
`;

const Image = styled.img`
  width: 100%;
  border-radius: 30px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);

  @media (max-width: 480px) {
    border-radius: 16px;
  }
`;

const PreviewSection = () => {
  return (
    <Section>
      <Container>
        <Top>
          <SmallTitle>UI PREVIEW</SmallTitle>
          <Title>직관적인 인터페이스</Title>
        </Top>
        <ImageGrid>
          <Image src={login} />
          <Image src={schedule} />
          <Image src={home} />
          <Image src={project} />
        </ImageGrid>
      </Container>
    </Section>
  );
};

export default PreviewSection;