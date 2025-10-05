// src/components/microgravity/GameCanvas.jsx
import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { BLUEPRINTS } from "../../data/blueprints";

export default function GameCanvas({ action, onBlueprintCompleted, paused }) {
  const sceneRef = useRef(null);
  const engineRef = useRef(Matter.Engine.create());
  const worldRef = useRef(null);
  const renderRef = useRef(null);
  const constraintsRef = useRef([]);
  const completedSetRef = useRef(new Set());
  const onBlueprintRef = useRef(onBlueprintCompleted);

  const [config, setConfig] = useState({
    PART_SPRITES: {},
    PART_SCALES: {},
    PART_SIZES: {},
  });

  // Mantener referencia actualizada de la callback
  useEffect(() => {
    onBlueprintRef.current = onBlueprintCompleted;
  }, [onBlueprintCompleted]);

  // Cargar config de partes
  const loadPartsConfig = async () => {
    try {
      const res = await fetch("/config/partsConfig.js?" + Date.now());
      const text = await res.text();
      // eslint-disable-next-line no-eval
      eval(text);
      setConfig({
        PART_SPRITES: window.PART_SPRITES || {},
        PART_SCALES: window.PART_SCALES || {},
        PART_SIZES: window.PART_SIZES || {},
      });
    } catch (err) {
      console.error("Error cargando partsConfig:", err);
    }
  };

  useEffect(() => {
    loadPartsConfig();
  }, []);

  // Función para canonicalizar nombres / sinónimos
  const canonicalize = (raw) => {
    if (!raw) return "";
    const s = String(raw).toLowerCase().replace(/[^a-z0-9]/g, "");
    const map = {
      modulopunta: "modulopunta",
      modulocuerpo: "modulocuerpo",
      modulobase: "modulobase",
      modulosatelite: "modulosatelite",
      satelite: "modulosatelite",
      panelsolar: "modulopanelsolar",
      modulopanelsolar: "modulopanelsolar",
      panel: "modulopanelsolar",
      paneles: "modulopanelsolar",
      modulotanqueexterno: "modulotanqueexterno",
      tanqueexterno: "modulotanqueexterno",
      tanque: "modulotanqueexterno",
      booster: "booster",
      boosters: "booster",
    };
    return map[s] || s;
  };

  // Efecto principal: inicialización de Matter.js
  useEffect(() => {
    const { Engine, Render, Runner, World, Bodies, Mouse, MouseConstraint, Constraint } = Matter;
    const engine = engineRef.current;
    const width = 900;
    const height = 600;

    const render = Render.create({
      element: sceneRef.current,
      engine,
      options: {
        width,
        height,
        wireframes: false,
        background: "#0f172a",
        showConstraints: true,
      },
    });

    renderRef.current = render;
    worldRef.current = engine.world;
    engine.gravity.y = 0;
    engine.gravity.x = 0;

    const walls = [
      Bodies.rectangle(width / 2, 0, width, 10, { isStatic: true }),
      Bodies.rectangle(width / 2, height, width, 10, { isStatic: true }),
      Bodies.rectangle(0, height / 2, 10, height, { isStatic: true }),
      Bodies.rectangle(width, height / 2, 10, height, { isStatic: true }),
    ];
    World.add(engine.world, walls);

    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    World.add(engine.world, mouseConstraint);
    render.mouse = mouse;

    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);

    // Obtiene la componente conectada de una body
    const getComponentForBody = (startBody) => {
      const world = engine.world;
      const idToBody = {};
      world.bodies.forEach((b) => {
        if (!b.isStatic) idToBody[b.id] = b;
      });

      const adj = {};
      Object.keys(idToBody).forEach((id) => (adj[id] = new Set()));

      constraintsRef.current.forEach((c) => {
        const a = c.bodyA;
        const b = c.bodyB;
        if (!a || !b) return;
        if (idToBody[a.id] && idToBody[b.id]) {
          adj[a.id].add(b.id);
          adj[b.id].add(a.id);
        }
      });

      const startId = startBody.id;
      const visited = new Set([startId]);
      const q = [startId];
      while (q.length) {
        const cur = q.shift();
        adj[cur].forEach((nbr) => {
          if (!visited.has(nbr)) {
            visited.add(nbr);
            q.push(nbr);
          }
        });
      }

      return Array.from(visited).map((id) => idToBody[id]).filter(Boolean);
    };

    // Evalúa componente para ver si coincide con un blueprint
    const evaluateComponent = (startBody) => {
      try {
        const compBodies = getComponentForBody(startBody);
        if (!compBodies || compBodies.length === 0) return;

        const compParts = compBodies.map((b) => canonicalize(b.label || b.partKey || b.type || ""));
        const count = (arr) =>
          arr.reduce((acc, it) => {
            acc[it] = (acc[it] || 0) + 1;
            return acc;
          }, {});
        const have = count(compParts);

        for (const bp of BLUEPRINTS) {
          if (completedSetRef.current.has(bp.id)) continue;
          const required = bp.recipe.map((r) => canonicalize(r));
          const need = count(required);
          if (required.length !== compParts.length) continue;

          let match = true;
          for (const key of Object.keys(need)) {
            if (!have[key] || have[key] < need[key]) {
              match = false;
              break;
            }
          }

          if (match) {
            console.log("✅ Blueprint match:", bp.name, "component parts:", compParts);
            completedSetRef.current.add(bp.id);
            if (onBlueprintRef.current) {
              onBlueprintRef.current(bp);
            }
            break;
          }
        }
      } catch (err) {
        console.error("evaluateComponent error:", err);
      }
    };

    const DOCKING_DISTANCE = 135;
    const checkDocking = () => {
      if (paused) {
        // Si estamos en pausa, no generar nuevas conexiones
        return;
      }
      const bodies = engine.world.bodies.filter((b) => !b.isStatic);
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];

          const alreadyLinked = constraintsRef.current.some(
            (c) =>
              (c.bodyA === a && c.bodyB === b) ||
              (c.bodyA === b && c.bodyB === a)
          );
          if (alreadyLinked) continue;

          const dx = a.position.x - b.position.x;
          const dy = a.position.y - b.position.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < DOCKING_DISTANCE) {
            const constraint = Constraint.create({
              bodyA: a,
              bodyB: b,
              stiffness: 0.05,
              length: distance,
              render: {
                visible: true,
                strokeStyle: "#38bdf8",
                lineWidth: 2,
              },
            });
            Matter.World.add(engine.world, constraint);
            constraintsRef.current.push(constraint);
            evaluateComponent(a);
          }
        }
      }
    };

    const interval = setInterval(checkDocking, 700);
    return () => {
      clearInterval(interval);
      Render.stop(render);
      Runner.stop(runner);
      World.clear(engine.world);
      Engine.clear(engine);
      if (render.canvas && render.canvas.remove) render.canvas.remove();
      render.textures = {};
    };
  }, [config, paused]);

  // Efecto de pausar la simulación física (tiempo)
  useEffect(() => {
    const engine = engineRef.current;
    if (engine) {
      engine.timing.timeScale = paused ? 0 : 1;
    }
  }, [paused]);

  // Añadir piezas
  useEffect(() => {
    if (!action || !worldRef.current || !config.PART_SCALES) return;
    const { Bodies, World } = Matter;
    const world = worldRef.current;

    const rawType = typeof action === "string" ? action : action.id || action.type || action.name || "";
    const texture = config.PART_SPRITES[rawType] || config.PART_SPRITES[canonicalize(rawType)];
    const scale = config.PART_SCALES[rawType] || config.PART_SCALES[canonicalize(rawType)] || 0.25;
    const size = config.PART_SIZES[rawType] || config.PART_SIZES[canonicalize(rawType)] || { w: 256, h: 256 };

    const width = Math.max(8, size.w * scale);
    const height = Math.max(8, size.h * scale);
    const x = 450 + (Math.random() * 200 - 100);
    const y = 300 + (Math.random() * 200 - 100);

    const body = Bodies.rectangle(x, y, width, height, {
      restitution: 0.9,
      frictionAir: 0.02,
      label: rawType,
      render: {
        sprite: {
          texture: texture || "",
          xScale: width / (size.w || width),
          yScale: height / (size.h || height),
        },
      },
    });

    World.add(world, body);
  }, [action, config]);

  // Botón para limpiar
  const handleClearPieces = () => {
    const world = worldRef.current;
    if (!world) return;
    const dynamicBodies = world.bodies.filter((b) => !b.isStatic);
    Matter.World.remove(world, dynamicBodies);

    constraintsRef.current.forEach((c) => {
      Matter.World.remove(world, c);
    });
    constraintsRef.current = [];

    completedSetRef.current.clear();
    console.log("🧹 Todas las piezas y conexiones borradas");
  };

  return (
    <div className="relative w-full h-full">
      <div
        ref={sceneRef}
        className="flex justify-center items-center w-full h-full border border-slate-700 rounded-xl shadow-inner"
      />
      <button
          onClick={handleClearPieces}
          className="clear-button"
        >
          🗑️ Borrar piezas
        </button>
    </div>
  );
}
