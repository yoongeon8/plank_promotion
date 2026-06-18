import styled from "styled-components";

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

const Box = styled.div`
  max-width: 1200px;
  margin: auto;
  background: #b7d54d;
  border-radius: 40px;
  padding: 100px 80px;
  text-align: center;
  color: white;

  @media (max-width: 768px) {
    padding: 60px 40px;
    border-radius: 28px;
  }

  @media (max-width: 480px) {
    padding: 48px 24px;
    border-radius: 20px;
  }
`;

const Title = styled.h2`
  font-size: 56px;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    font-size: 36px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

const Desc = styled.p`
  font-size: 22px;
  line-height: 1.8;
  margin-bottom: 50px;

  @media (max-width: 768px) {
    font-size: 17px;
    margin-bottom: 36px;
  }
`;

const Button = styled.button`
  padding: 22px 44px;
  border-radius: 18px;
  background: white;
  color: #b7d54d;
  font-size: 20px;
  font-weight: 700;
  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
  }

  @media (max-width: 480px) {
    width: 100%;
    font-size: 16px;
    padding: 16px 24px;
  }
`;

const CTASection = () => {
  return (
    <Section>
      <Box>
        <Title>
          팀 프로젝트,
          <br />
          이제 더 체계적으로
        </Title>
        <Desc>
          Plank와 함께 일정 관리부터 협업까지
          하나의 플랫폼에서 해결하세요.
        </Desc>
        <Button onClick={() => window.open("https://plank-web.vercel.app", "_blank")}>
          지금 시작하기
        </Button>
      </Box> 
    </Section>
  );
};

export default CTASection;