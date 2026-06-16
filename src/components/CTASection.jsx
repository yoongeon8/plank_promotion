import styled from "styled-components";

const Section = styled.section`
  padding: 140px 10%;
  background: #ffffff;
`;

const Box = styled.div`
  max-width: 1200px;
  margin: auto;
  background: #b7d54d;
  border-radius: 40px;
  padding: 100px 80px;
  text-align: center;
  color: white;
`;

const Title = styled.h2`
  font-size: 56px;
  margin-bottom: 30px;
`;

const Desc = styled.p`
  font-size: 22px;
  line-height: 1.8;
  margin-bottom: 50px;
`;

const Button = styled.button`
  padding: 22px 44px;
  border-radius: 18px;
  background: white;
  color: #b7d54d;
  font-size: 20px;
  font-weight: 700;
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

        <Button>지금 시작하기</Button>
      </Box>
    </Section>
  );
};

export default CTASection;