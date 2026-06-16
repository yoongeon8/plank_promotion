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
  }
`;

const Left = styled.div`
  flex: 1.2;
  min-width: 600px;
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
    font-size: 48px;
  }
`;

const Desc = styled.p`
  font-size: 20px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 40px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;

  @media (max-width: 1000px) {
    justify-content: center;
  }
`;

const MainButton = styled.button`
  padding: 18px 34px;
  background: #b7d54d;
  border-radius: 16px;
  font-size: 18px;
  font-weight: 600;
  color: white;
  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
  }
`;

const SubButton = styled.button`
  padding: 18px 34px;
  //   background: white;
  background: #b7d54d;
  border-radius: 16px;
  font-size: 18px;
  font-weight: 600;
  color: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
`;

const Right = styled.div`
  flex: 1;
`;

const Preview = styled.img`
  width: 100%;
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
`;

const Image = styled.img`
  width: 250px;
  margin-bottom: 20px;
`;

const HeroSection = () => {
  const scrollToTimeline = () => {
    const section = document.getElementById("timeline");

    section?.scrollIntoView({
      behavior: "smooth",
    });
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
          <Image src={logo} />

          <Desc>
            학생 팀플부터 기업 프로젝트까지.
            <br />
            일정, 피드백, 채팅, 알림을 하나로 관리하세요.
          </Desc>

          <ButtonGroup>
            {/* <MainButton>서비스 시작하기</MainButton> */}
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
