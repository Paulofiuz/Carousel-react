import { Carousel } from "./components/Carousel/Carousel";
import type { Slide } from "./components/Carousel/types";

import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import img4 from "./assets/img4.jpg";

const slides: Slide[] = [
  { id: "1", src: img1, alt: "Imagem 1" },
  { id: "2", src: img2, alt: "Imagem 2" },
  { id: "3", src: img3, alt: "Imagem 3" },
  { id: "4", src: img4, alt: "Imagem 4" },
];

function App() {
  return <Carousel slides={slides} />;
}

export default App;
