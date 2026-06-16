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

const Container = styled.div`
  max-width: 1200px;
  margin: auto;
`;

const SmallTitle = styled.p`
  color: #b7d54d;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 52px;
  line-height: 1.4;
  margin-bottom: 40px;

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
  line-height: 2;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const FeatureSection = () => {
  return (
    <Section>
      <Container>
        <SmallTitle>WHAT PLANK?</SmallTitle>
        <Title>
          복잡한 프로젝트 관리,
          <br />
          더 쉽고 직관적으로
        </Title>
        <Desc>
          Plank는 Plan(계획) + Link(연결)의 합성어로, 흩어진 일정과 팀원을 하나의 흐름으로 연결합니다.
          <br />
          학생, 동아리, 스타트업, 기업 팀이
          프로젝트를 더 효율적으로 진행할 수 있도록 도와주는
          협업 중심 일정 관리 플랫폼입니다.
          <br /><br />
          팀 일정 관리부터 채팅, 피드백, 자동 알림까지
          모든 협업 기능을 하나의 서비스 안에서 제공합니다.
        </Desc>
      </Container>
    </Section>
  );
};

export default FeatureSection;