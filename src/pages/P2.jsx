import {Card} from "../components/ui.jsx";
import fc from "../img/fc.png"

export default function P2() {
  return <div className="p-4">
    <Card
        name="Facundo"
        lastname="Cientofante"
        img={fc}
        profession="Desarrollador Web"
      />
  </div>;
}