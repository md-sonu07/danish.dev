import { useEffect, useMemo, useRef, useState } from "react";
import { defaultThemeState, themePresets } from "../../data/portfolioData";
import { clamp, hslStr, nodeToXY, normHue } from "../../hooks/useThemeController";

const DIAL_TICK_COUNT = 20;

export default function ThemeController({ ui, setUi, colors, onReset }) {
  const [open, setOpen] = useState(false);
  const [hintHidden, setHintHidden] = useState(false);
  const [presetIdx, setPresetIdx] = useState(7);

  const rootRef = useRef(null);
  const fieldWrapRef = useRef(null);
  const canvasRef = useRef(null);
  const dialRef = useRef(null);

  const dragStateRef = useRef({ activeNode: -1, origin: null, startNodes: null });
  const draggingDialRef = useRef(false);

  // Close on outside click or Escape
  useEffect(() => {
    const onClick = (e) => {
      if (open && rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Draw crisp Retina high-DPI dotted spectrum field + soft bloom
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.max(214, Math.round((rect.width || 252) * dpr));
    const ch = Math.max(184, Math.round((rect.height || 216) * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    ctx.clearRect(0, 0, cw, ch);

    const p0 = nodeToXY(ui.nodes[0]);
    const g0 = ctx.createRadialGradient(
      (p0.x / 100) * cw,
      (p0.y / 100) * ch,
      6,
      (p0.x / 100) * cw,
      (p0.y / 100) * ch,
      cw * 0.56
    );
    g0.addColorStop(0, hslStr(ui.nodes[0].h, 76, 70, 0.28));
    g0.addColorStop(1, "transparent");
    ctx.fillStyle = g0;
    ctx.fillRect(0, 0, cw, ch);

    if (ui.dotCount >= 2) {
      const p1 = nodeToXY(ui.nodes[1]);
      const g1 = ctx.createRadialGradient(
        (p1.x / 100) * cw,
        (p1.y / 100) * ch,
        6,
        (p1.x / 100) * cw,
        (p1.y / 100) * ch,
        cw * 0.46
      );
      g1.addColorStop(0, hslStr(ui.nodes[1].h, 76, 70, 0.24));
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, cw, ch);
    }

    const cols = 19;
    const rows = 15;
    const padX = 14 * dpr;
    const padY = 12 * dpr;
    const stepX = (cw - padX * 2) / (cols - 1);
    const stepY = (ch - padY * 2) / (rows - 1);
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const hue = (c / (cols - 1)) * 340;
        const t = r / (rows - 1);
        const sat = Math.round(82 - t * 44);
        const lig = Math.round(56 + t * 20);
        const dx = ((padX + c * stepX) / cw) * 100;
        const dy = ((padY + r * stepY) / ch) * 100;
        const dist0 = Math.hypot(dx - p0.x, dy - p0.y);
        const rad = (1.55 + (dist0 < 12 ? (1 - dist0 / 12) * 0.75 : 0)) * dpr;
        ctx.fillStyle = `hsl(${hue} ${sat}% ${lig}% / ${0.86 - t * 0.3})`;
        ctx.beginPath();
        ctx.arc(padX + c * stepX, padY + r * stepY, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [open, ui.nodes, ui.dotCount]);

  // Precompute dial tick positions
  const dialTicks = useMemo(() => {
    return Array.from({ length: DIAL_TICK_COUNT }, (_, i) => {
      const angleDeg = 135 + (i / (DIAL_TICK_COUNT - 1)) * 270;
      const rad = (angleDeg * Math.PI) / 180;
      return {
        cx: (29 + Math.cos(rad) * 26).toFixed(2),
        cy: (29 + Math.sin(rad) * 26).toFixed(2),
      };
    });
  }, []);

  // Compute wavy slider SVG paths
  const waveData = useMemo(() => {
    const norm = (ui.intensity - 15) / 85;
    const thumbX = norm * 132 + 9;
    const amp = 1.6 + norm * 7.8;
    const freq = 0.115 + norm * 0.085;
    let fullD = "";
    let activeD = "";
    for (let x = 2; x <= 148; x += 2.5) {
      const y = 15 + Math.sin(x * freq) * amp;
      fullD += `${x === 2 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
      if (x <= thumbX) activeD += `${activeD === "" ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    return { fullD: fullD.trim(), activeD: activeD.trim(), thumbPct: (thumbX / 150) * 100 };
  }, [ui.intensity]);

  const pts = ui.nodes.map(nodeToXY);
  let linksD = "";
  if (ui.dotCount >= 2) linksD += `M${pts[0].x} ${pts[0].y} L${pts[1].x} ${pts[1].y} `;
  if (ui.dotCount >= 3) linksD += `M${pts[0].x} ${pts[0].y} L${pts[2].x} ${pts[2].y}`;

  const grainNorm = clamp(ui.grain, 0, 100) / 100;
  const dialDeg = -135 + grainNorm * 270;
  const activeTicks = Math.round(grainNorm * DIAL_TICK_COUNT);
  const handleColors = [colors.c0, colors.c1, colors.c2];

  const pointerToNode = (e) => {
    const rect = fieldWrapRef.current.getBoundingClientRect();
    const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    return { h: Math.round(nx * 340), s: clamp(1 - ny * 0.78, 0.22, 0.96) };
  };

  const handleFieldPointerDown = (e) => {
    const handleBtn = e.target.closest(".ob-handle");
    const activeNode = handleBtn ? Number(handleBtn.dataset.node) : 0;
    const origin = pointerToNode(e);
    const startNodes = ui.nodes.map((n) => ({ ...n }));
    dragStateRef.current = { activeNode, origin, startNodes };

    if (!handleBtn) {
      const dh = origin.h - startNodes[0].h;
      setUi((prev) => ({
        ...prev,
        nodes: startNodes.map((n, i) => ({
          h: normHue(n.h + dh),
          s: i === 0 ? origin.s : n.s,
        })),
      }));
    }
    fieldWrapRef.current.setPointerCapture(e.pointerId);
  };

  const handleFieldPointerMove = (e) => {
    const { activeNode, origin, startNodes } = dragStateRef.current;
    if (activeNode === -1 || !origin) return;
    const curr = pointerToNode(e);
    if (activeNode === 0) {
      const dh = curr.h - origin.h;
      const ds = curr.s - origin.s;
      setUi((prev) => ({
        ...prev,
        nodes: startNodes.map((n, i) => ({
          h: normHue(n.h + dh),
          s: clamp(n.s + (i === 0 ? ds : ds * 0.6), 0.22, 0.96),
        })),
      }));
    } else {
      setUi((prev) => {
        const nextNodes = prev.nodes.map((n) => ({ ...n }));
        nextNodes[activeNode] = curr;
        return { ...prev, nodes: nextNodes };
      });
    }
  };

  const stopFieldDrag = () => {
    dragStateRef.current.activeNode = -1;
  };

  const applyPreset = (idx) => {
    const nextIdx = (idx + themePresets.length) % themePresets.length;
    setPresetIdx(nextIdx);
    const p = themePresets[nextIdx];
    setUi((prev) => {
      const dh = p.h - prev.nodes[0].h;
      return {
        ...prev,
        nodes: prev.nodes.map((n, i) => ({
          h: normHue(i === 0 ? p.h : n.h + dh),
          s: i === 0 ? p.s : n.s,
        })),
      };
    });
  };

  const setGrainFromAngle = (e) => {
    const rect = dialRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let deg = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
    if (deg > 180) deg -= 360;
    const clampedDeg = clamp(deg, -135, 135);
    const nextGrain = Math.round(((clampedDeg + 135) / 270) * 100);
    setUi((prev) => ({ ...prev, grain: nextGrain }));
  };

  const handleDialWheel = (e) => {
    e.preventDefault();
    setUi((prev) => ({
      ...prev,
      grain: clamp(prev.grain + (e.deltaY < 0 ? 4 : -4), 0, 100),
    }));
  };

  return (
    <aside className="ui-ctrl" ref={rootRef} aria-label="Theme and grain controller">
      <div className="ob-panel" id="uiPanel" hidden={!open}>
        {/* Minimal icon-only mode buttons */}
        <div className="ob-modes" role="group" aria-label="Surface mode">
          <button
            type="button"
            className="ob-mode-btn"
            aria-label="Auto mode"
            title="Auto"
            aria-pressed={ui.mode === "auto"}
            onClick={() => setUi((prev) => ({ ...prev, mode: "auto" }))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" />
              <path d="M19 16v4M17 18h4" />
            </svg>
          </button>
          <button
            type="button"
            className="ob-mode-btn"
            aria-label="Light mode"
            title="Light"
            aria-pressed={ui.mode === "light"}
            onClick={() => setUi((prev) => ({ ...prev, mode: "light" }))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <button
            type="button"
            className="ob-mode-btn"
            aria-label="Dark mode"
            title="Dark"
            aria-pressed={ui.mode === "dark"}
            onClick={() => setUi((prev) => ({ ...prev, mode: "dark" }))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
            </svg>
          </button>
        </div>

        {/* 2D Draggable Dotted Color Field */}
        <div
          className="ob-field-wrap"
          ref={fieldWrapRef}
          aria-label="Drag dots to blend accent colors"
          onPointerDown={handleFieldPointerDown}
          onPointerMove={handleFieldPointerMove}
          onPointerUp={stopFieldDrag}
          onPointerCancel={stopFieldDrag}
        >
          <canvas ref={canvasRef} className="ob-field-canvas" width="214" height="184" />
          <svg className="ob-links-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={linksD.trim()} fill="none" stroke="rgba(255,255,255,0.78)" strokeWidth="0.9" strokeDasharray="2 2" />
          </svg>
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              className={i === 0 ? "ob-handle is-main" : "ob-handle is-sub"}
              data-node={i}
              hidden={i >= ui.dotCount}
              aria-label={i === 0 ? "Primary color handle" : `Harmony color handle ${i + 1}`}
              style={{
                left: `${pts[i].x}%`,
                top: `${pts[i].y}%`,
                background: handleColors[i],
              }}
            />
          ))}
        </div>

        {/* Add/remove harmony dots (1–3) */}
        <div className="ob-count-row">
          <button
            type="button"
            className="ob-count-btn"
            aria-label="Remove color"
            disabled={ui.dotCount <= 1}
            onClick={() => setUi((prev) => ({ ...prev, dotCount: Math.max(1, prev.dotCount - 1) }))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14" />
            </svg>
          </button>
          <span className="ob-count-label">{ui.dotCount === 1 ? "1 color" : `${ui.dotCount} colors`}</span>
          <button
            type="button"
            className="ob-count-btn"
            aria-label="Add harmony color"
            disabled={ui.dotCount >= 3}
            onClick={() => setUi((prev) => ({ ...prev, dotCount: Math.min(3, prev.dotCount + 1) }))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>

        {/* Preset hue dots */}
        <div className="ob-presets-row">
          <button type="button" className="ob-arrow-btn" aria-label="Previous preset" onClick={() => applyPreset(presetIdx - 1)}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="ob-dots" role="group" aria-label="Color presets">
            {themePresets.map((p, i) => (
              <button
                key={p.name}
                type="button"
                className={Math.abs(normHue(p.h - ui.nodes[0].h)) < 16 ? "ob-preset is-active" : "ob-preset"}
                aria-label={`${p.name} preset`}
                title={p.name}
                style={{ background: p.hex }}
                onClick={() => applyPreset(i)}
              />
            ))}
          </div>
          <button type="button" className="ob-arrow-btn" aria-label="Next preset" onClick={() => applyPreset(presetIdx + 1)}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Recessed capsule wavy intensity slider + 360° dotted rotary grain wheel */}
        <div className="ob-bottom-row">
          <div className="ob-wave-wrap">
            <svg className="ob-wave-svg" viewBox="0 0 150 30" preserveAspectRatio="none" aria-hidden="true">
              <path d={waveData.fullD} fill="none" stroke="rgba(120,126,154,0.38)" strokeWidth="2.5" strokeLinecap="round" />
              <path d={waveData.activeD} fill="none" stroke={colors.c0} strokeWidth="2.8" strokeLinecap="round" />
            </svg>
            <span className="ob-wave-thumb" style={{ left: `${waveData.thumbPct}%` }} aria-hidden="true" />
            <input
              type="range"
              className="ob-wave-input"
              min="15"
              max="100"
              value={ui.intensity}
              aria-label="Color intensity"
              onChange={(e) => setUi((prev) => ({ ...prev, intensity: Number(e.target.value) }))}
            />
          </div>

          <button
            type="button"
            className="ob-dial"
            ref={dialRef}
            aria-label="Rotate grain wheel"
            title="Spin wheel or scroll for matte grain · Double-click to reset"
            onPointerDown={(e) => {
              draggingDialRef.current = true;
              dialRef.current.setPointerCapture(e.pointerId);
              setGrainFromAngle(e);
            }}
            onPointerMove={(e) => {
              if (draggingDialRef.current) setGrainFromAngle(e);
            }}
            onPointerUp={() => { draggingDialRef.current = false; }}
            onPointerCancel={() => { draggingDialRef.current = false; }}
            onWheel={handleDialWheel}
            onDoubleClick={() => setUi((prev) => ({ ...prev, grain: defaultThemeState.grain }))}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowRight") {
                e.preventDefault();
                setUi((prev) => ({ ...prev, grain: clamp(prev.grain + 5, 0, 100) }));
              }
              if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
                e.preventDefault();
                setUi((prev) => ({ ...prev, grain: clamp(prev.grain - 5, 0, 100) }));
              }
            }}
          >
            <svg className="ob-dial-svg" viewBox="0 0 58 58" aria-hidden="true">
              {dialTicks.map((t, i) => (
                <circle
                  key={i}
                  cx={t.cx}
                  cy={t.cy}
                  r={i < activeTicks ? "1.55" : "1.25"}
                  fill={i < activeTicks ? colors.c0 : "rgba(130,136,162,0.34)"}
                />
              ))}
            </svg>
            <span
              className="ob-dial-knob"
              style={{ transform: `rotate(${dialDeg.toFixed(1)}deg)` }}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="ob-meta-foot">
          <span>
            Intensity {ui.intensity}% &middot; Grain {Math.round(ui.grain)}%
          </span>
          <button type="button" className="ob-reset-link" onClick={onReset}>
            Reset
          </button>
        </div>
      </div>

      <div className="ui-ctrl-toggle-wrap">
        <div className={hintHidden ? "try-hint is-hidden" : "try-hint"} aria-hidden="true">
          <span className="try-hint-text">Try it out!</span>
          <svg
            className="try-hint-arrow"
            viewBox="0 0 64 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 10C22 4 44 10 56 32" />
            <path d="M47 30l9 5 2-10" />
          </svg>
        </div>
        <button
          type="button"
          className="ui-ctrl-toggle"
          aria-expanded={open}
          aria-controls="uiPanel"
          onClick={() => {
            const next = !open;
            setOpen(next);
            if (next) setHintHidden(true);
          }}
        >
          <span className="ui-ctrl-dots" aria-hidden="true">
            <i style={{ background: colors.c0 }} />
            <i style={{ background: ui.dotCount >= 2 ? colors.c1 : colors.f0 }} />
          </span>
          <span>Theme</span>
        </button>
      </div>
    </aside>
  );
}
