import type { ClassroomRoster } from './classroomTools';
import type { EslMode, TrackId } from './envisionCatalog';

export type DfwCampusId = 'gaston' | 'apollo' | 'curtis';
export type MiddleGradeId = 'g6' | 'g7' | 'g8' | 'alg1';

export interface DfwCampusProfile {
  id: DfwCampusId;
  tierLabel: string;
  schoolName: string;
  shortName: string;
  district: string;
  city: string;
  mascot: string;
  gradesServed: string;
  availableGrades: MiddleGradeId[];
  defaultGrade: MiddleGradeId;
  defaultTrack: TrackId;
  defaultEsl: EslMode;
  curriculum: string;
  teaRating: string;
  enrollment: number;
  econDisadvPct: number;
  emergentBilingualPct: number;
  staarMathProficiencyPct: number;
  fundingFit: string;
  campusStorySettingEn: string;
  campusStorySettingEs: string;
  localLandmarkEn: string;
  localLandmarkEs: string;
  principalGoal: string;
  whyForsetiLevel: string;
  calibratedRoster: ClassroomRoster;
  dataSourceNote: string;
}

export const DFW_CAMPUSES: Record<DfwCampusId, DfwCampusProfile> = {
  gaston: {
    id: 'gaston',
    tierLabel: 'Urban · Title I · High Emergent Bilingual',
    schoolName: 'W.H. Gaston Middle School',
    shortName: 'W.H. Gaston (Dallas ISD)',
    district: 'Dallas ISD',
    city: 'East Dallas, TX',
    mascot: 'Gaston Panthers',
    gradesServed: 'Grades 6–8',
    availableGrades: ['g6', 'g7', 'g8', 'alg1'],
    defaultGrade: 'g7',
    defaultTrack: 'trailblazer',
    defaultEsl: 'bilingual',
    curriculum: 'Carnegie Learning Texas Math Solution (TEKS)',
    teaRating: 'TEA B-Rated Campus',
    enrollment: 725,
    econDisadvPct: 93,
    emergentBilingualPct: 61,
    staarMathProficiencyPct: 36,
    fundingFit: 'Title I Schoolwide + Title III Emergent Bilingual Campus Funds',
    campusStorySettingEn: 'the Gaston Panthers East Dallas community project',
    campusStorySettingEs: 'el proyecto comunitario de los Panthers de Gaston en East Dallas',
    localLandmarkEn: 'White Rock Lake Trail',
    localLandmarkEs: 'el sendero de White Rock Lake',
    principalGoal:
      'Accelerate STAAR Math Meets from 36% toward 55%+ while elevating 61% Emergent Bilingual learners with side-by-side Spanish academic cognates and zero-stigma scaffolding.',
    whyForsetiLevel:
      'Turns bilingualism into a mathematical advantage: every Carnegie TEKS unit automatically carries exact Spanish cognates, visual bridges for students 2–3 grades behind, and honors stretch problems—without a single stigmatizing label.',
    calibratedRoster: {
      totalStudents: 26,
      trailblazers: 11,
      explorers: 10,
      pathfinders: 5,
      eslLearners: 16,
    },
    dataSourceNote: 'Calibrated from public TEA / TXschools.gov campus profile (~725 students, ~93% Econ Disadv, ~61% EB, ~36% STAAR Math). Zero student PII.',
  },
  apollo: {
    id: 'apollo',
    tierLabel: 'Middle-Road Suburban DFW Public School',
    schoolName: 'Apollo Junior High School',
    shortName: 'Apollo Jr. High (Richardson ISD)',
    district: 'Richardson ISD',
    city: 'Richardson, TX',
    mascot: 'Apollo Panthers',
    gradesServed: 'Grades 7–8 (+ Algebra I)',
    availableGrades: ['g7', 'g8', 'alg1', 'g6'],
    defaultGrade: 'g8',
    defaultTrack: 'explorer',
    defaultEsl: 'bilingual',
    curriculum: 'Savvas Texas TEKS & RISD Instructional Plans',
    teaRating: 'Comprehensive Suburban Junior High',
    enrollment: 620,
    econDisadvPct: 62,
    emergentBilingualPct: 30,
    staarMathProficiencyPct: 44,
    fundingFit: 'Title I / Compensatory Ed + RISD Instructional Innovation',
    campusStorySettingEn: 'the Apollo Panthers STEM & robotics showcase',
    campusStorySettingEs: 'la exhibición de STEM y robótica de los Panthers de Apollo',
    localLandmarkEn: 'Spring Creek Nature Area',
    localLandmarkEs: 'la Reserva Natural de Spring Creek',
    principalGoal:
      'Bridge the classic suburban spread—moving approaching students cleanly to STAAR Meets (44% → 62%+) while launching ready 8th graders into high-school Algebra I mastery.',
    whyForsetiLevel:
      'One teacher often has 4th-grade fraction gaps and Algebra I readiness in the exact same period. FORSETI LEVEL keeps the whole class on one shared TEKS problem context while tailoring rigor and bilingual support cleanly.',
    calibratedRoster: {
      totalStudents: 26,
      trailblazers: 8,
      explorers: 12,
      pathfinders: 6,
      eslLearners: 8,
    },
    dataSourceNote: 'Calibrated from public TEA / TXschools.gov campus profile (~620 students, ~62% Econ Disadv, ~30% EB, ~44% STAAR Math). Zero student PII.',
  },
  curtis: {
    id: 'curtis',
    tierLabel: 'Top-of-the-Top DFW Flagship · Allen ISD',
    schoolName: 'Walter & Lois Curtis Middle School',
    shortName: 'Curtis Middle (Allen ISD)',
    district: 'Allen ISD',
    city: 'Allen, TX',
    mascot: 'Curtis Cougars',
    gradesServed: 'Grades 7–8 (Advanced 7 + Algebra I)',
    availableGrades: ['alg1', 'g8', 'g7', 'g6'],
    defaultGrade: 'alg1',
    defaultTrack: 'pathfinder',
    defaultEsl: 'off',
    curriculum: 'Allen ISD TEKS Plans (On-Level, Compacted Adv. 7, GT & Algebra I)',
    teaRating: 'TEA A-Rated · Mathematics Distinction',
    enrollment: 1325,
    econDisadvPct: 19,
    emergentBilingualPct: 11,
    staarMathProficiencyPct: 84,
    fundingFit: 'GT / Advanced Academics + Campus Innovation & EB Support',
    campusStorySettingEn: 'the Curtis Cougars Engineering & Design Invitational',
    campusStorySettingEs: 'el Torneo de Ingeniería y Diseño de los Cougars de Curtis',
    localLandmarkEn: 'Watters Creek Trail',
    localLandmarkEs: 'el sendero de Watters Creek',
    principalGoal:
      'Keep top-1% GT and compacted Algebra I thinkers genuinely stretched with real algebraic proofs—while quietly catching the ~16% of learners (and multilingual newcomers) who slip behind on core readiness.',
    whyForsetiLevel:
      'Even at an A-rated Allen ISD powerhouse, raw LLMs hallucinate algebra steps and busywork bores GT kids. FORSETI LEVEL delivers mathematically proven Honors/EOC challenges alongside quiet gap-closing bridges in the same class.',
    calibratedRoster: {
      totalStudents: 26,
      trailblazers: 4,
      explorers: 11,
      pathfinders: 11,
      eslLearners: 3,
    },
    dataSourceNote: 'Calibrated from public TEA / TXschools.gov campus profile (~1,325 students, ~19% Econ Disadv, ~11% EB/Multilingual, ~84% STAAR Math, TEA A-Rated). Zero student PII.',
  },
};

export const DFW_CAMPUS_LIST: DfwCampusProfile[] = [
  DFW_CAMPUSES.gaston,
  DFW_CAMPUSES.apollo,
  DFW_CAMPUSES.curtis,
];

export const MIDDLE_GRADE_LABELS: Record<MiddleGradeId, { label: string; short: string; focus: string }> = {
  g6: { label: 'Grade 6 Math (TEKS)', short: 'Grade 6', focus: 'Integers, Ratios, Percents & One-Step Equations' },
  g7: { label: 'Grade 7 Math (TEKS)', short: 'Grade 7', focus: 'Constant Rates, Percent Change, Two-Step Equations & Volume' },
  g8: { label: 'Grade 8 Math (TEKS)', short: 'Grade 8', focus: 'Slope y = mx + b, Pythagorean Theorem, Equations & Dilations' },
  alg1: { label: 'Algebra I EOC (TEKS)', short: 'Algebra I', focus: 'Linear Equations, Systems, Quadratics & Exponentials' },
};
