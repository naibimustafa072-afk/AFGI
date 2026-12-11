export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
export type ReviewStatus = "pending" | "approved" | "rejected";
export type Availability = "remote" | "on_site" | "hybrid";
export type CollaborationStatus = "new" | "reviewing" | "responded" | "closed";

type Table<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type EngineerProfile = {
  id: string;
  full_name: string;
  discipline: string;
  country: string;
  expertise: string[];
  availability: Availability;
  portfolio_url: string | null;
  bio: string;
  status: ReviewStatus;
  is_public: boolean;
  created_at: string;
  updated_at: string;
};

export type PublicEngineerProfile = Pick<
  EngineerProfile,
  "id" | "full_name" | "discipline" | "country" | "expertise" | "availability" | "portfolio_url" | "bio" | "created_at"
>;

export type PartnerInstitution = {
  id: string;
  submitted_by: string;
  name: string;
  institution_type: string;
  country: string;
  website_url: string | null;
  summary: string;
  status: ReviewStatus;
  created_at: string;
  updated_at: string;
};

export type PublicPartnerInstitution = Pick<
  PartnerInstitution,
  "id" | "name" | "institution_type" | "country" | "website_url" | "summary" | "created_at"
>;

export type BlueprintSubmission = {
  id: string;
  submitted_by: string;
  title: string;
  sector: string;
  summary: string;
  repository_url: string;
  license: string;
  province: string;
  budget_estimate_eur: number | null;
  timeline_months: number | null;
  sustainability_score: number | null;
  technical_abstract: string;
  status: ReviewStatus;
  created_at: string;
  updated_at: string;
};

export type CollaborationInquiry = {
  id: string;
  submitted_by: string | null;
  contact_name: string;
  contact_email: string;
  organization: string;
  inquiry_type: string;
  message: string;
  status: CollaborationStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
};

export type CoordinationMeeting = {
  id: string;
  created_by: string;
  title: string;
  starts_at: string;
  meeting_url: string | null;
  notes: string;
  created_at: string;
};

export type AdminCountryParticipation = {
  country: string;
  engineers: number;
  organizations: number;
};

export type CharterSignatory = {
  id: string;
  full_name: string;
  discipline: string;
  country_code: string;
  locale: string;
  consent_public: boolean;
  status: ReviewStatus;
  signed_at: string;
};

export type PublicCharterCountryCount = {
  country_code: string;
  signatories: number;
};

export type BlueprintVote = {
  blueprint_id: string;
  voter_key: string;
  created_at: string;
};

export type PublicBlueprint = Pick<
  BlueprintSubmission,
  "id" | "title" | "sector" | "summary" | "repository_url" | "license" | "created_at" |
  "province" | "budget_estimate_eur" | "timeline_months" | "sustainability_score" | "technical_abstract"
> & { vote_count: number };

export type BlueprintPeerReview = {
  id: string;
  blueprint_id: string;
  reviewer_id: string;
  recommendation: "endorse" | "revise" | "decline";
  technical_review: string;
  created_at: string;
  updated_at: string;
};

export type PublicBlueprintPeerReview = Pick<
  BlueprintPeerReview,
  "id" | "blueprint_id" | "recommendation" | "technical_review" | "created_at"
> & { reviewer_name: string; reviewer_discipline: string };

export type ConsortiumStatus = "proposed" | "reviewing" | "active" | "completed" | "declined";

export type ProjectConsortium = {
  id: string;
  submitted_by: string;
  project_title: string;
  province: string;
  sector: string;
  institutions: string;
  technical_assistance: string;
  status: ConsortiumStatus;
  created_at: string;
  updated_at: string;
};

export type PublicProjectConsortium = Pick<
  ProjectConsortium,
  "id" | "project_title" | "province" | "sector" | "institutions" | "technical_assistance" | "status" | "created_at" | "updated_at"
>;

export type ContributorCredentialVerification = {
  id: string;
  subject_user_id: string;
  blueprint_id: string | null;
  kind: "contributor" | "blueprint_author";
  verification_hash: string;
  issued_at: string;
  display_name: string;
  blueprint_title: string | null;
};

export type AcademySession = {
  id: string;
  submitted_by: string;
  session_type: "webinar" | "workshop" | "mentorship";
  title: string;
  description: string;
  starts_at: string;
  session_url: string;
  locale: string;
  is_free: boolean;
  status: ReviewStatus;
  created_at: string;
  updated_at: string;
};

export type PublicAcademySession = Pick<
  AcademySession,
  "id" | "session_type" | "title" | "description" | "starts_at" | "session_url" | "locale" | "is_free" | "created_at"
>;

export type ObservatoryMetric = {
  id: string;
  metric_key: "solar" | "wind" | "water" | "transit";
  value: number;
  region: string;
  sector: "general" | "energy" | "water" | "rail" | "digital" | "agriculture" | "minerals" | "education";
  unit: string;
  source_title: string;
  source_url: string;
  observed_on: string;
  is_published: boolean;
  updated_by: string;
  updated_at: string;
};

export type PublicObservatoryMetric = Pick<
  ObservatoryMetric,
  "id" | "metric_key" | "value" | "region" | "sector" | "unit" | "source_title" | "source_url" | "observed_on" | "updated_at"
>;

export type Database = {
  public: {
    Tables: {
      admin_users: Table<
        { user_id: string; created_at: string },
        { user_id: string; created_at?: string },
        Record<string, never>
      >;
      engineer_profiles: Table<
        EngineerProfile,
        Pick<EngineerProfile, "id" | "full_name" | "discipline" | "country"> & Partial<EngineerProfile>,
        Partial<Omit<EngineerProfile, "id" | "created_at" | "updated_at">>
      >;
      engineer_private_details: Table<
        { user_id: string; contact_email: string; cv_url: string | null; created_at: string },
        { user_id: string; contact_email: string; cv_url?: string | null; created_at?: string },
        { contact_email?: string; cv_url?: string | null }
      >;
      partner_institutions: Table<
        PartnerInstitution,
        Pick<PartnerInstitution, "submitted_by" | "name" | "institution_type" | "country"> & Partial<PartnerInstitution>,
        Partial<Omit<PartnerInstitution, "id" | "submitted_by" | "created_at" | "updated_at">>
      >;
      blueprint_submissions: Table<
        BlueprintSubmission,
        Pick<BlueprintSubmission, "submitted_by" | "title" | "sector" | "summary" | "repository_url" | "license"> & Partial<BlueprintSubmission>,
        Partial<Omit<BlueprintSubmission, "id" | "submitted_by" | "created_at" | "updated_at">>
      >;
      blueprint_peer_reviews: Table<
        BlueprintPeerReview,
        Pick<BlueprintPeerReview, "blueprint_id" | "reviewer_id" | "recommendation" | "technical_review"> & Partial<BlueprintPeerReview>,
        Partial<Pick<BlueprintPeerReview, "recommendation" | "technical_review">>
      >;
      collaboration_inquiries: Table<
        CollaborationInquiry,
        Pick<CollaborationInquiry, "contact_name" | "contact_email" | "inquiry_type" | "message"> & Partial<CollaborationInquiry>,
        Partial<Pick<CollaborationInquiry, "status" | "admin_notes">>
      >;
      coordination_meetings: Table<
        CoordinationMeeting,
        Pick<CoordinationMeeting, "created_by" | "title" | "starts_at"> & Partial<CoordinationMeeting>,
        Partial<Omit<CoordinationMeeting, "id" | "created_by" | "created_at">>
      >;
      charter_signatories: Table<
        CharterSignatory,
        Pick<CharterSignatory, "full_name" | "discipline" | "country_code" | "locale" | "consent_public"> & Partial<CharterSignatory>,
        Partial<Pick<CharterSignatory, "status">>
      >;
      blueprint_votes: Table<
        BlueprintVote,
        Pick<BlueprintVote, "blueprint_id" | "voter_key"> & Partial<BlueprintVote>,
        Record<string, never>
      >;
      academy_sessions: Table<
        AcademySession,
        Pick<AcademySession, "submitted_by" | "session_type" | "title" | "description" | "starts_at" | "session_url" | "locale"> & Partial<AcademySession>,
        Partial<Omit<AcademySession, "id" | "submitted_by" | "created_at" | "updated_at">>
      >;
      observatory_metrics: Table<
        ObservatoryMetric,
        Pick<ObservatoryMetric, "metric_key" | "value" | "unit" | "source_title" | "source_url" | "observed_on" | "updated_by"> & Partial<ObservatoryMetric>,
        Partial<Omit<ObservatoryMetric, "id" | "updated_by" | "updated_at">>
      >;
      project_consortia: Table<
        ProjectConsortium,
        Pick<ProjectConsortium, "submitted_by" | "project_title" | "province" | "sector" | "institutions" | "technical_assistance"> & Partial<ProjectConsortium>,
        Partial<Pick<ProjectConsortium, "status">>
      >;
      contributor_credentials: Table<
        { id: string; subject_user_id: string; blueprint_id: string | null; kind: "contributor" | "blueprint_author"; verification_hash: string; issued_at: string; revoked_at: string | null },
        Record<string, never>,
        Record<string, never>
      >;
    };
    Views: {
      public_engineer_directory: {
        Row: PublicEngineerProfile;
        Relationships: [];
      };
      admin_participation_by_country: {
        Row: AdminCountryParticipation;
        Relationships: [];
      };
      public_charter_country_counts: {
        Row: PublicCharterCountryCount;
        Relationships: [];
      };
      public_blueprint_showcase: {
        Row: PublicBlueprint;
        Relationships: [];
      };
      public_academy_sessions: {
        Row: PublicAcademySession;
        Relationships: [];
      };
      public_observatory_metrics: {
        Row: PublicObservatoryMetric;
        Relationships: [];
      };
      public_partner_institutions: {
        Row: PublicPartnerInstitution;
        Relationships: [];
      };
      public_blueprint_peer_reviews: {
        Row: PublicBlueprintPeerReview;
        Relationships: [];
      };
      public_project_consortia: {
        Row: PublicProjectConsortium;
        Relationships: [];
      };
      public_credential_verifications: {
        Row: ContributorCredentialVerification;
        Relationships: [];
      };
    };
    Functions: {
      is_afgi_admin: { Args: Record<string, never>; Returns: boolean };
      get_voter_blueprint_votes: { Args: { target_voter_key: string }; Returns: { blueprint_id: string }[] };
    };
    Enums: {
      review_status: ReviewStatus;
      collaboration_status: CollaborationStatus;
      contributor_availability: Availability;
      consortium_status: ConsortiumStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};
