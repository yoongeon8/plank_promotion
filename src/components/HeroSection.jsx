import styled from "styled-components";
import home from "../assets/home.png";
import logo from "../assets/logo.png";

const Section = styled.section`
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10%;
  background: #ffffff;

  @media (max-width: 768px) {
    padding: 0 6%;
  }
`;

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 80px;
  width: 100%;
  max-width: 1400px;

  @media (max-width: 1000px) {
    flex-direction: column;
    text-align: center;
    padding-top: 120px;
    padding-bottom: 80px;
    gap: 48px;
  }
`;

const Left = styled.div`
  flex: 1.2;
  min-width: 0;

  @media (max-width: 1000px) {
    width: 100%;
  }
`;

const Title = styled.h1`
  font-size: 50px;
  line-height: 1.2;
  margin-bottom: 24px;
  white-space: pre-line;

  span {
    color: #b7d54d;
  }

  @media (max-width: 768px) {
    font-size: 36px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

const Desc = styled.p`
  font-size: 20px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;

  @media (max-width: 1000px) {
    justify-content: center;
  }

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const SubButton = styled.button`
  padding: 18px 34px;
  background: #b7d54d;
  border-radius: 16px;
  font-size: 18px;
  font-weight: 600;
  color: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
  }

  @media (max-width: 480px) {
    width: 100%;
    font-size: 16px;
    padding: 14px 24px;
  }
`;

const Right = styled.div`
  flex: 1;
  min-width: 0;
`;

const Preview = styled.img`
  width: 100%;
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
`;

const LogoImage = styled.img`
  width: 250px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    width: 180px;
  }
`;

const HeroSection = () => {
  const scrollToTimeline = () => {
    const section = document.getElementById("timeline");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section>
      <Container>
        <Left>
          <Title>
            프로젝트 일정 관리의
            <br />
            새로운 방식,
            <br />
          </Title>
          <LogoImage src={logo} />
          <Desc>
            학생 팀플부터 기업 프로젝트까지.
            <br />
            일정, 피드백, 채팅, 알림을 하나로 관리하세요.
          </Desc>
          <ButtonGroup>
            <SubButton onClick={scrollToTimeline}>기능 살펴보기</SubButton>
          </ButtonGroup>
        </Left>
        <Right>
          <Preview src={home} />
        </Right>
      </Container>
    </Section>
  );
};

export default HeroSection;