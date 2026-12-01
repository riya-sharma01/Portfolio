import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import { Skills, Experience, Achievements, About, Contact, Footer } from "./components/Sections.jsx";
export default function App() {
  return <><Nav /><main><Hero /><Projects /><Skills /><Experience /><Achievements /><About /><Contact /></main><Footer /></>;
}
