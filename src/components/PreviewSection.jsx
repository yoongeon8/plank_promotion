import styled from "styled-components";
import login from "../assets/login.png";
import home from "../assets/home.png";
import schedule from "../assets/schedule.png";
import project from "../assets/project.png";

const Section = styled.section`
  padding: 140px 10%;
  background: #ffffff;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: auto;
`;

const Top = styled.div`
  text-align: center;
  margin-bottom: 80px;
`;

const SmallTitle = styled.p`
  color: #b7d54d;
  font-weight: 700;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 56px;
`;

const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;
`;

const Image = styled.img`
  width: 100%;
  border-radius: 30px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.08);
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
          <p>예시 이미지입니다.</p>
        </ImageGrid>
      </Container>
    </Section>
  );
};

export default PreviewSection;