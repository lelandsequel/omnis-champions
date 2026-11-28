import { ENVISION_TOPICS, THEMES, TRACKS, type EslMode, type ThemeId, type TrackId } from './envisionCatalog';

export interface ClassroomRoster {
  totalStudents: number;
  trailblazers: number;
  explorers: number;
  pathfinders: number;
  eslLearners: number;
}

export interface StationBlock {
  round: string;
  minutes: string;
  teacherTable: string;
  championPractice: string;
  partnerTalk: string;
}

export function buildStationPlan(topicId: number, roster: ClassroomRoster): StationBlock[] {
  const topic = ENVISION_TOPICS.find((t) => t.id === topicId) ?? ENVISION_TOPICS[6];
  return [
    {
      round: 'Launch (Whole Class)',
      minutes: '10 min',
      teacherTable: `Project ${topic.code} Solve & Share with visual model. Introduce bilingual cognates (${topic.vocab.map((v) => `${v.en} / ${v.es}`).slice(0, 2).join(', ')}) so all ${roster.totalStudents} students enter together.`,
      championPractice: 'Every student holds a visual reference card—same story theme, zero stigma.',
      partnerTalk: `Turn-and-talk using sentence frame: "${topic.sentenceFrames[0]?.en}"`,
    },
    {
      round: 'Rotation 1',
      minutes: '15 min',
      teacherTable: `Trailblazers (${roster.trailblazers} kids · G2–3 Bridge): Hands-on visual model guided build + immediate confidence wins.`,
      championPractice: `Explorers (${roster.explorers} kids · G5 Core): Independent Guided Practice Problems 1–3.`,
      partnerTalk: `Pathfinders (${roster.pathfinders} kids · G6–7 Stretch): Math Detective Challenge + create a peer puzzle.`,
    },
    {
      round: 'Rotation 2',
      minutes: '15 min',
      teacherTable: `Explorers (${roster.explorers} kids): Mid-lesson misconception check & strategy comparison.`,
      championPractice: `Trailblazers (${roster.trailblazers} kids): Visual scaffolded practice + interactive Champion Mode.`,
      partnerTalk: `Mixed-Pair ESL Math Talk (${roster.eslLearners} ESL learners paired across tracks): Explain 1 solved problem aloud using bilingual frames.`,
    },
    {
      round: 'Rotation 3 & Champion Close',
      minutes: '20 min',
      teacherTable: `Pathfinders (${roster.pathfinders} kids · 10 min): Deepen generalization & algebraic proof.`,
      championPractice: 'All Tracks (5 min): 1-question Champion Exit Check (verified key).',
      partnerTalk: `Champion Shout-Outs (5 min): Celebrate 1 specific math win from each group using growth-mindset praise.`,
    },
  ];
}

export const OMNIS_CLASSROOM_TOOLS = [
  {
    name: 'omnis_generate_envision_packet',
    description:
      'Generate a mathematically verified, zero-stigma differentiated enVision Mathematics Common Core Grade 5 lesson packet for Trailblazers (G2–3 bridge), Explorers (G5 core), or Pathfinders (G6–7 stretch) with optional Spanish/ESL bilingual overlay.',
    input_schema: {
      type: 'object',
      properties: {
        topic_id: { type: 'integer', minimum: 1, maximum: 16, description: 'enVision Grade 5 Topic number (1–16)' },
        track: { type: 'string', enum: ['trailblazer', 'explorer', 'pathfinder'] },
        esl_mode: { type: 'string', enum: ['off', 'bilingual', 'visual_esl'] },
        theme: { type: 'string', enum: ['bakery', 'hoops', 'desert', 'space'] },
        seed: { type: 'integer', minimum: 1, description: 'Deterministic seed for fresh problem numbers' },
      },
      required: ['topic_id', 'track'],
    },
  },
  {
    name: 'omnis_verify_student_worksheet',
    description:
      'Verify every calculation, fraction simplification, and decimal answer in a teacher-created worksheet using exact rational/integer arithmetic so zero AI math errors reach students.',
    input_schema: {
      type: 'object',
      properties: {
        topic_id: { type: 'integer', minimum: 1, maximum: 16 },
        problems: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              expression: { type: 'string' },
              proposed_answer: { type: 'string' },
            },
            required: ['expression', 'proposed_answer'],
          },
        },
      },
      required: ['topic_id', 'problems'],
    },
  },
  {
    name: 'omnis_plan_champion_rotations',
    description:
      'Build a 60-minute small-group enVision rotation schedule with bilingual ESL sentence frames and growth-mindset Champion praise scripts.',
    input_schema: {
      type: 'object',
      properties: {
        topic_id: { type: 'integer', minimum: 1, maximum: 16 },
        total_students: { type: 'integer' },
        trailblazers: { type: 'integer' },
        explorers: { type: 'integer' },
        pathfinders: { type: 'integer' },
        esl_learners: { type: 'integer' },
      },
      required: ['topic_id', 'total_students'],
    },
  },
];

export function buildOmnisPromptTemplate(
  topicId: number,
  track: TrackId,
  eslMode: EslMode,
  theme: ThemeId
): string {
  const topic = ENVISION_TOPICS.find((t) => t.id === topicId) ?? ENVISION_TOPICS[6];
  return [
    `Use OMNIS Champions to prepare my 5th-grade math lesson from enVision Mathematics Common Core.`,
    `- Textbook Unit: ${topic.code} — ${topic.title} (${topic.ccss})`,
    `- Active Track: ${TRACKS[track].studentName} (${TRACKS[track].teacherBand})`,
    `- Multilingual / ESL Overlay: ${eslMode === 'bilingual' ? 'English + Spanish side-by-side cognates & sentence frames' : eslMode === 'visual_esl' ? 'Simplified visual English + sentence frames' : 'Standard English'}`,
    `- Class Story Theme: ${THEMES[theme].name}`,
    `- Rules: Keep every student on the SAME theme with ZERO grade-level stigma labels on student handouts, and run every math calculation through the OMNIS deterministic verifier before returning the answer key.`,
  ].join('\n');
}
