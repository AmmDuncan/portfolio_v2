import { Seo } from "../components/Seo";
import Projects from "../components/projects/Projects";

export default function ProjectsPage() {
  return (
    <div>
      <Seo
        title="Projects | Ammiel Yawson"
        description="Products Ammiel Yawson has built, from security platforms to online stores for social sellers in Ghana."
        path="/projects"
      />

      <Projects />
    </div>
  );
}
