import { Seo } from "../components/Seo";
import MyImage from "../components/about/MyImage";
import AboutContent from "../components/about/AboutContent";
import { Container } from "../components/common";

export default function AboutMe() {
  return (
    <div>
      <Seo
        title="About | Ammiel Yawson"
        description="About Ammiel Yawson, a software engineer in Accra building web products since 2018."
        path="/about"
      />

      <Container style={{ minHeight: "100vh" }}>
        <MyImage />
        <AboutContent />
      </Container>
    </div>
  );
}
