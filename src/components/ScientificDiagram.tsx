import React from "react";
import { DiagramId } from "@/lib/types";

export const DIAGRAM_OPTIONS: {
  id: DiagramId;
  label: string;
  subject: string;
}[] = [
  {
    id: "maths_fonction",
    label: "Maths — Courbe & tangente",
    subject: "Maths",
  },
  {
    id: "maths_triangle",
    label: "Maths — Triangle rectangle & trigonométrie",
    subject: "Maths",
  },
  {
    id: "physique_circuit",
    label: "Physique — Circuit électrique (Générateur, R, A, V)",
    subject: "Physique",
  },
  {
    id: "physique_optique",
    label: "Physique — Lentille convergente & rayons",
    subject: "Physique",
  },
  {
    id: "chimie_titrage",
    label: "Chimie — Montage de titrage pH-métrique",
    subject: "Chimie",
  },
  {
    id: "chimie_atome",
    label: "Chimie — Modèle de Bohr (couches électroniques)",
    subject: "Chimie",
  },
  {
    id: "biologie_cellule",
    label: "Biologie — Cellule eucaryote annotée",
    subject: "Biologie",
  },
  {
    id: "biologie_adn",
    label: "Biologie — Double hélice d'ADN & paires de bases",
    subject: "Biologie",
  },
];

export function ScientificDiagram({ diagramId }: { diagramId: DiagramId }) {
  switch (diagramId) {
    case "maths_fonction":
      return (
        <svg viewBox="0 0 420 210" className="w-full max-w-md mx-auto h-auto">
          <defs>
            <marker
              id="arrow-blue"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
            </marker>
          </defs>
          {/* Grille */}
          <g stroke="#e2e8f0" strokeWidth="1">
            {[60, 110, 160, 210, 260, 310, 360].map((x) => (
              <line key={x} x1={x} y1={20} x2={x} y2={190} />
            ))}
            {[35, 70, 105, 140, 175].map((y) => (
              <line key={y} x1={40} y1={y} x2={385} y2={y} />
            ))}
          </g>
          {/* Axes */}
          <line
            x1="40"
            y1="140"
            x2="388"
            y2="140"
            stroke="#475569"
            strokeWidth="1.5"
            markerEnd="url(#arrow-blue)"
          />
          <line
            x1="160"
            y1="190"
            x2="160"
            y2="18"
            stroke="#475569"
            strokeWidth="1.5"
            markerEnd="url(#arrow-blue)"
          />
          <text x="392" y="144" fontSize="12" fill="#334155" fontStyle="italic">
            x
          </text>
          <text x="166" y="24" fontSize="12" fill="#334155" fontStyle="italic">
            y
          </text>
          <text x="148" y="153" fontSize="11" fill="#64748b">
            O
          </text>

          {/* Courbe parabole */}
          <path
            d="M 75 40 Q 160 220 285 35"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
          />
          <text x="290" y="42" fontSize="12" fill="#2563eb" fontWeight="600">
            Cf
          </text>

          {/* Tangente au point A(235, 92) */}
          <line
            x1="145"
            y1="168"
            x2="335"
            y2="25"
            stroke="#dc2626"
            strokeWidth="2"
            strokeDasharray="6 3"
          />
          <text x="336" y="34" fontSize="11" fill="#dc2626" fontWeight="600">
            Ta : pente f&apos;(a)
          </text>

          {/* Point A */}
          <line
            x1="235"
            y1="140"
            x2="235"
            y2="100"
            stroke="#94a3b8"
            strokeDasharray="3 3"
          />
          <line
            x1="160"
            y1="100"
            x2="235"
            y2="100"
            stroke="#94a3b8"
            strokeDasharray="3 3"
          />
          <circle cx="235" cy="100" r="4.5" fill="#dc2626" />
          <text x="242" y="114" fontSize="11" fill="#0f172a" fontWeight="600">
            A(a ; f(a))
          </text>
          <text x="232" y="154" fontSize="11" fill="#475569">
            a
          </text>
          <text x="132" y="104" fontSize="11" fill="#475569">
            f(a)
          </text>
        </svg>
      );

    case "maths_triangle":
      return (
        <svg viewBox="0 0 400 200" className="w-full max-w-md mx-auto h-auto">
          <polygon
            points="70,165 310,165 70,45"
            fill="#eff6ff"
            stroke="#2563eb"
            strokeWidth="2.5"
          />
          {/* Angle droit */}
          <polyline
            points="70,147 88,147 88,165"
            fill="none"
            stroke="#2563eb"
            strokeWidth="1.5"
          />
          {/* Arc angle theta */}
          <path
            d="M 272 165 A 38 38 0 0 1 276 148"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
          />
          <text x="255" y="156" fontSize="13" fill="#dc2626" fontWeight="600">
            θ
          </text>
          <text x="54" y="175" fontSize="13" fill="#0f172a" fontWeight="700">
            A
          </text>
          <text x="316" y="175" fontSize="13" fill="#0f172a" fontWeight="700">
            B
          </text>
          <text x="54" y="42" fontSize="13" fill="#0f172a" fontWeight="700">
            C
          </text>
          <text x="165" y="183" fontSize="11" fill="#334155">
            Côté adjacent (AB)
          </text>
          <text x="14" y="108" fontSize="11" fill="#334155">
            Opposé
          </text>
          <text x="195" y="92" fontSize="11" fill="#1d4ed8" fontWeight="600">
            Hypoténuse (BC)
          </text>
        </svg>
      );

    case "physique_circuit":
      return (
        <svg viewBox="0 0 420 210" className="w-full max-w-md mx-auto h-auto">
          {/* Boucle principale */}
          <polyline
            points="80,60 80,160 340,160 340,60 80,60"
            fill="none"
            stroke="#1e293b"
            strokeWidth="2.2"
          />
          {/* Générateur à gauche */}
          <rect x="64" y="92" width="32" height="36" fill="#ffffff" />
          <line
            x1="62"
            y1="102"
            x2="98"
            y2="102"
            stroke="#7c3aed"
            strokeWidth="3"
          />
          <line
            x1="70"
            y1="116"
            x2="90"
            y2="116"
            stroke="#7c3aed"
            strokeWidth="4"
          />
          <text x="40" y="106" fontSize="12" fill="#7c3aed" fontWeight="700">
            + E
          </text>
          <text x="44" y="124" fontSize="12" fill="#64748b">
            −
          </text>

          {/* Ampèremètre en haut */}
          <circle
            cx="155"
            cy="60"
            r="16"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <text
            x="150"
            y="65"
            fontSize="13"
            fill="#0f172a"
            fontWeight="700"
          >
            A
          </text>

          {/* Résistor R en haut à droite */}
          <rect
            x="220"
            y="48"
            width="70"
            height="24"
            fill="#f5f3ff"
            stroke="#7c3aed"
            strokeWidth="2.2"
          />
          <text x="249" y="65" fontSize="13" fill="#5b21b6" fontWeight="700">
            R
          </text>

          {/* Voltmètre en dérivation autour de R */}
          <polyline
            points="200,60 200,115 310,115 310,60"
            fill="none"
            stroke="#0284c7"
            strokeWidth="1.8"
          />
          <circle
            cx="255"
            cy="115"
            r="16"
            fill="#ffffff"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <text x="250" y="120" fontSize="13" fill="#0284c7" fontWeight="700">
            V
          </text>

          {/* Flèche courant I */}
          <polygon points="116,55 128,60 116,65" fill="#dc2626" />
          <text x="115" y="45" fontSize="12" fill="#dc2626" fontWeight="700">
            I
          </text>
          <text x="235" y="185" fontSize="11" fill="#475569">
            U = R · I (convention récepteur)
          </text>
        </svg>
      );

    case "physique_optique":
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto h-auto">
          {/* Axe optique */}
          <line
            x1="20"
            y1="105"
            x2="400"
            y2="105"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeDasharray="6 3"
          />
          {/* Lentille convergente */}
          <line
            x1="210"
            y1="30"
            x2="210"
            y2="180"
            stroke="#7c3aed"
            strokeWidth="2.5"
          />
          <polyline
            points="203,38 210,28 217,38"
            fill="none"
            stroke="#7c3aed"
            strokeWidth="2.2"
          />
          <polyline
            points="203,172 210,182 217,172"
            fill="none"
            stroke="#7c3aed"
            strokeWidth="2.2"
          />
          <text x="216" y="118" fontSize="11" fill="#334155">
            O
          </text>
          {/* Foyers */}
          <circle cx="140" cy="105" r="3" fill="#0f172a" />
          <text x="135" y="122" fontSize="11" fill="#0f172a">
            F
          </text>
          <circle cx="280" cy="105" r="3" fill="#0f172a" />
          <text x="275" y="122" fontSize="11" fill="#0f172a">
            F&apos;
          </text>
          {/* Objet AB */}
          <line
            x1="80"
            y1="105"
            x2="80"
            y2="55"
            stroke="#2563eb"
            strokeWidth="2.5"
          />
          <polygon points="75,62 80,52 85,62" fill="#2563eb" />
          <text x="74" y="120" fontSize="11" fill="#2563eb" fontWeight="600">
            A
          </text>
          <text x="74" y="48" fontSize="11" fill="#2563eb" fontWeight="600">
            B
          </text>
          {/* Rayons */}
          <polyline
            points="80,55 210,55 362,164"
            fill="none"
            stroke="#dc2626"
            strokeWidth="1.7"
          />
          <line
            x1="80"
            y1="55"
            x2="362"
            y2="164"
            stroke="#f59e0b"
            strokeWidth="1.7"
          />
          {/* Image A'B' */}
          <line
            x1="362"
            y1="105"
            x2="362"
            y2="164"
            stroke="#16a34a"
            strokeWidth="2.5"
          />
          <text x="357" y="98" fontSize="11" fill="#16a34a" fontWeight="600">
            A&apos;
          </text>
          <text x="357" y="178" fontSize="11" fill="#16a34a" fontWeight="600">
            B&apos;
          </text>
        </svg>
      );

    case "chimie_titrage":
      return (
        <svg viewBox="0 0 400 220" className="w-full max-w-md mx-auto h-auto">
          {/* Potence */}
          <line
            x1="90"
            y1="15"
            x2="90"
            y2="195"
            stroke="#475569"
            strokeWidth="4"
          />
          <line
            x1="70"
            y1="195"
            x2="260"
            y2="195"
            stroke="#475569"
            strokeWidth="4"
          />
          <line
            x1="90"
            y1="45"
            x2="180"
            y2="45"
            stroke="#475569"
            strokeWidth="2.5"
          />

          {/* Burette graduée */}
          <rect
            x="174"
            y="20"
            width="12"
            height="90"
            fill="#f0fdfa"
            stroke="#0d9488"
            strokeWidth="1.8"
          />
          <rect x="175" y="45" width="10" height="64" fill="#99f6e4" />
          <polygon points="177,110 183,110 180,122" fill="#0d9488" />
          <text x="195" y="42" fontSize="11" fill="#0f766e" fontWeight="600">
            Burette graduée
          </text>
          <text x="195" y="56" fontSize="10" fill="#475569">
            (solution titrante)
          </text>

          {/* Goutte */}
          <circle cx="180" cy="130" r="2.5" fill="#0d9488" />

          {/* Bécher */}
          <path
            d="M 145 135 L 145 182 L 215 182 L 215 135"
            fill="none"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <rect x="147" y="152" width="66" height="28" fill="#dbeafe" />
          <rect x="170" y="174" width="20" height="4" rx="2" fill="#334155" />
          <text x="225" y="160" fontSize="11" fill="#1e40af" fontWeight="600">
            Bécher + solution titrée
          </text>
          <text x="225" y="176" fontSize="10" fill="#475569">
            + barreau aimanté
          </text>
          {/* Agitateur */}
          <rect
            x="138"
            y="184"
            width="84"
            height="10"
            rx="2"
            fill="#cbd5e1"
            stroke="#64748b"
          />
        </svg>
      );

    case "chimie_atome":
      return (
        <svg viewBox="0 0 380 200" className="w-full max-w-md mx-auto h-auto">
          <circle
            cx="160"
            cy="100"
            r="75"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          <circle
            cx="160"
            cy="100"
            r="45"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          <circle cx="160" cy="100" r="14" fill="#0d9488" />
          <text x="151" y="104" fontSize="11" fill="#ffffff" fontWeight="700">
            +6
          </text>
          {/* Électrons couche K */}
          <circle cx="160" cy="55" r="5" fill="#2563eb" />
          <circle cx="160" cy="145" r="5" fill="#2563eb" />
          {/* Électrons couche L */}
          <circle cx="235" cy="100" r="5" fill="#2563eb" />
          <circle cx="85" cy="100" r="5" fill="#2563eb" />
          <circle cx="160" cy="25" r="5" fill="#2563eb" />
          <circle cx="160" cy="175" r="5" fill="#2563eb" />
          <text x="255" y="75" fontSize="12" fill="#0f172a" fontWeight="600">
            Atome de Carbone (Z = 6)
          </text>
          <text x="255" y="95" fontSize="11" fill="#475569">
            Configuration : 1s² 2s² 2p²
          </text>
          <text x="255" y="114" fontSize="11" fill="#0d9488">
            Noyau (6 protons, 6 neutrons)
          </text>
          <text x="255" y="132" fontSize="11" fill="#2563eb">
            4 électrons de valence
          </text>
        </svg>
      );

    case "biologie_cellule":
      return (
        <svg viewBox="0 0 420 210" className="w-full max-w-md mx-auto h-auto">
          {/* Membrane plasmique */}
          <ellipse
            cx="175"
            cy="105"
            rx="115"
            ry="78"
            fill="#f0fdf4"
            stroke="#16a34a"
            strokeWidth="3"
          />
          {/* Noyau */}
          <circle
            cx="165"
            cy="102"
            r="34"
            fill="#dcfce7"
            stroke="#15803d"
            strokeWidth="2.2"
          />
          {/* Nucléole */}
          <circle cx="168" cy="100" r="11" fill="#166534" />
          {/* Mitochondries */}
          <ellipse
            cx="105"
            cy="78"
            rx="18"
            ry="9"
            transform="rotate(-20 105 78)"
            fill="#fed7aa"
            stroke="#ea580c"
            strokeWidth="1.8"
          />
          <ellipse
            cx="235"
            cy="135"
            rx="18"
            ry="9"
            transform="rotate(25 235 135)"
            fill="#fed7aa"
            stroke="#ea580c"
            strokeWidth="1.8"
          />
          {/* Réticulum */}
          <path
            d="M 198 80 Q 222 88 205 102 Q 228 112 200 124"
            fill="none"
            stroke="#7c3aed"
            strokeWidth="2.5"
          />

          {/* Annotations */}
          <line x1="168" y1="68" x2="305" y2="42" stroke="#64748b" />
          <text x="310" y="46" fontSize="11" fill="#15803d" fontWeight="600">
            Noyau (ADN)
          </text>
          <line x1="215" y1="95" x2="305" y2="85" stroke="#64748b" />
          <text x="310" y="89" fontSize="11" fill="#7c3aed" fontWeight="600">
            Réticulum endopl.
          </text>
          <line x1="248" y1="138" x2="305" y2="128" stroke="#64748b" />
          <text x="310" y="132" fontSize="11" fill="#ea580c" fontWeight="600">
            Mitochondrie (ATP)
          </text>
          <line x1="265" y1="158" x2="305" y2="168" stroke="#64748b" />
          <text x="310" y="172" fontSize="11" fill="#16a34a" fontWeight="600">
            Membrane plasmique
          </text>
        </svg>
      );

    case "biologie_adn":
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md mx-auto h-auto">
          {/* Deux brins sinusoïdaux */}
          <path
            d="M 40 60 C 90 10, 140 160, 190 95 C 240 30, 290 160, 340 95"
            fill="none"
            stroke="#16a34a"
            strokeWidth="3.5"
          />
          <path
            d="M 40 130 C 90 180, 140 30, 190 95 C 240 160, 290 30, 340 95"
            fill="none"
            stroke="#2563eb"
            strokeWidth="3.5"
          />
          {/* Paires de bases */}
          {[
            [70, 62, 70, 128, "A — T"],
            [110, 72, 110, 118, "G ≡ C"],
            [155, 88, 155, 102, "T — A"],
            [230, 72, 230, 118, "C ≡ G"],
            [270, 64, 270, 126, "A — T"],
            [305, 78, 305, 112, "G ≡ C"],
          ].map(([x1, y1, x2, y2, label], idx) => (
            <g key={idx}>
              <line
                x1={Number(x1)}
                y1={Number(y1)}
                x2={Number(x2)}
                y2={Number(y2)}
                stroke="#94a3b8"
                strokeWidth="2"
              />
              <text
                x={Number(x1) - 12}
                y={165}
                fontSize="10"
                fill="#334155"
                fontWeight="600"
              >
                {String(label)}
              </text>
            </g>
          ))}
          <text x="40" y="25" fontSize="12" fill="#0f172a" fontWeight="700">
            Double hélice d&apos;ADN — Complémentarité des bases (A-T / C-G)
          </text>
        </svg>
      );
  }
}
