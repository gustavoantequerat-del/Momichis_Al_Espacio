import { useEffect } from 'react';
import './CupolaView.css';

function CupolaView() {
  useEffect(() => {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, index * 200);
    });
  }, []);

  return (
    <div className="cupola-view">
      <h1 className="fade-in">Vista desde la Cúpula</h1>
      <p className="fade-in">La cúpula de la Estación Espacial Internacional, conocida como "la ventana al mundo", ofrece a las tripulaciones vistas espectaculares de la Tierra.</p>
      <div className="image-container fade-in">
        <div className="image-overlay"></div>
        <img src="https://via.placeholder.com/400x200?text=Cupola+View" alt="Vista desde la cúpula" />
      </div>
      <button className="fade-in" onClick={() => alert('Explorando la cúpula...')}>
        Explorar Vista
      </button>
    </div>
  );
}

export default CupolaView;