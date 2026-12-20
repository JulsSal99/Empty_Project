import Messaggio from "./components/Messaggio";
import Cube3D from "./components/Cube3D";

export default function App() {
  return (
    <div className="container py-4">
      <div className="pwa-install">
        <button className="pwa-install__button" type="button" data-pwa-install>
          Installa come PWA
        </button>
        <p className="pwa-install__status" data-pwa-install-status aria-live="polite"></p>
      </div>
      <h3>Test di Animazione</h3>
      <Messaggio testo="Se lo vedi, React sta andato" />
      <Cube3D />
    </div>
  );
}
