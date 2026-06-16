import styled from "styled-components";

const Section = styled.section`
  padding: 160px 10%;
  background: #ffffff;
`;

const Container = styled.div`
  max-width: 1300px;
  margin: auto;
`;

const SmallTitle = styled.p`
  color: #b7d54d;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 56px;
  line-height: 1.4;
  margin-bottom: 80px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  padding: 40px;
  border-radius: 28px;
  background: #f8f8f8;
`;

const Number = styled.h3`
  font-size: 64px;
  color: #b7d54d;
  margin-bottom: 20px;
`;

const CardTitle = styled.h4`
  font-size: 28px;
  margin-bottom: 20px;
`;

const Desc = styled.p`
  color: #666;
  line-height: 1.8;
  font-size: 18px;
`;

const AboutSection = () => {
  return (
    <Section>
      <Container>
        <SmallTitle>WHY PLANK?</SmallTitle>

        <Title>
          팀 프로젝트가
          <br />
          어려운 이유
        </Title>

        <Grid>
          <Card>
            <Number>01</Number>

            <CardTitle>흩어진 일정</CardTitle>

            <Desc>
              팀원마다 사용하는 메신저와 일정 관리 앱이 달라
              프로젝트 흐름을 한눈에 보기 어렵습니다.
            </Desc>
          </Card>

          <Card>
            <Number>02</Number>

            <CardTitle>소통 문제</CardTitle>

            <Desc>
              피드백과 진행 상황 공유가 제대로 되지 않아
              업무 누락과 일정 지연이 발생합니다.
            </Desc>
          </Card>

          <Card>
            <Number>03</Number>

            <CardTitle>마감 관리</CardTitle>

            <Desc>
              프로젝트 전체 일정과 팀별 마감을
              동시에 관리하기 어렵습니다.
            </Desc>
          </Card>
        </Grid>
      </Container>
    </Section>
  );
};

export default AboutSection;