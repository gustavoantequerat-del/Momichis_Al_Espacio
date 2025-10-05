import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [showGif, setShowGif] = useState(false); // Estado para controlar el GIF y los botones

  useEffect(() => {
    const buttons = document.querySelectorAll('.fade-in');
    buttons.forEach((btn, index) => {
      setTimeout(() => {
        btn.style.opacity = '1';
        btn.style.transform = 'translateY(0)';
      }, index * 200);
    });
    console.log('useEffect ejecutado, showGif:', showGif); // Depuración
  }, [showGif]);

  const handleGifStart = () => {
    console.log('Botón clicado, antes de setShowGif:', showGif);
    setShowGif(true); // Activa el GIF y muestra los botones
    console.log('Después de setShowGif:', true);
  };

  return (
    <div className="home">
      <h1 className="fade-in">Bienvenidos a mas allá de la órbita</h1>
      <p className="fade-in">Explora las maravillas de la Estación Espacial Internacional (ISS) y sus beneficios para la humanidad.</p>

      <div className="gif-container">
        {!showGif && (
          <button
            className="gif-start-button fade-in"
            onClick={handleGifStart}
            style={{ zIndex: 20 }}
          >
            COMENZAR
          </button>
        )}
        <img
          src={showGif ? '../assets/astrona.gif' : '../assets/astrona-static.png'}
          alt="Vista animada de la ISS con astronauta"
          className={`gif-image ${showGif ? 'gif-active' : ''}`}
        />
        {showGif && (
          <div className="navigation-buttons">
            <button className="nav-button fade-in" onClick={() => navigate('/cupola')}>
              Vista desde la Cúpula
            </button>
            <button className="nav-button fade-in" onClick={() => navigate('/microgravity')}>
              Ingravidez
            </button>
            <button className="nav-button fade-in" onClick={() => navigate('/benefits')}>
              Beneficios en la Tierra
            </button>
            <button className="nav-button fade-in" onClick={() => navigate('/Simulador')}>
              Simulador
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;