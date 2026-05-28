const NODE_W = 290;
const NODE_H = 96;
const VIEW_W = 1140;
const VIEW_H = 880;

const COL_LEFT = 165;
const COL_RIGHT = VIEW_W - COL_LEFT - NODE_W;
const COL_CENTER = (VIEW_W - NODE_W) / 2;

type AgentNode = {
  num: string;
  name: string;
  model: string;
  io: string;
  x: number;
  y: number;
};

const ROW_INGESTION = 80;
const ROW_PARALLEL_1 = 260;
const ROW_PARALLEL_2 = 470;
const ROW_TRANSLATION = 680;

const nodes: AgentNode[] = [
  {
    num: "01",
    name: "Ingestion",
    model: "Supadata + Haiku 4.5",
    io: "URL → validated transcript → Chunk[]",
    x: COL_CENTER,
    y: ROW_INGESTION,
  },
  {
    num: "02",
    name: "Structuring",
    model: "Sonnet 4.5",
    io: "Chunks → outline + timestamps",
    x: COL_LEFT,
    y: ROW_PARALLEL_1,
  },
  {
    num: "03",
    name: "Retrieval Embedding",
    model: "Embeddings",
    io: "Chunks → vectors for semantic search",
    x: COL_RIGHT,
    y: ROW_PARALLEL_1,
  },
  {
    num: "04",
    name: "Synthesis",
    model: "Sonnet 4.5 · SSE",
    io: "Outline + chunks → streaming summaries",
    x: COL_LEFT,
    y: ROW_PARALLEL_2,
  },
  {
    num: "05",
    name: "Pedagogy",
    model: "Sonnet 4.5",
    io: "Outline + chunks → ranked flashcards",
    x: COL_RIGHT,
    y: ROW_PARALLEL_2,
  },
  {
    num: "06",
    name: "Translation",
    model: "Haiku 4.5",
    io: "English artifacts → 8 languages",
    x: COL_CENTER,
    y: ROW_TRANSLATION,
  },
];

function NodeBox({ node }: { node: AgentNode }) {
  return (
    <g transform={`translate(${node.x}, ${node.y})`}>
      <rect
        width={NODE_W}
        height={NODE_H}
        rx={10}
        fill="rgba(56, 189, 248, 0.035)"
        stroke="rgba(56, 189, 248, 0.28)"
        strokeWidth={1}
      />
      <text
        x={18}
        y={24}
        fontFamily="var(--font-dm-mono), monospace"
        fontSize={10}
        letterSpacing="0.14em"
        fill="#38BDF8"
        opacity={0.7}
      >
        {node.num}
      </text>
      <text
        x={NODE_W - 18}
        y={24}
        textAnchor="end"
        fontFamily="var(--font-dm-mono), monospace"
        fontSize={10}
        letterSpacing="0.12em"
        fill="#38BDF8"
        opacity={0.85}
      >
        {node.model.toUpperCase()}
      </text>
      <text
        x={18}
        y={54}
        fontFamily="var(--font-syne), sans-serif"
        fontWeight={700}
        fontSize={19}
        fill="#EEEEF2"
        letterSpacing="-0.005em"
      >
        {node.name}
      </text>
      <text
        x={18}
        y={78}
        fontFamily="var(--font-dm-sans), sans-serif"
        fontWeight={400}
        fontSize={12}
        fill="#B0B0C8"
      >
        {node.io}
      </text>
    </g>
  );
}

const stroke = "rgba(56, 189, 248, 0.42)";
const strokeFaint = "rgba(56, 189, 248, 0.22)";

export default function LectraPipeline() {
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Lectra six-agent pipeline architecture"
      style={{ display: "block", width: "100%", height: "auto" }}
    >
      <defs>
        <marker
          id="lectra-arrow"
          markerWidth={10}
          markerHeight={10}
          refX={5}
          refY={3}
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill={stroke} />
        </marker>
      </defs>

      {/* INPUT label */}
      <g>
        <text
          x={VIEW_W / 2}
          y={28}
          textAnchor="middle"
          fontFamily="var(--font-dm-mono), monospace"
          fontSize={10}
          letterSpacing="0.22em"
          fill="#38BDF8"
          opacity={0.7}
        >
          INPUT
        </text>
        <text
          x={VIEW_W / 2}
          y={48}
          textAnchor="middle"
          fontFamily="var(--font-dm-sans), sans-serif"
          fontSize={13}
          fill="#B0B0C8"
        >
          YouTube URL
        </text>
        <line
          x1={VIEW_W / 2}
          y1={56}
          x2={VIEW_W / 2}
          y2={ROW_INGESTION - 6}
          stroke={stroke}
          strokeWidth={1.5}
          markerEnd="url(#lectra-arrow)"
        />
      </g>

      {/* Ingestion → split into parallel row 1 */}
      <g>
        <line
          x1={VIEW_W / 2}
          y1={ROW_INGESTION + NODE_H}
          x2={VIEW_W / 2}
          y2={ROW_INGESTION + NODE_H + 32}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={COL_LEFT + NODE_W / 2}
          y1={ROW_INGESTION + NODE_H + 32}
          x2={COL_RIGHT + NODE_W / 2}
          y2={ROW_INGESTION + NODE_H + 32}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={COL_LEFT + NODE_W / 2}
          y1={ROW_INGESTION + NODE_H + 32}
          x2={COL_LEFT + NODE_W / 2}
          y2={ROW_PARALLEL_1 - 6}
          stroke={stroke}
          strokeWidth={1.5}
          markerEnd="url(#lectra-arrow)"
        />
        <line
          x1={COL_RIGHT + NODE_W / 2}
          y1={ROW_INGESTION + NODE_H + 32}
          x2={COL_RIGHT + NODE_W / 2}
          y2={ROW_PARALLEL_1 - 6}
          stroke={stroke}
          strokeWidth={1.5}
          markerEnd="url(#lectra-arrow)"
        />
        <text
          x={VIEW_W / 2}
          y={ROW_INGESTION + NODE_H + 28}
          textAnchor="middle"
          fontFamily="var(--font-dm-mono), monospace"
          fontSize={10}
          letterSpacing="0.22em"
          fill="#4A4A66"
          dy="-6"
        >
          PARALLEL
        </text>
      </g>

      {/* Parallel row 1 → merge → split to parallel row 2 */}
      <g>
        <line
          x1={COL_LEFT + NODE_W / 2}
          y1={ROW_PARALLEL_1 + NODE_H}
          x2={COL_LEFT + NODE_W / 2}
          y2={ROW_PARALLEL_1 + NODE_H + 30}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={COL_RIGHT + NODE_W / 2}
          y1={ROW_PARALLEL_1 + NODE_H}
          x2={COL_RIGHT + NODE_W / 2}
          y2={ROW_PARALLEL_1 + NODE_H + 30}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={COL_LEFT + NODE_W / 2}
          y1={ROW_PARALLEL_1 + NODE_H + 30}
          x2={COL_RIGHT + NODE_W / 2}
          y2={ROW_PARALLEL_1 + NODE_H + 30}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={COL_LEFT + NODE_W / 2}
          y1={ROW_PARALLEL_1 + NODE_H + 30}
          x2={COL_LEFT + NODE_W / 2}
          y2={ROW_PARALLEL_2 - 6}
          stroke={stroke}
          strokeWidth={1.5}
          markerEnd="url(#lectra-arrow)"
        />
        <line
          x1={COL_RIGHT + NODE_W / 2}
          y1={ROW_PARALLEL_1 + NODE_H + 30}
          x2={COL_RIGHT + NODE_W / 2}
          y2={ROW_PARALLEL_2 - 6}
          stroke={stroke}
          strokeWidth={1.5}
          markerEnd="url(#lectra-arrow)"
        />
        <text
          x={VIEW_W / 2}
          y={ROW_PARALLEL_1 + NODE_H + 26}
          textAnchor="middle"
          fontFamily="var(--font-dm-mono), monospace"
          fontSize={10}
          letterSpacing="0.22em"
          fill="#4A4A66"
        >
          PARALLEL
        </text>
      </g>

      {/* Parallel row 2 → merge → translation */}
      <g>
        <line
          x1={COL_LEFT + NODE_W / 2}
          y1={ROW_PARALLEL_2 + NODE_H}
          x2={COL_LEFT + NODE_W / 2}
          y2={ROW_PARALLEL_2 + NODE_H + 32}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={COL_RIGHT + NODE_W / 2}
          y1={ROW_PARALLEL_2 + NODE_H}
          x2={COL_RIGHT + NODE_W / 2}
          y2={ROW_PARALLEL_2 + NODE_H + 32}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={COL_LEFT + NODE_W / 2}
          y1={ROW_PARALLEL_2 + NODE_H + 32}
          x2={COL_RIGHT + NODE_W / 2}
          y2={ROW_PARALLEL_2 + NODE_H + 32}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <line
          x1={VIEW_W / 2}
          y1={ROW_PARALLEL_2 + NODE_H + 32}
          x2={VIEW_W / 2}
          y2={ROW_TRANSLATION - 6}
          stroke={stroke}
          strokeWidth={1.5}
          markerEnd="url(#lectra-arrow)"
        />
      </g>

      {/* Translation → outputs */}
      <g>
        <line
          x1={VIEW_W / 2}
          y1={ROW_TRANSLATION + NODE_H}
          x2={VIEW_W / 2}
          y2={ROW_TRANSLATION + NODE_H + 36}
          stroke={stroke}
          strokeWidth={1.5}
          markerEnd="url(#lectra-arrow)"
        />
        <text
          x={VIEW_W / 2}
          y={ROW_TRANSLATION + NODE_H + 70}
          textAnchor="middle"
          fontFamily="var(--font-dm-mono), monospace"
          fontSize={10}
          letterSpacing="0.22em"
          fill="#38BDF8"
          opacity={0.7}
        >
          OUTPUT
        </text>
        <text
          x={VIEW_W / 2}
          y={ROW_TRANSLATION + NODE_H + 96}
          textAnchor="middle"
          fontFamily="var(--font-dm-sans), sans-serif"
          fontWeight={400}
          fontSize={14}
          fill="#EEEEF2"
        >
          Outline · Summaries · Flashcards · Search · Translation
        </text>
        <text
          x={VIEW_W / 2}
          y={ROW_TRANSLATION + NODE_H + 118}
          textAnchor="middle"
          fontFamily="var(--font-dm-sans), sans-serif"
          fontWeight={300}
          fontSize={12}
          fill="#B0B0C8"
        >
          All artifacts grounded to typed chunk references · zero hallucination
        </text>
      </g>

      {/* Runtime annotation next to Translation */}
      <g>
        <line
          x1={COL_CENTER + NODE_W + 12}
          y1={ROW_TRANSLATION + NODE_H / 2}
          x2={COL_CENTER + NODE_W + 60}
          y2={ROW_TRANSLATION + NODE_H / 2}
          stroke={strokeFaint}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        <text
          x={COL_CENTER + NODE_W + 68}
          y={ROW_TRANSLATION + NODE_H / 2 - 4}
          fontFamily="var(--font-dm-mono), monospace"
          fontSize={10}
          letterSpacing="0.14em"
          fill="#4A4A66"
        >
          RUNTIME
        </text>
        <text
          x={COL_CENTER + NODE_W + 68}
          y={ROW_TRANSLATION + NODE_H / 2 + 10}
          fontFamily="var(--font-dm-mono), monospace"
          fontSize={10}
          letterSpacing="0.14em"
          fill="#4A4A66"
        >
          ON-DEMAND
        </text>
      </g>

      {nodes.map((n) => (
        <NodeBox key={n.num} node={n} />
      ))}
    </svg>
  );
}
