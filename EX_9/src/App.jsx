import Container from "react-bootstrap/Container";

import AboutMe from "./9.1/AboutMe";
import HelloWorld from "./9.2/HelloWorld";
import Counter from "./9.3/Counter";
import SimpleCard from "./9.4/SimpleCard";
import SimpleWebsite from "./9.5/SimpleWebsite";

function App() {

  const cardData = {
    title: "React Bootstrap Card",
    description:
      "This card uses React Bootstrap.",
    imageUrl:
      "https://picsum.photos/500/300"
  };

  return (
    <Container className="mt-4">

      {/* Exercise 9.1 */}
      <AboutMe />

      {/* Exercise 9.2 */}
      <HelloWorld />

      {/* Exercise 9.3 */}
      <Counter />

      {/* Exercise 9.4 */}
      <h2 className="exercise-title">
        Exercise 9.4
      </h2>

      <SimpleCard item={cardData} />

      {/* Exercise 9.5 */}
      <SimpleWebsite />

    </Container>
  );
}

export default App;