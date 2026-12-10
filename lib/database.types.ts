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

export type BlueprintSubmission = {
  id: string;
  submitted_by: string;
  title: string;
  sector: string;
  summary: string;
  repository_url: string;
  license: string;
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
    };
    Functions: {
      is_afgi_admin: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: {
      review_status: ReviewStatus;
      collaboration_status: CollaborationStatus;
      contributor_availability: Availability;
    };
    CompositeTypes: Record<string, never>;
  };
};
