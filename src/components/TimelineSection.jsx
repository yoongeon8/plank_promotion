import styled from "styled-components";
import logo from "../assets/logo.png";

const Section = styled.section`
  padding: 140px 10%;
  background: #f8f9fa;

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

const Title = styled.h2`
  font-size: 52px;
  margin-bottom: 80px;

  @media (max-width: 768px) {
    font-size: 36px;
    margin-bottom: 48px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

const Logo = styled.img`
  height: 1em;
  width: auto;
  vertical-align: middle;
  margin: 0 6px 4px 0;
`;

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 20px;
  padding: 32px 40px;
  display: flex;
  align-items: center;
  gap: 40px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    padding: 28px 24px;
  }
`;

const Left = styled.div`
  width: 240px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const ItemTitle = styled.h3`
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 8px;

  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

const SubLabel = styled.span`
  font-size: 14px;
  color: #aaa;
  font-weight: 400;
`;

const Tags = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 10px;
  flex-wrap: wrap;
`;

const Tag = styled.span`
  background: #eef6d6;
  color: #6a9a1f;
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 999px;
`;

const Divider = styled.div`
  width: 1px;
  height: 60px;
  background: #eeeeee;

  @media (max-width: 768px) {
    width: 100%;
    height: 1px;
  }
`;

const Desc = styled.p`
  color: #555;
  line-height: 1.8;
  font-size: 17px;
  flex: 1;

  @media (max-width: 480px) {
    font-size: 15px;
  }
`;

const TimelineSection = () => {
  const items = [
    {
      title: "프로젝트 생성",
      sub: "Create",
      tags: ["목표 설정", "일정"],
      desc: "팀 프로젝트를 만들고 전체 일정과 목표를 설정합니다.",
    },
    {
      title: "팀 구성 및 역할 분배",
      sub: "Team",
      tags: ["역할", "배정"],
      desc: "기획, 디자인, 개발 등 팀별 역할을 나누고 일정을 배정합니다.",
    },
    {
      title: "실시간 협업",
      sub: "Collaborate",
      tags: ["채팅", "피드백"],
      desc: "채팅과 피드백 기능으로 빠르게 소통하고 진행 상황을 공유합니다.",
    },
    {
      title: "자동 알림",
      sub: "Notify",
      tags: ["마감", "알림"],
      desc: "중요한 마감 일정과 프로젝트 상태를 자동으로 안내합니다.",
    },
  ];

  return (
    <Section id="timeline">
      <Container>
        <Title>
          <Logo src={logo} />와 함께하는 협업 흐름
        </Title>
        <Timeline>
          {items.map((item, i) => (
            <Card key={i}>
              <Left>
                <ItemTitle>
                  {item.title} <SubLabel>{item.sub}</SubLabel>
                </ItemTitle>
                <Tags>
                  {item.tags.map((tag, j) => (
                    <Tag key={j}>{tag}</Tag>
                  ))}
                </Tags>
              </Left>
              <Divider />
              <Desc>{item.desc}</Desc>
            </Card>
          ))}
        </Timeline>
      </Container>
    </Section>
  );
};

export default TimelineSection;