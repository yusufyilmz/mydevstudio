// Generated from the local database by pnpm supabase:typegen. Do not edit.
// Put custom column types in types.ts.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      _prisma_migrations: {
        Row: {
          applied_steps_count: number;
          checksum: string;
          finished_at: string | null;
          id: string;
          logs: string | null;
          migration_name: string;
          rolled_back_at: string | null;
          started_at: string;
        };
        ComputedFields: never;
        Insert: {
          applied_steps_count?: number;
          checksum: string;
          finished_at?: string | null;
          id: string;
          logs?: string | null;
          migration_name: string;
          rolled_back_at?: string | null;
          started_at?: string;
        };
        Update: {
          applied_steps_count?: number;
          checksum?: string;
          finished_at?: string | null;
          id?: string;
          logs?: string | null;
          migration_name?: string;
          rolled_back_at?: string | null;
          started_at?: string;
        };
        Relationships: [];
      };
      _ProjectToSkill: {
        Row: {
          A: string;
          B: string;
        };
        ComputedFields: never;
        Insert: {
          A: string;
          B: string;
        };
        Update: {
          A?: string;
          B?: string;
        };
        Relationships: [
          {
            foreignKeyName: "_ProjectToSkill_A_fkey";
            columns: ["A"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "_ProjectToSkill_B_fkey";
            columns: ["B"];
            isOneToOne: false;
            referencedRelation: "skills";
            referencedColumns: ["id"];
          },
        ];
      };
      achievements: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          title: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string | null;
          id: string;
          title?: string | null;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          title?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      billing_assignments: {
        Row: {
          account_id: string;
          chat_enabled: boolean;
          profile_id: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          chat_enabled?: boolean;
          profile_id: string;
        };
        Update: {
          account_id?: string;
          chat_enabled?: boolean;
          profile_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "billing_assignments_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: true;
            referencedRelation: "billing_entitlements";
            referencedColumns: ["account_id"];
          },
          {
            foreignKeyName: "billing_assignments_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "portfolio_profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      billing_customers: {
        Row: {
          account_id: string;
          checkout_id: string | null;
          checkout_key: string;
          customer_id: string | null;
          lease: string | null;
          lease_until: string | null;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          checkout_id?: string | null;
          checkout_key?: string;
          customer_id?: string | null;
          lease?: string | null;
          lease_until?: string | null;
        };
        Update: {
          account_id?: string;
          checkout_id?: string | null;
          checkout_key?: string;
          customer_id?: string | null;
          lease?: string | null;
          lease_until?: string | null;
        };
        Relationships: [];
      };
      billing_entitlements: {
        Row: {
          account_id: string;
          chat_limit: number;
          editor_limit: number;
          period_end: string;
          period_start: string;
          plan: string;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          chat_limit?: number;
          editor_limit?: number;
          period_end: string;
          period_start: string;
          plan?: string;
          status?: string;
        };
        Update: {
          account_id?: string;
          chat_limit?: number;
          editor_limit?: number;
          period_end?: string;
          period_start?: string;
          plan?: string;
          status?: string;
        };
        Relationships: [];
      };
      billing_events: {
        Row: {
          event_id: string;
          processed_at: string;
        };
        ComputedFields: never;
        Insert: {
          event_id: string;
          processed_at?: string;
        };
        Update: {
          event_id?: string;
          processed_at?: string;
        };
        Relationships: [];
      };
      billing_usage: {
        Row: {
          account_id: string;
          created_at: string;
          feature: string;
          outcome: string;
          period_start: string;
          profile_id: string;
          request_id: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          created_at?: string;
          feature: string;
          outcome?: string;
          period_start: string;
          profile_id: string;
          request_id: string;
        };
        Update: {
          account_id?: string;
          created_at?: string;
          feature?: string;
          outcome?: string;
          period_start?: string;
          profile_id?: string;
          request_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "billing_usage_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "billing_entitlements";
            referencedColumns: ["account_id"];
          },
        ];
      };
      certifications: {
        Row: {
          created_at: string;
          date: string;
          hours: string | null;
          id: string;
          name: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          date: string;
          hours?: string | null;
          id: string;
          name?: string | null;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          date?: string;
          hours?: string | null;
          id?: string;
          name?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      challenges: {
        Row: {
          created_at: string;
          id: string;
          problem: string | null;
          solution: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id: string;
          problem?: string | null;
          solution?: string | null;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          problem?: string | null;
          solution?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      characteristics: {
        Row: {
          created_at: string;
          details: string | null;
          id: string;
          name: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          details?: string | null;
          id: string;
          name?: string | null;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          details?: string | null;
          id?: string;
          name?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      companies: {
        Row: {
          created_at: string;
          id: string;
          link: string;
          name: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id: string;
          link: string;
          name: string;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          link?: string;
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      companion_feature_progress: {
        Row: {
          app: string;
          completed_at: string;
          feature_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          app: string;
          completed_at?: string;
          feature_id: string;
          user_id: string;
        };
        Update: {
          app?: string;
          completed_at?: string;
          feature_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "companion_feature_progress_app_feature_id_fkey";
            columns: ["app", "feature_id"];
            isOneToOne: false;
            referencedRelation: "companion_features";
            referencedColumns: ["app", "feature_id"];
          },
        ];
      };
      companion_features: {
        Row: {
          app: string;
          category: string;
          context: string | null;
          feature_id: string;
          message: string;
          position: number;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          app: string;
          category: string;
          context?: string | null;
          feature_id: string;
          message: string;
          position: number;
          title: string;
        };
        Update: {
          app?: string;
          category?: string;
          context?: string | null;
          feature_id?: string;
          message?: string;
          position?: number;
          title?: string;
        };
        Relationships: [];
      };
      educations: {
        Row: {
          created_at: string;
          degree: string;
          description: string | null;
          field_of_study: string;
          finished_at: string | null;
          gpa: string | null;
          id: string;
          institution: string;
          institution_link: string;
          started_at: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          degree: string;
          description?: string | null;
          field_of_study: string;
          finished_at?: string | null;
          gpa?: string | null;
          id: string;
          institution: string;
          institution_link: string;
          started_at: string;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          degree?: string;
          description?: string | null;
          field_of_study?: string;
          finished_at?: string | null;
          gpa?: string | null;
          id?: string;
          institution?: string;
          institution_link?: string;
          started_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      experiences: {
        Row: {
          achievements: string[] | null;
          companyId: string | null;
          created_at: string;
          finished_at: string | null;
          id: string;
          role: string;
          started_at: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          achievements?: string[] | null;
          companyId?: string | null;
          created_at?: string;
          finished_at?: string | null;
          id: string;
          role: string;
          started_at: string;
          updated_at: string;
        };
        Update: {
          achievements?: string[] | null;
          companyId?: string | null;
          created_at?: string;
          finished_at?: string | null;
          id?: string;
          role?: string;
          started_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "experiences_companyId_fkey";
            columns: ["companyId"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      fitness_tasks: {
        Row: {
          archived: boolean;
          date: string | null;
          details: NonNullable<Json>;
          id: string;
          kind: string;
          notes: string;
          parent_id: string | null;
          position: number;
          scope: string;
          source_task_id: string | null;
          status: string;
          time: string | null;
          title: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          archived?: boolean;
          date?: string | null;
          details: NonNullable<Json>;
          id: string;
          kind: string;
          notes?: string;
          parent_id?: string | null;
          position: number;
          scope: string;
          source_task_id?: string | null;
          status?: string;
          time?: string | null;
          title: string;
          user_id: string;
        };
        Update: {
          archived?: boolean;
          date?: string | null;
          details?: NonNullable<Json>;
          id?: string;
          kind?: string;
          notes?: string;
          parent_id?: string | null;
          position?: number;
          scope?: string;
          source_task_id?: string | null;
          status?: string;
          time?: string | null;
          title?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "fitness_tasks_parent_fk";
            columns: ["user_id", "parent_id"];
            isOneToOne: false;
            referencedRelation: "fitness_tasks";
            referencedColumns: ["user_id", "id"];
          },
          {
            foreignKeyName: "fitness_tasks_user_id_task_workspaces_user_id_fk";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "task_workspaces";
            referencedColumns: ["user_id"];
          },
        ];
      };
      fitness_workspaces: {
        Row: {
          data: NonNullable<Json>;
          revision: number;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          data: NonNullable<Json>;
          revision?: number;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          data?: NonNullable<Json>;
          revision?: number;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      job_alert_addresses: {
        Row: {
          token: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          token?: string;
          user_id: string;
        };
        Update: {
          token?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      job_alert_imports: {
        Row: {
          id: string;
          listing: NonNullable<Json>;
          received_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id: string;
          listing: NonNullable<Json>;
          received_at?: string;
          user_id: string;
        };
        Update: {
          id?: string;
          listing?: NonNullable<Json>;
          received_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      job_applications: {
        Row: {
          draft: Json | null;
          listing_id: string;
          status: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          draft?: Json | null;
          listing_id: string;
          status?: string;
          updated_at?: string;
          user_id?: string;
        };
        Update: {
          draft?: Json | null;
          listing_id?: string;
          status?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "job_applications_user_id_listing_id_fkey";
            columns: ["user_id", "listing_id"];
            isOneToOne: true;
            referencedRelation: "job_matches";
            referencedColumns: ["user_id", "listing_id"];
          },
        ];
      };
      job_import_reports: {
        Row: {
          automation_title: string;
          created_at: string;
          duplicate_count: number;
          generated_at: string | null;
          id: string;
          job_count: number;
          new_count: number;
          source: string;
          summary: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          automation_title: string;
          created_at?: string;
          duplicate_count: number;
          generated_at?: string | null;
          id?: string;
          job_count: number;
          new_count: number;
          source: string;
          summary: string;
          user_id: string;
        };
        Update: {
          automation_title?: string;
          created_at?: string;
          duplicate_count?: number;
          generated_at?: string | null;
          id?: string;
          job_count?: number;
          new_count?: number;
          source?: string;
          summary?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      job_listings: {
        Row: {
          id: string;
          listing: NonNullable<Json>;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id: string;
          listing: NonNullable<Json>;
          user_id: string;
        };
        Update: {
          id?: string;
          listing?: NonNullable<Json>;
          user_id?: string;
        };
        Relationships: [];
      };
      job_matches: {
        Row: {
          created_at: string;
          cv_revision: number;
          explanation: NonNullable<Json>;
          listing_id: string;
          notified_at: string | null;
          score: number | null;
          state: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          cv_revision: number;
          explanation: NonNullable<Json>;
          listing_id: string;
          notified_at?: string | null;
          score?: number | null;
          state?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          cv_revision?: number;
          explanation?: NonNullable<Json>;
          listing_id?: string;
          notified_at?: string | null;
          score?: number | null;
          state?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "job_matches_user_id_listing_id_fkey";
            columns: ["user_id", "listing_id"];
            isOneToOne: true;
            referencedRelation: "job_listings";
            referencedColumns: ["user_id", "id"];
          },
        ];
      };
      job_provider_usage: {
        Row: {
          market: string;
          provider: string;
          requests: number;
          usage_day: string;
        };
        ComputedFields: never;
        Insert: {
          market: string;
          provider: string;
          requests?: number;
          usage_day: string;
        };
        Update: {
          market?: string;
          provider?: string;
          requests?: number;
          usage_day?: string;
        };
        Relationships: [];
      };
      job_push_deliveries: {
        Row: {
          attempt: number;
          available_at: string;
          device_id: string;
          id: string;
          lease: string | null;
        };
        ComputedFields: never;
        Insert: {
          attempt?: number;
          available_at?: string;
          device_id: string;
          id?: string;
          lease?: string | null;
        };
        Update: {
          attempt?: number;
          available_at?: string;
          device_id?: string;
          id?: string;
          lease?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "job_push_deliveries_device_id_fkey";
            columns: ["device_id"];
            isOneToOne: false;
            referencedRelation: "job_push_devices";
            referencedColumns: ["id"];
          },
        ];
      };
      job_push_devices: {
        Row: {
          id: string;
          subscription: NonNullable<Json>;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id: string;
          subscription: NonNullable<Json>;
          user_id: string;
        };
        Update: {
          id?: string;
          subscription?: NonNullable<Json>;
          user_id?: string;
        };
        Relationships: [];
      };
      job_scan_runs: {
        Row: {
          created_at: string;
          examined: number;
          id: string;
          issues: string[];
          matched: number;
          search_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          examined: number;
          id?: string;
          issues: string[];
          matched: number;
          search_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          examined?: number;
          id?: string;
          issues?: string[];
          matched?: number;
          search_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "job_scan_runs_user_id_search_id_fkey";
            columns: ["user_id", "search_id"];
            isOneToOne: false;
            referencedRelation: "job_searches";
            referencedColumns: ["user_id", "id"];
          },
        ];
      };
      job_searches: {
        Row: {
          due_at: string;
          enabled: boolean;
          failures: number;
          filters: NonNullable<Json>;
          hours: number;
          id: string;
          lease: string | null;
          name: string;
          threshold: number;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          due_at?: string;
          enabled?: boolean;
          failures?: number;
          filters: NonNullable<Json>;
          hours: number;
          id?: string;
          lease?: string | null;
          name: string;
          threshold: number;
          user_id?: string;
        };
        Update: {
          due_at?: string;
          enabled?: boolean;
          failures?: number;
          filters?: NonNullable<Json>;
          hours?: number;
          id?: string;
          lease?: string | null;
          name?: string;
          threshold?: number;
          user_id?: string;
        };
        Relationships: [];
      };
      languages: {
        Row: {
          created_at: string;
          id: string;
          name: string | null;
          proficiency: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id: string;
          name?: string | null;
          proficiency?: string | null;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string | null;
          proficiency?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      notification_deliveries: {
        Row: {
          app_id: string;
          attempts: number;
          device_id: string;
          event_id: string;
          lease: string | null;
          lease_until: string | null;
          next_attempt: string;
          state: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          app_id: string;
          attempts?: number;
          device_id: string;
          event_id: string;
          lease?: string | null;
          lease_until?: string | null;
          next_attempt?: string;
          state?: string;
          user_id: string;
        };
        Update: {
          app_id?: string;
          attempts?: number;
          device_id?: string;
          event_id?: string;
          lease?: string | null;
          lease_until?: string | null;
          next_attempt?: string;
          state?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notification_deliveries_device_id_user_id_app_id_fkey";
            columns: ["device_id", "user_id", "app_id"];
            isOneToOne: false;
            referencedRelation: "notification_devices";
            referencedColumns: ["id", "user_id", "app_id"];
          },
          {
            foreignKeyName: "notification_deliveries_event_id_user_id_app_id_fkey";
            columns: ["event_id", "user_id", "app_id"];
            isOneToOne: false;
            referencedRelation: "notification_events";
            referencedColumns: ["id", "user_id", "app_id"];
          },
        ];
      };
      notification_devices: {
        Row: {
          app_id: string;
          enabled: boolean;
          endpoint_hash: string;
          id: string;
          subscription: NonNullable<Json>;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          app_id: string;
          enabled?: boolean;
          endpoint_hash: string;
          id?: string;
          subscription: NonNullable<Json>;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          app_id?: string;
          enabled?: boolean;
          endpoint_hash?: string;
          id?: string;
          subscription?: NonNullable<Json>;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      notification_events: {
        Row: {
          app_id: string;
          created_at: string;
          dedupe_key: string;
          expires_at: string;
          id: string;
          kind: string;
          message: NonNullable<Json>;
          source_revision: number | null;
          topic: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          app_id: string;
          created_at?: string;
          dedupe_key: string;
          expires_at?: string;
          id?: string;
          kind: string;
          message: NonNullable<Json>;
          source_revision?: number | null;
          topic: string;
          user_id: string;
        };
        Update: {
          app_id?: string;
          created_at?: string;
          dedupe_key?: string;
          expires_at?: string;
          id?: string;
          kind?: string;
          message?: NonNullable<Json>;
          source_revision?: number | null;
          topic?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      portfolio_cv_variants: {
        Row: {
          owner_id: string;
          revision: number;
          updated_at: string;
          variants: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          owner_id: string;
          revision?: number;
          updated_at?: string;
          variants?: NonNullable<Json>;
        };
        Update: {
          owner_id?: string;
          revision?: number;
          updated_at?: string;
          variants?: NonNullable<Json>;
        };
        Relationships: [];
      };
      portfolio_profile_history: {
        Row: {
          created_at: string;
          document: NonNullable<Json>;
          profile_id: string;
          revision: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          document: NonNullable<Json>;
          profile_id: string;
          revision: number;
        };
        Update: {
          created_at?: string;
          document?: NonNullable<Json>;
          profile_id?: string;
          revision?: number;
        };
        Relationships: [
          {
            foreignKeyName: "portfolio_profile_history_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "portfolio_profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      portfolio_profiles: {
        Row: {
          document: NonNullable<Json>;
          id: string;
          is_public: boolean;
          managed_by: string | null;
          owner_id: string | null;
          revision: number;
          updated_at: string;
          username: string;
        };
        ComputedFields: never;
        Insert: {
          document: NonNullable<Json>;
          id?: string;
          is_public?: boolean;
          managed_by?: string | null;
          owner_id?: string | null;
          revision?: number;
          updated_at?: string;
          username?: string;
        };
        Update: {
          document?: NonNullable<Json>;
          id?: string;
          is_public?: boolean;
          managed_by?: string | null;
          owner_id?: string | null;
          revision?: number;
          updated_at?: string;
          username?: string;
        };
        Relationships: [];
      };
      portfolio_public_cvs: {
        Row: {
          document: NonNullable<Json>;
          id: string;
          revision: number;
          updated_at: string;
          username: string;
          visibility: string | null;
        };
        ComputedFields: never;
        Insert: {
          document: NonNullable<Json>;
          id: string;
          revision: number;
          updated_at?: string;
          username: string;
          visibility?: never;
        };
        Update: {
          document?: NonNullable<Json>;
          id?: string;
          revision?: number;
          updated_at?: string;
          username?: string;
          visibility?: never;
        };
        Relationships: [
          {
            foreignKeyName: "portfolio_public_cvs_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "portfolio_profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      portfolio_publications: {
        Row: {
          document: NonNullable<Json>;
          id: string;
          revision: number;
          updated_at: string;
          username: string;
          visibility: string | null;
        };
        ComputedFields: never;
        Insert: {
          document: NonNullable<Json>;
          id: string;
          revision: number;
          updated_at?: string;
          username: string;
          visibility?: never;
        };
        Update: {
          document?: NonNullable<Json>;
          id?: string;
          revision?: number;
          updated_at?: string;
          username?: string;
          visibility?: never;
        };
        Relationships: [
          {
            foreignKeyName: "portfolio_publications_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "portfolio_profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      portfolio_section_templates: {
        Row: {
          owner_id: string;
          revision: number;
          templates: NonNullable<Json>;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          owner_id: string;
          revision?: number;
          templates?: NonNullable<Json>;
          updated_at?: string;
        };
        Update: {
          owner_id?: string;
          revision?: number;
          templates?: NonNullable<Json>;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          companyId: string | null;
          created_at: string;
          description: string;
          experienceId: string | null;
          id: string;
          image_url: string | null;
          link: string | null;
          public: boolean;
          role: string;
          title: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          companyId?: string | null;
          created_at?: string;
          description: string;
          experienceId?: string | null;
          id: string;
          image_url?: string | null;
          link?: string | null;
          public?: boolean;
          role: string;
          title: string;
          updated_at: string;
        };
        Update: {
          companyId?: string | null;
          created_at?: string;
          description?: string;
          experienceId?: string | null;
          id?: string;
          image_url?: string | null;
          link?: string | null;
          public?: boolean;
          role?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "projects_companyId_fkey";
            columns: ["companyId"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "projects_experienceId_fkey";
            columns: ["experienceId"];
            isOneToOne: false;
            referencedRelation: "experiences";
            referencedColumns: ["id"];
          },
        ];
      };
      referrals: {
        Row: {
          contact_info: string | null;
          created_at: string;
          feedback: string | null;
          id: string;
          name: string | null;
          recommendation: string | null;
          relationship: string | null;
          session_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          contact_info?: string | null;
          created_at?: string;
          feedback?: string | null;
          id?: string;
          name?: string | null;
          recommendation?: string | null;
          relationship?: string | null;
          session_id: string;
          updated_at: string;
        };
        Update: {
          contact_info?: string | null;
          created_at?: string;
          feedback?: string | null;
          id?: string;
          name?: string | null;
          recommendation?: string | null;
          relationship?: string | null;
          session_id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          comment: string | null;
          created_at: string;
          id: string;
          referral_id: string;
          state: Database["public"]["Enums"]["ReviewState"];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          comment?: string | null;
          created_at?: string;
          id: string;
          referral_id: string;
          state?: Database["public"]["Enums"]["ReviewState"];
          updated_at: string;
        };
        Update: {
          comment?: string | null;
          created_at?: string;
          id?: string;
          referral_id?: string;
          state?: Database["public"]["Enums"]["ReviewState"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "reviews_referral_id_fkey";
            columns: ["referral_id"];
            isOneToOne: false;
            referencedRelation: "referrals";
            referencedColumns: ["id"];
          },
        ];
      };
      site_page_revisions: {
        Row: {
          created_at: string;
          document: NonNullable<Json>;
          owner_id: string;
          page_id: string;
          request: NonNullable<Json>;
          request_id: string;
          revision: number;
          sections: NonNullable<Json>;
          site_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          document: NonNullable<Json>;
          owner_id: string;
          page_id: string;
          request: NonNullable<Json>;
          request_id: string;
          revision: number;
          sections: NonNullable<Json>;
          site_id: string;
        };
        Update: {
          created_at?: string;
          document?: NonNullable<Json>;
          owner_id?: string;
          page_id?: string;
          request?: NonNullable<Json>;
          request_id?: string;
          revision?: number;
          sections?: NonNullable<Json>;
          site_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "site_page_revisions_page_id_site_id_owner_id_fkey";
            columns: ["page_id", "site_id", "owner_id"];
            isOneToOne: false;
            referencedRelation: "site_pages";
            referencedColumns: ["id", "site_id", "owner_id"];
          },
        ];
      };
      site_pages: {
        Row: {
          archived_at: string | null;
          document: NonNullable<Json>;
          id: string;
          owner_id: string;
          revision: number;
          site_id: string;
          slug: string;
        };
        ComputedFields: never;
        Insert: {
          archived_at?: string | null;
          document: NonNullable<Json>;
          id?: string;
          owner_id?: string;
          revision?: number;
          site_id: string;
          slug: string;
        };
        Update: {
          archived_at?: string | null;
          document?: NonNullable<Json>;
          id?: string;
          owner_id?: string;
          revision?: number;
          site_id?: string;
          slug?: string;
        };
        Relationships: [
          {
            foreignKeyName: "site_pages_site_id_owner_id_fkey";
            columns: ["site_id", "owner_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id", "owner_id"];
          },
        ];
      };
      site_sections: {
        Row: {
          document: NonNullable<Json>;
          id: string;
          owner_id: string;
          page_id: string;
          site_id: string;
        };
        ComputedFields: never;
        Insert: {
          document: NonNullable<Json>;
          id?: string;
          owner_id?: string;
          page_id: string;
          site_id: string;
        };
        Update: {
          document?: NonNullable<Json>;
          id?: string;
          owner_id?: string;
          page_id?: string;
          site_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "site_sections_page_id_site_id_owner_id_fkey";
            columns: ["page_id", "site_id", "owner_id"];
            isOneToOne: false;
            referencedRelation: "site_pages";
            referencedColumns: ["id", "site_id", "owner_id"];
          },
        ];
      };
      sites: {
        Row: {
          active_release_id: string | null;
          archived_at: string | null;
          handle: string | null;
          id: string;
          owner_id: string;
          release_epoch: number;
          settings: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          active_release_id?: string | null;
          archived_at?: string | null;
          handle?: string | null;
          id?: string;
          owner_id?: string;
          release_epoch?: number;
          settings: NonNullable<Json>;
        };
        Update: {
          active_release_id?: string | null;
          archived_at?: string | null;
          handle?: string | null;
          id?: string;
          owner_id?: string;
          release_epoch?: number;
          settings?: NonNullable<Json>;
        };
        Relationships: [];
      };
      skills: {
        Row: {
          created_at: string;
          experience_year: string | null;
          id: string;
          name: string | null;
          type: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          experience_year?: string | null;
          id: string;
          name?: string | null;
          type: string;
          updated_at: string;
        };
        Update: {
          created_at?: string;
          experience_year?: string | null;
          id?: string;
          name?: string | null;
          type?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      studio_account_preferences: {
        Row: {
          key: string;
          user_id: string;
          value: Json | null;
        };
        ComputedFields: never;
        Insert: {
          key: string;
          user_id: string;
          value?: Json | null;
        };
        Update: {
          key?: string;
          user_id?: string;
          value?: Json | null;
        };
        Relationships: [];
      };
      studio_calendar_tasks: {
        Row: {
          completed: boolean;
          day: string;
          description: string;
          id: string;
          revision: number;
          start_time: string | null;
          title: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          completed?: boolean;
          day: string;
          description?: string;
          id?: string;
          revision?: number;
          start_time?: string | null;
          title: string;
          user_id: string;
        };
        Update: {
          completed?: boolean;
          day?: string;
          description?: string;
          id?: string;
          revision?: number;
          start_time?: string | null;
          title?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      task_day_overrides: {
        Row: {
          date: string;
          diet_task_id: string;
          user_id: string;
          workout_task_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          date: string;
          diet_task_id: string;
          user_id: string;
          workout_task_id?: string | null;
        };
        Update: {
          date?: string;
          diet_task_id?: string;
          user_id?: string;
          workout_task_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "task_day_overrides_user_id_task_workspaces_user_id_fk";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "task_workspaces";
            referencedColumns: ["user_id"];
          },
        ];
      };
      task_diet_rotation: {
        Row: {
          position: number;
          task_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          position: number;
          task_id: string;
          user_id: string;
        };
        Update: {
          position?: number;
          task_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "task_diet_rotation_user_id_task_id_fitness_tasks_user_id_id_fk";
            columns: ["user_id", "task_id"];
            isOneToOne: false;
            referencedRelation: "fitness_tasks";
            referencedColumns: ["user_id", "id"];
          },
        ];
      };
      task_meal_choices: {
        Row: {
          date: string;
          group_id: string;
          id: string;
          ingredient_key: string;
          meal_source_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          date: string;
          group_id: string;
          id: string;
          ingredient_key: string;
          meal_source_id: string;
          user_id: string;
        };
        Update: {
          date?: string;
          group_id?: string;
          id?: string;
          ingredient_key?: string;
          meal_source_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "task_meal_choices_user_id_task_workspaces_user_id_fk";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "task_workspaces";
            referencedColumns: ["user_id"];
          },
        ];
      };
      task_meal_ingredients: {
        Row: {
          group_id: string;
          id: string;
          ingredient_key: string;
          is_choice: boolean;
          meal_task_id: string;
          name: string;
          note: string;
          optional: boolean;
          position: number;
          quantity_max: number | null;
          quantity_min: number | null;
          unit: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          group_id: string;
          id: string;
          ingredient_key: string;
          is_choice: boolean;
          meal_task_id: string;
          name: string;
          note: string;
          optional: boolean;
          position: number;
          quantity_max?: number | null;
          quantity_min?: number | null;
          unit: string;
          user_id: string;
        };
        Update: {
          group_id?: string;
          id?: string;
          ingredient_key?: string;
          is_choice?: boolean;
          meal_task_id?: string;
          name?: string;
          note?: string;
          optional?: boolean;
          position?: number;
          quantity_max?: number | null;
          quantity_min?: number | null;
          unit?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "task_meal_ingredients_user_id_meal_task_id_fitness_tasks_user_i";
            columns: ["user_id", "meal_task_id"];
            isOneToOne: false;
            referencedRelation: "fitness_tasks";
            referencedColumns: ["user_id", "id"];
          },
        ];
      };
      task_schedules: {
        Row: {
          id: string;
          task_id: string;
          time: string;
          user_id: string;
          weekdays: number[];
        };
        ComputedFields: never;
        Insert: {
          id: string;
          task_id: string;
          time: string;
          user_id: string;
          weekdays: number[];
        };
        Update: {
          id?: string;
          task_id?: string;
          time?: string;
          user_id?: string;
          weekdays?: number[];
        };
        Relationships: [
          {
            foreignKeyName: "task_schedules_user_id_task_id_fitness_tasks_user_id_id_fk";
            columns: ["user_id", "task_id"];
            isOneToOne: false;
            referencedRelation: "fitness_tasks";
            referencedColumns: ["user_id", "id"];
          },
        ];
      };
      task_weight_entries: {
        Row: {
          date: string;
          user_id: string;
          value: number;
        };
        ComputedFields: never;
        Insert: {
          date: string;
          user_id: string;
          value: number;
        };
        Update: {
          date?: string;
          user_id?: string;
          value?: number;
        };
        Relationships: [
          {
            foreignKeyName: "task_weight_entries_user_id_task_workspaces_user_id_fk";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "task_workspaces";
            referencedColumns: ["user_id"];
          },
        ];
      };
      task_workspaces: {
        Row: {
          lead_minutes: number;
          name: string;
          protein_target: number;
          reminders: boolean;
          revision: number;
          rotation_start: string;
          timezone: string;
          updated_at: string;
          user_id: string;
          water_target: number;
        };
        ComputedFields: never;
        Insert: {
          lead_minutes?: number;
          name: string;
          protein_target: number;
          reminders?: boolean;
          revision?: number;
          rotation_start: string;
          timezone: string;
          updated_at?: string;
          user_id: string;
          water_target: number;
        };
        Update: {
          lead_minutes?: number;
          name?: string;
          protein_target?: number;
          reminders?: boolean;
          revision?: number;
          rotation_start?: string;
          timezone?: string;
          updated_at?: string;
          user_id?: string;
          water_target?: number;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      accept_linkedin_alert: {
        Args: {
          account_id: string;
          cv_version: number;
          import_id: string;
          match_explanation: Json;
          match_score: number;
          reviewed_listing: Json;
        };
        Returns: boolean;
      };
      cancel_portfolio_schedule: {
        Args: { profile_id: string; schedule_id: string };
        Returns: boolean;
      };
      claim_billing: { Args: { p_account: string; p_lease: string }; Returns: boolean };
      claim_job_push: {
        Args: { batch_size: number };
        Returns: {
          attempt: number;
          id: string;
          lease: string;
          subscription: Json;
        }[];
      };
      claim_job_search: {
        Args: Record<PropertyKey, never>;
        Returns: {
          due_at: string;
          enabled: boolean;
          failures: number;
          filters: NonNullable<Json>;
          hours: number;
          id: string;
          lease: string | null;
          name: string;
          threshold: number;
          user_id: string;
        }[];
        SetofOptions: {
          from: "*";
          to: "job_searches";
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      commit_billing: {
        Args: { p_account: string; p_event: string; p_lease: string; p_state: Json };
        Returns: boolean;
      };
      enqueue_linkedin_alert: {
        Args: { address_token: string; candidates: Json; verified_sender: string };
        Returns: number;
      };
      execute_portfolio_schedules: { Args: Record<PropertyKey, never>; Returns: number };
      finish_job_push: {
        Args: { claim: string; delivery_id: string; outcome: string };
        Returns: undefined;
      };
      finish_job_search: {
        Args: {
          claim: string;
          examined_count: number;
          issues_found: string[];
          results: Json;
          search: string;
          should_retry: boolean;
        };
        Returns: boolean;
      };
      is_portfolio_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      manage_site_page: {
        Args: {
          operation: string;
          page_slug?: string;
          page_title?: string;
          replacement_home?: string;
          target_page?: string;
          target_site: string;
        };
        Returns: string;
      };
      pageforge_allocate: {
        Args: { input: Json; operation: string; request_id: string; template_draft?: Json };
        Returns: string;
      };
      pageforge_apply_template: {
        Args: {
          site_settings: Json;
          target_handle: string;
          target_site?: string;
          template_key: string;
          template_pages: Json;
        };
        Returns: string;
      };
      pageforge_change_domain: {
        Args: { hostname?: string; operation: string; target_site: string };
        Returns: Json;
      };
      pageforge_change_release: {
        Args: {
          change_kind: string;
          change_request: string;
          restore_release?: string;
          review_token: string;
          target_site: string;
        };
        Returns: Json;
      };
      pageforge_collection_drafts: { Args: { target_site: string }; Returns: Json };
      pageforge_domain_claim: { Args: { target_site: string }; Returns: Json };
      pageforge_domain_route: {
        Args: { hostname?: string; target_handle?: string };
        Returns: Json;
      };
      pageforge_finish_domain: {
        Args: { challenge: string; hostname: string; matches: boolean; target_site: string };
        Returns: boolean;
      };
      pageforge_list_assets: { Args: { target_site: string }; Returns: Json };
      pageforge_list_presets: { Args: { target_site: string }; Returns: Json };
      pageforge_manage_definition: {
        Args: {
          expected_revision: number;
          payload: Json;
          record_kind: string;
          target_id: string;
          target_page: string;
          target_site: string;
        };
        Returns: number;
      };
      pageforge_operator_withdraw: {
        Args: { expected_release: string; target_site: string };
        Returns: boolean;
      };
      pageforge_public_paths: { Args: Record<PropertyKey, never>; Returns: Json };
      pageforge_read_builder_record: {
        Args: { record_kind: string; target_id: string; target_site: string };
        Returns: Json;
      };
      pageforge_read_collection: {
        Args: {
          collection_slug: string;
          entry_slug?: string;
          filter_tag?: string;
          page_number?: number;
          target_handle: string;
          target_page?: string;
        };
        Returns: Json;
      };
      pageforge_read_draft_asset: {
        Args: { target_asset: string; target_site: string };
        Returns: string;
      };
      pageforge_read_draft_motion: {
        Args: { target_asset: string; target_site: string };
        Returns: string;
      };
      pageforge_read_public_asset: {
        Args: { target_asset: string; target_handle: string };
        Returns: string;
      };
      pageforge_read_public_motion: {
        Args: { target_asset: string; target_handle: string };
        Returns: string;
      };
      pageforge_read_release: {
        Args: { target_handle: string; target_path: string };
        Returns: Json;
      };
      pageforge_release_review: { Args: { target_site: string }; Returns: Json };
      pageforge_report_release: {
        Args: { report_reason: string; target_handle: string };
        Returns: boolean;
      };
      pageforge_restore_draft_page: {
        Args: { target_page: string; target_site: string };
        Returns: string;
      };
      pageforge_save_builder_record: {
        Args: {
          base_page_revision: number;
          expected_revision: number;
          payload: Json;
          target_id: string;
          target_site: string;
        };
        Returns: number;
      };
      pageforge_save_starter_design: {
        Args: {
          base_page_revision: number;
          payload: Json;
          target_page: string;
          target_site: string;
        };
        Returns: number;
      };
      pageforge_set_page_audience: {
        Args: { page_audience: string; review_token: string; target_page: string; target_site: string };
        Returns: boolean;
      };
      pageforge_set_asset_approval: {
        Args: { approved: boolean; target_asset: string; target_site: string };
        Returns: boolean;
      };
      pageforge_upload_asset: {
        Args: { asset_label: string; png_base64: string; target_site: string };
        Returns: string;
      };
      pageforge_upload_motion: {
        Args: {
          asset_label: string;
          mp4_base64: string;
          png_base64: string;
          request_id: string;
          target_site: string;
        };
        Returns: string;
      };
      pageforge_usage: { Args: { target_site?: string }; Returns: Json };
      pageforge_write_collection: {
        Args: {
          collection_slug: string;
          entry_slug: string;
          expected_revision: number;
          input: Json;
          target_site: string;
        };
        Returns: number;
      };
      portfolio_access_status: { Args: { requested_username: string }; Returns: Json };
      portfolio_password_record: { Args: { profile_id: string }; Returns: Json };
      portfolio_schedule_status: { Args: { profile_id: string }; Returns: Json };
      publish_portfolio_with_password: {
        Args: { expected_revision: number; password_digest: string; profile_id: string };
        Returns: number;
      };
      read_protected_publication: {
        Args: { access_version: string; profile_id: string; surface: string };
        Returns: Json;
      };
      reserve_job_provider_request: {
        Args: { country: string; daily_limit: number; source: string };
        Returns: boolean;
      };
      reserve_portfolio_access_attempt: { Args: { request_bucket: string }; Returns: boolean };
      reserve_premium_usage: {
        Args: { p_account: string; p_feature: string; p_profile: string; p_request: string };
        Returns: boolean;
      };
      resolve_published_username: {
        Args: { requested_username: string };
        Returns: {
          id: string;
          username: string;
        }[];
      };
      reviewed_builder_page_change: {
        Args: {
          expected_builder_revision: number;
          expected_revision: number;
          operation: string;
          page_slug?: string;
          page_title?: string;
          target_page: string;
          target_site: string;
        };
        Returns: string;
      };
      reviewed_site_page_change: {
        Args: {
          expected_revision: number;
          operation: string;
          page_slug?: string;
          page_title?: string;
          target_page: string;
          target_site: string;
        };
        Returns: string;
      };
      save_site_page: {
        Args: {
          edit_request: Json;
          edit_request_id: string;
          expected_revision: number;
          next_document: Json;
          next_sections: Json;
          target_page: string;
          target_site: string;
        };
        Returns: Json;
      };
      schedule_portfolio_publication: {
        Args: { expected_revision: number; profile_id: string; run_at: string; timezone: string };
        Returns: string;
      };
      set_portfolio_publication: {
        Args: { expected_revision: number; profile_id: string; publish: boolean };
        Returns: number;
      };
      transfer_managed_portfolio: {
        Args: { expected_revision: number; profile_id: string; target_email: string };
        Returns: Json;
      };
    };
    Enums: {
      ReviewState: "PENDING" | "APPROVED" | "REJECTED";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      ReviewState: ["PENDING", "APPROVED", "REJECTED"],
    },
  },
} as const;
