import { useEffect, useState } from "react";
import "./Benefits.css";

function Benefits() {
  const [visibleIds, setVisibleIds] = useState([]); // ids que ya se mostraron (stagger)
  const [expandedIds, setExpandedIds] = useState([]); // ids expandidos

  const sections = [
    {
      id: "medicos",
      title: "🌍 Avances Médicos",
      short:
        "La investigación en microgravedad revela cómo el cuerpo se adapta sin gravedad, ayudando a desarrollar tratamientos para enfermedades musculares y óseas.",
      long: `En microgravedad, los músculos y huesos pierden masa rápidamente, 
      lo que permite estudiar condiciones como la sarcopenia y la osteoporosis. 
      Gracias a estos estudios, se desarrollan terapias regenerativas, ejercicios de resistencia 
      y suplementos que hoy benefician a personas en la Tierra.`,
      color: "#00bfff",
    },
    {
      id: "clima",
      title: "☁️ Monitoreo Climático",
      short:
        "La Estación Espacial Internacional observa el clima terrestre, los océanos y los desastres naturales para proteger nuestro planeta.",
      long: `Desde la órbita, los instrumentos de la EEI detectan el derretimiento de glaciares, 
      incendios, huracanes y contaminación. Estos datos permiten crear modelos más precisos para 
      predecir el clima, diseñar ciudades sostenibles y responder ante emergencias.`,
      color: "#00ffcc",
    },
    {
      id: "tecnologia",
      title: "⚙️ Innovaciones Tecnológicas",
      short:
        "Resolver los retos del espacio genera avances tecnológicos que mejoran la vida diaria en la Tierra.",
      long: `La investigación espacial ha inspirado el desarrollo de materiales resistentes, 
      sistemas de purificación de agua, paneles solares de alta eficiencia y cirugía robótica. 
      Estos avances mejoran la medicina, el transporte, la energía y la exploración terrestre.`,
      color: "#facc15",
    },
    {
      id: "musculo",
      title: "💪 Regeneración Muscular",
      short:
        "En el espacio se estudia cómo las células musculares se regeneran y se adaptan sin gravedad.",
      long: `Los estudios con chips de tejido muscular ayudan a comprender cómo combatir la 
      atrofia causada por la falta de uso o el envejecimiento. Esta investigación abre caminos 
      hacia terapias celulares y medicina regenerativa en la Tierra.`,
      color: "#ff80bf",
    },
    {
      id: "hueso",
      title: "🦴 Salud Ósea",
      short:
        "La pérdida de densidad ósea en astronautas es clave para entender la osteoporosis.",
      long: `Los astronautas pueden perder hasta un 2% de masa ósea al mes. 
      En la EEI se prueban fármacos y ejercicios que fortalecen los huesos, 
      ayudando también a pacientes con enfermedades degenerativas en la Tierra.`,
      color: "#ffcc00",
    },
    {
      id: "celular",
      title: "🧫 Investigación Celular",
      short:
        "Las células se comportan de forma diferente en microgravedad, revelando secretos del cuerpo humano.",
      long: `En el espacio, las células crecen tridimensionalmente, 
      simulando mejor los tejidos humanos. Estos estudios permiten avances 
      en biofabricación, medicina regenerativa y comprensión del envejecimiento.`,
      color: "#66ff99",
    },
    {
      id: "telemedicina",
      title: "🩺 Aplicaciones Médicas en la Tierra",
      short:
        "La telemedicina y los sistemas de monitorización inspirados en la EEI mejoran la atención sanitaria.",
      long: `Los sistemas creados para controlar la salud de astronautas ahora permiten monitoreo remoto 
      de pacientes en zonas aisladas, mejorando diagnósticos y acceso a tratamientos.`,
      color: "#33ccff",
    },
  ];

  // aparecer en cascada pero gestionado por React (no manipulamos el DOM)
  useEffect(() => {
    sections.forEach((s, i) => {
      setTimeout(() => {
        setVisibleIds((prev) => {
          if (prev.includes(s.id)) return prev;
          return [...prev, s.id];
        });
      }, i * 120); // stagger 120ms
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // solo al montar

  const toggleCard = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="benefits-page">
      <h1 className="benefits-title">🌌 Beneficios e Investigaciones Espaciales</h1>
      <p className="benefits-intro">
        Las misiones espaciales y los estudios en microgravedad no solo amplían el conocimiento
        del universo, sino que transforman la salud, la tecnología y el futuro sostenible de la humanidad.
      </p>

      <div className="cards-container">
        {sections.map((item) => {
          const isVisible = visibleIds.includes(item.id);
          const isExpanded = expandedIds.includes(item.id);
          return (
            <article
              key={item.id}
              className={`benefit-card ${isVisible ? "visible" : ""} ${
                isExpanded ? "expanded" : ""
              }`}
              style={{ borderColor: item.color, boxShadow: `0 0 25px ${item.color}40` }}
            >
              <h3 style={{ color: item.color }}>{item.title}</h3>
              <p className="card-short">{item.short}</p>

              <div className={`expandable-content ${isExpanded ? "open" : ""}`}>
                <p className="expanded-text">{item.long}</p>
              </div>

              <button
                className="learn-more"
                style={{ backgroundColor: item.color }}
                onClick={() => toggleCard(item.id)}
                aria-expanded={isExpanded}
                aria-controls={`content-${item.id}`}
              >
                {isExpanded ? "Ver menos ▲" : "Leer más ▼"}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default Benefits;
