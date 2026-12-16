export interface PortfolioMeta {
  id: number;
  brand_name: string;
  hero_tagline: string;
  hero_subtitle: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;
  hero_figma_url: string;
  hero_logo_url: string;
  overview_headline: string;
  overview_headline_accent: string;
  overview_lead: string;
  timeline: string;
  tools: string;
  why_title: string;
  why_accent: string;
  why_p1: string;
  why_p2: string;
  product_summary: string;
  target_users: string;
  initial_problem: string;
  design_goal_summary: string;
  course_name: string;
  program_study: string;
  institution: string;
  lecturer_name: string;
  class_name: string;
  creator_name: string;
  creator_nim: string;
  creator_class: string;
  creator_role: string;
  creator_contribution: string;
  creator_avatar_url: string;
  creator_linkedin: string;
  creator_instagram: string;
  creator_github: string;
  figma_prototype_url: string;
  figma_prototype_embed_url: string;
  figma_design_url: string;
  test_intro: string;
  test_example_task: string;
  tester_name: string;
  tester_profile: string;
  tester_quote: string;
  tester_photo_url: string;
  test_method: string;
  test_technique: string;
  test_respondents: string;
  test_recording_method: string;
  sus_score: number;
  sus_grade: string;
  sus_interpretation: string;
  test_q1_label: string;
  test_q1_quote: string;
  test_q2_label: string;
  test_q2_quote: string;
  test_conclusion: string;
  reflection_summary: string;
  reflection_lessons: string;
  reflection_future: string;
  reflection_pivot_title: string;
  reflection_pivot_before: string;
  reflection_pivot_after: string;
  reflection_pivot_reason: string;
}

export interface TeamMember {
  id: number;
  name: string;
  nim: string;
  class_name: string;
  role: string;
  contribution: string;
  avatar_url: string;
  sort_order: number;
}

export interface DesignGoal {
  id: number;
  title: string;
  description: string;
  badge: string;
  icon_name: string;
  sort_order: number;
}

export interface EmpathizeItem {
  id: number;
  category: "methodology" | "insight" | "interview" | "observation";
  tag: string;
  title: string;
  description: string;
  evidence_note: string;
  sort_order: number;
}

export interface Persona {
  id: number;
  role_type: "Pembeli" | "Penjual";
  name: string;
  label: string;
  demographics: string;
  location_hours: string;
  bio: string;
  goals: string;
  pain_points: string;
  key_needs: string;
  sort_order: number;
}

export interface DefineItem {
  id: number;
  kind:
    | "problem_statement"
    | "hmw"
    | "priority"
    | "affinity"
    | "journey"
    | "competitor";
  code: string;
  title: string;
  description: string;
  meta_info: string;
  sort_order: number;
}

export interface IdeateItem {
  id: number;
  kind: "brainstorm" | "dot_voting" | "decision";
  code: string;
  title: string;
  description: string;
  votes: number;
  linked_hmw: string;
  sort_order: number;
}

export interface PortfolioArtifact {
  id: number;
  phase: "empathize" | "define" | "ideate" | "prototype" | "test";
  slot_key: string;
  title: string;
  subtitle: string;
  caption: string;
  next_phase_impact: string;
  embed_url: string;
  image_url: string;
  external_url: string;
  sort_order: number;
}

export interface ScenarioStep {
  id: number;
  flow_group: "pembeli" | "penjual";
  step_number: number;
  screen_title: string;
  screen_image_url: string;
  user_action: string;
  design_rationale: string;
  sort_order: number;
}

export interface TestTask {
  id: number;
  task_name: string;
  status: "Berhasil" | "Perlu Perbaikan" | "Gagal";
  completion_rate: string;
  notes: string;
  sort_order: number;
}

export interface TestRevision {
  id: number;
  title: string;
  finding_source: string;
  before_desc: string;
  after_desc: string;
  before_image_url: string;
  after_image_url: string;
  revision_status: "implemented" | "proposed";
  sort_order: number;
}

export interface ReviewerFeedback {
  id: number;
  reviewer_name: string;
  reviewer_role: string;
  phase_focus: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface FullPortfolioData {
  meta: PortfolioMeta;
  teamMembers: TeamMember[];
  designGoals: DesignGoal[];
  empathizeItems: EmpathizeItem[];
  personas: Persona[];
  defineItems: DefineItem[];
  ideateItems: IdeateItem[];
  artifacts: PortfolioArtifact[];
  scenarioSteps: ScenarioStep[];
  testTasks: TestTask[];
  testRevisions: TestRevision[];
  feedbacks: ReviewerFeedback[];
}
