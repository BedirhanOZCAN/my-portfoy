import { useEffect, useRef, useState } from "react";
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from "three";
import { useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";

type VeriBulutuProps = { className?: string };
type Nokta = { x: number; y: number; z: number; kume: number };

const mulberry32 = (tohum: number) => () => {
  let deger = tohum += 0x6d2b79f5;
  deger = Math.imul(deger ^ (deger >>> 15), deger | 1);
  deger ^= deger + Math.imul(deger ^ (deger >>> 7), deger | 61);
  return ((deger ^ (deger >>> 14)) >>> 0) / 4294967296;
};

const renkAl = (anahtar: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(anahtar).trim();
const renkDegeri = (cssRenk: string) => new Color(cssRenk);
const kapsayiciSiniflari = "pointer-events-none";
const svgSiniflari = "absolute inset-0 size-full";
const canvasSiniflari = "absolute inset-0 size-full";
const yedekVurguSiniflari = "fill-vurgu";
const yedekSolukSiniflari = "fill-metin-soluk";
const yedekRenkSiniflari: Record<"vurgu" | "soluk", string> = {
  vurgu: yedekVurguSiniflari,
  soluk: yedekSolukSiniflari,
};

function webglDestekleniyor(): boolean {
  if (typeof document === "undefined") {
    return false;
  }

  const canvas = document.createElement("canvas");
  return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
}

function veriUret(adet: number): Nokta[] {
  const rastgele = mulberry32(24591);
  const merkezler = [
    { x: -0.9, y: 0.45, z: 0, kume: 0 },
    { x: 0.8, y: 0.55, z: -0.1, kume: 1 },
    { x: 0, y: -0.7, z: 0.2, kume: 2 },
  ];

  return Array.from({ length: adet }, (_, index) => {
    const merkez = merkezler[index % merkezler.length];
    const gauss = () =>
      Math.sqrt(-2 * Math.log(Math.max(rastgele(), 1e-8))) *
      Math.cos(2 * Math.PI * rastgele()) *
      0.28;

    return {
      x: merkez.x + gauss(),
      y: merkez.y + gauss(),
      z: merkez.z + gauss(),
      kume: merkez.kume,
    };
  });
}

const yedekNoktalari = veriUret(40);

export default function VeriBulutu({ className }: VeriBulutuProps) {
  const kapsayiciRef = useRef<HTMLDivElement>(null);
  const [webglVar] = useState(webglDestekleniyor);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!webglVar) {
      return;
    }

    const kapsayici = kapsayiciRef.current;
    if (!kapsayici) {
      return;
    }

    const metinRengi = renkAl("--renk-metin");
    const solukRenk = renkAl("--renk-metin-soluk");
    const vurguRengi = renkAl("--renk-vurgu");
    const kenarlikRengi = renkAl("--renk-kenarlik");
    let renderer: WebGLRenderer;

    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const scene = new Scene();
    const camera = new PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 4.6;
    const group = new Group();
    group.rotation.set(0.35, -0.6, 0);
    scene.add(group);

    const points = veriUret(
      kapsayici.getBoundingClientRect().width >= 640 ? 900 : 450,
    );
    const positions = new Float32Array(points.length * 3);
    const colors = new Float32Array(points.length * 3);
    const palette = [vurguRengi, metinRengi, solukRenk].map(renkDegeri);

    points.forEach((point, index) => {
      positions.set([point.x, point.y, point.z], index * 3);
      const color = palette[point.kume];
      colors.set([color.r, color.g, color.b], index * 3);
    });

    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
    const material = new PointsMaterial({
      size: 0.035,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
    });
    group.add(new Points(geometry, material));

    const eksenNoktalar = new Float32Array([
      0, 0, 0, 1.65, 0, 0,
      0, 0, 0, 0, 1.35, 0,
      0, 0, 0, 0, 0, 1.1,
    ]);
    const eksenGeometri = new BufferGeometry();
    eksenGeometri.setAttribute(
      "position",
      new Float32BufferAttribute(eksenNoktalar, 3),
    );
    const eksenMateryali = new LineBasicMaterial({
      color: renkDegeri(kenarlikRengi),
      transparent: true,
      opacity: 0.8,
    });
    group.add(new LineSegments(eksenGeometri, eksenMateryali));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.className = canvasSiniflari;
    kapsayici.appendChild(renderer.domElement);

    let animationFrame = 0;
    let gorunur = true;
    let pointerX = 0;
    let pointerY = 0;
    let hedefX = 0;
    let hedefY = 0;
    let sonZaman = 0;
    const pointerDestekli = window.matchMedia("(pointer: fine)").matches;

    // Animasyon döngüsü
    const ciz = (zaman = 0) => {
      if (reduceMotion) {
        renderer.render(scene, camera);
        return;
      }

      animationFrame = requestAnimationFrame(ciz);
      const delta = sonZaman
        ? Math.min((zaman - sonZaman) / 1000, 0.05)
        : 0;
      sonZaman = zaman;
      group.rotation.y += delta * 0.11;
      pointerX += (hedefX - pointerX) * 0.035;
      pointerY += (hedefY - pointerY) * 0.035;
      group.rotation.x = 0.35 + pointerY * 0.08;
      group.rotation.z = pointerX * 0.06;
      renderer.render(scene, camera);
    };
    const baslat = () => {
      if (!gorunur || document.hidden) {
        return;
      }

      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(ciz);
    };
    const durdur = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    // Boyut ve görünürlük gözlemcileri
    const boyutlandir = () => {
      const { width, height } = kapsayici.getBoundingClientRect();
      if (!width || !height) {
        return;
      }

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reduceMotion) {
        renderer.render(scene, camera);
      } else {
        baslat();
      }
    };
    const gozlemci = new ResizeObserver(boyutlandir);
    gozlemci.observe(kapsayici);
    const gorunurlukGozlemcisi = new IntersectionObserver(([entry]) => {
      gorunur = entry.isIntersecting;
      if (gorunur && !reduceMotion) {
        baslat();
      } else {
        durdur();
      }

      if (gorunur && reduceMotion) {
        renderer.render(scene, camera);
      }
    });
    gorunurlukGozlemcisi.observe(kapsayici);
    const gorunurlukDegisti = () => {
      if (document.hidden) {
        durdur();
      } else if (!reduceMotion) {
        baslat();
      } else if (gorunur) {
        renderer.render(scene, camera);
      }
    };
    const pointerHareketi = (event: PointerEvent) => {
      hedefX = (event.clientX / window.innerWidth) * 2 - 1;
      hedefY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    document.addEventListener("visibilitychange", gorunurlukDegisti);
    if (pointerDestekli) {
      window.addEventListener("pointermove", pointerHareketi, {
        passive: true,
      });
    }
    boyutlandir();
    if (!reduceMotion) {
      baslat();
    }

    return () => {
      durdur();
      gozlemci.disconnect();
      gorunurlukGozlemcisi.disconnect();
      document.removeEventListener("visibilitychange", gorunurlukDegisti);
      window.removeEventListener("pointermove", pointerHareketi);
      geometry.dispose();
      material.dispose();
      eksenGeometri.dispose();
      eksenMateryali.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduceMotion, webglVar]);

  return (
    <div
      ref={kapsayiciRef}
      aria-hidden="true"
      className={cn(kapsayiciSiniflari, className)}
    >
      {!webglVar && (
        <svg
          viewBox="-2 -1.5 4 3"
          className={svgSiniflari}
        >
          <g>
            {yedekNoktalari.map((point, index) => {
              const renkTuru = index % 3 === 0 ? "vurgu" : "soluk";
              return (
                <circle
                  key={index}
                  cx={point.x}
                  cy={-point.y}
                  r="0.025"
                  className={yedekRenkSiniflari[renkTuru]}
                />
              );
            })}
          </g>
        </svg>
      )}
    </div>
  );
}
