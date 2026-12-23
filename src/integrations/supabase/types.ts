export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      _archived_anubis_entity_memory: {
        Row: {
          content: string | null
          created_at: string
          entity_name: string | null
          id: string
          memory_summary: string | null
          memory_type: string | null
          metadata: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          memory_summary?: string | null
          memory_type?: string | null
          metadata?: Json | null
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          memory_summary?: string | null
          memory_type?: string | null
          metadata?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      _archived_anubis_pattern_log: {
        Row: {
          confidence: number | null
          created_at: string
          entity_name: string | null
          id: string
          metadata: Json | null
          pattern_fingerprint: string | null
          pattern_type: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          pattern_fingerprint?: string | null
          pattern_type?: string | null
        }
        Update: {
          confidence?: number | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          pattern_fingerprint?: string | null
          pattern_type?: string | null
        }
        Relationships: []
      }
      _archived_darkweb_agents: {
        Row: {
          agent_name: string | null
          created_at: string
          id: string
          metadata: Json | null
          results: Json | null
          started_at: string | null
          status: string | null
          target: string | null
        }
        ComputedFields: never
        Insert: {
          agent_name?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          results?: Json | null
          started_at?: string | null
          status?: string | null
          target?: string | null
        }
        Update: {
          agent_name?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          results?: Json | null
          started_at?: string | null
          status?: string | null
          target?: string | null
        }
        Relationships: []
      }
      _archived_employee_scan_queue: {
        Row: {
          completed_at: string | null
          created_at: string
          employee_id: string | null
          error_message: string | null
          id: string
          priority: number | null
          started_at: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          employee_id?: string | null
          error_message?: string | null
          id?: string
          priority?: number | null
          started_at?: string | null
          status?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          employee_id?: string | null
          error_message?: string | null
          id?: string
          priority?: number | null
          started_at?: string | null
          status?: string | null
        }
        Relationships: []
      }
      _archived_eris_attack_simulations: {
        Row: {
          attack_vector: string | null
          created_at: string
          id: string
          metadata: Json | null
          origin_source: string | null
          scenario_description: string | null
          status: string | null
          target_entity: string | null
          threat_score: number | null
        }
        ComputedFields: never
        Insert: {
          attack_vector?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          origin_source?: string | null
          scenario_description?: string | null
          status?: string | null
          target_entity?: string | null
          threat_score?: number | null
        }
        Update: {
          attack_vector?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          origin_source?: string | null
          scenario_description?: string | null
          status?: string | null
          target_entity?: string | null
          threat_score?: number | null
        }
        Relationships: []
      }
      _archived_eris_response_strategies: {
        Row: {
          created_at: string
          effectiveness_score: number | null
          executed: boolean | null
          gpt_recommendation: string | null
          id: string
          metadata: Json | null
          simulation_id: string | null
          strategy_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          effectiveness_score?: number | null
          executed?: boolean | null
          gpt_recommendation?: string | null
          id?: string
          metadata?: Json | null
          simulation_id?: string | null
          strategy_type?: string | null
        }
        Update: {
          created_at?: string
          effectiveness_score?: number | null
          executed?: boolean | null
          gpt_recommendation?: string | null
          id?: string
          metadata?: Json | null
          simulation_id?: string | null
          strategy_type?: string | null
        }
        Relationships: []
      }
      _archived_genesis_entities: {
        Row: {
          created_at: string
          entity_type: string | null
          id: string
          metadata: Json | null
          name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_type?: string | null
          id?: string
          metadata?: Json | null
          name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          entity_type?: string | null
          id?: string
          metadata?: Json | null
          name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      _archived_graveyard_simulations: {
        Row: {
          created_at: string
          expected_trigger_module: string | null
          id: string
          injected_at: string | null
          leak_title: string | null
          suppression_status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expected_trigger_module?: string | null
          id?: string
          injected_at?: string | null
          leak_title?: string | null
          suppression_status?: string | null
        }
        Update: {
          created_at?: string
          expected_trigger_module?: string | null
          id?: string
          injected_at?: string | null
          leak_title?: string | null
          suppression_status?: string | null
        }
        Relationships: []
      }
      _archived_llm_watchdog_logs: {
        Row: {
          created_at: string
          entity_name: string | null
          id: string
          llm_provider: string | null
          metadata: Json | null
          query: string | null
          response: string | null
          risk_level: string | null
          timestamp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_name?: string | null
          id?: string
          llm_provider?: string | null
          metadata?: Json | null
          query?: string | null
          response?: string | null
          risk_level?: string | null
          timestamp?: string | null
        }
        Update: {
          created_at?: string
          entity_name?: string | null
          id?: string
          llm_provider?: string | null
          metadata?: Json | null
          query?: string | null
          response?: string | null
          risk_level?: string | null
          timestamp?: string | null
        }
        Relationships: []
      }
      _archived_multilingual_threats: {
        Row: {
          content: string | null
          created_at: string
          detected_at: string | null
          entity_name: string | null
          id: string
          language: string | null
          metadata: Json | null
          severity: string | null
          source: string | null
          translated_content: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          detected_at?: string | null
          entity_name?: string | null
          id?: string
          language?: string | null
          metadata?: Json | null
          severity?: string | null
          source?: string | null
          translated_content?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          detected_at?: string | null
          entity_name?: string | null
          id?: string
          language?: string | null
          metadata?: Json | null
          severity?: string | null
          source?: string | null
          translated_content?: string | null
        }
        Relationships: []
      }
      _archived_narrative_clusters: {
        Row: {
          cluster_data: Json | null
          created_at: string
          entity_name: string | null
          id: string
          intent_label: string | null
          narrative_snippet: string | null
          source_platform: string | null
        }
        ComputedFields: never
        Insert: {
          cluster_data?: Json | null
          created_at?: string
          entity_name?: string | null
          id?: string
          intent_label?: string | null
          narrative_snippet?: string | null
          source_platform?: string | null
        }
        Update: {
          cluster_data?: Json | null
          created_at?: string
          entity_name?: string | null
          id?: string
          intent_label?: string | null
          narrative_snippet?: string | null
          source_platform?: string | null
        }
        Relationships: []
      }
      _archived_persona_saturation_campaigns: {
        Row: {
          campaign_name: string | null
          content: Json | null
          created_at: string
          entity_name: string | null
          id: string
          metrics: Json | null
          platforms: string[] | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_name?: string | null
          content?: Json | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metrics?: Json | null
          platforms?: string[] | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          campaign_name?: string | null
          content?: Json | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metrics?: Json | null
          platforms?: string[] | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      _archived_prospect_alerts: {
        Row: {
          alert_type: string | null
          created_at: string
          entity: string | null
          id: string
          source_module: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type?: string | null
          created_at?: string
          entity?: string | null
          id?: string
          source_module?: string | null
          status?: string | null
        }
        Update: {
          alert_type?: string | null
          created_at?: string
          entity?: string | null
          id?: string
          source_module?: string | null
          status?: string | null
        }
        Relationships: []
      }
      _archived_rsi_queue: {
        Row: {
          created_at: string
          entity_name: string | null
          id: string
          payload: Json | null
          priority: string | null
          status: string | null
          task_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_name?: string | null
          id?: string
          payload?: Json | null
          priority?: string | null
          status?: string | null
          task_type?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          entity_name?: string | null
          id?: string
          payload?: Json | null
          priority?: string | null
          status?: string | null
          task_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      _archived_sentience_memory_log: {
        Row: {
          context: string | null
          created_at: string
          created_by: string | null
          id: string
          insight_level: number | null
          metadata: Json | null
          reflection: string | null
          timestamp: string | null
        }
        ComputedFields: never
        Insert: {
          context?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          insight_level?: number | null
          metadata?: Json | null
          reflection?: string | null
          timestamp?: string | null
        }
        Update: {
          context?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          insight_level?: number | null
          metadata?: Json | null
          reflection?: string | null
          timestamp?: string | null
        }
        Relationships: []
      }
      _archived_sentience_recalibration_decisions: {
        Row: {
          applied: boolean | null
          confidence: number | null
          created_at: string
          decision_type: string | null
          id: string
          memory_log_id: string | null
          metadata: Json | null
          rationale: string | null
        }
        ComputedFields: never
        Insert: {
          applied?: boolean | null
          confidence?: number | null
          created_at?: string
          decision_type?: string | null
          id?: string
          memory_log_id?: string | null
          metadata?: Json | null
          rationale?: string | null
        }
        Update: {
          applied?: boolean | null
          confidence?: number | null
          created_at?: string
          decision_type?: string | null
          id?: string
          memory_log_id?: string | null
          metadata?: Json | null
          rationale?: string | null
        }
        Relationships: []
      }
      _archived_strike_requests: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          entity_name: string | null
          id: string
          metadata: Json | null
          platform: string | null
          reason: string | null
          status: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          platform?: string | null
          reason?: string | null
          status?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          platform?: string | null
          reason?: string | null
          status?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      activity_logs: {
        Row: {
          action: string
          created_at: string
          details: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      aria_client_intakes: {
        Row: {
          client_name: string
          contact_email: string | null
          contact_name: string | null
          created_at: string
          details: string | null
          id: string
          metadata: Json | null
          service_type: string | null
          status: string | null
          updated_at: string
          urgency: string | null
        }
        ComputedFields: never
        Insert: {
          client_name: string
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          details?: string | null
          id?: string
          metadata?: Json | null
          service_type?: string | null
          status?: string | null
          updated_at?: string
          urgency?: string | null
        }
        Update: {
          client_name?: string
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          details?: string | null
          id?: string
          metadata?: Json | null
          service_type?: string | null
          status?: string | null
          updated_at?: string
          urgency?: string | null
        }
        Relationships: []
      }
      aria_notifications: {
        Row: {
          created_at: string
          entity_name: string | null
          event_type: string
          id: string
          metadata: Json | null
          priority: string | null
          seen: boolean | null
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_name?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          priority?: string | null
          seen?: boolean | null
          summary?: string | null
        }
        Update: {
          created_at?: string
          entity_name?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          priority?: string | null
          seen?: boolean | null
          summary?: string | null
        }
        Relationships: []
      }
      aria_ops_log: {
        Row: {
          created_at: string
          entity_name: string | null
          execution_time_ms: number | null
          id: string
          module_source: string | null
          operation_data: Json | null
          operation_type: string
          success: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_name?: string | null
          execution_time_ms?: number | null
          id?: string
          module_source?: string | null
          operation_data?: Json | null
          operation_type: string
          success?: boolean | null
        }
        Update: {
          created_at?: string
          entity_name?: string | null
          execution_time_ms?: number | null
          id?: string
          module_source?: string | null
          operation_data?: Json | null
          operation_type?: string
          success?: boolean | null
        }
        Relationships: []
      }
      black_vertex_actions: {
        Row: {
          action_type: string
          approved_at: string | null
          approved_by: string | null
          client_id: string | null
          created_at: string
          executed_at: string | null
          id: string
          payload: Json | null
          result: Json | null
          status: string
          target_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          approved_at?: string | null
          approved_by?: string | null
          client_id?: string | null
          created_at?: string
          executed_at?: string | null
          id?: string
          payload?: Json | null
          result?: Json | null
          status?: string
          target_url?: string | null
          updated_at?: string
        }
        Update: {
          action_type?: string
          approved_at?: string | null
          approved_by?: string | null
          client_id?: string | null
          created_at?: string
          executed_at?: string | null
          id?: string
          payload?: Json | null
          result?: Json | null
          status?: string
          target_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "black_vertex_actions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "black_vertex_actions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_comment_reports: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          reason: string | null
          reporter_ip_hash: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          reason?: string | null
          reporter_ip_hash: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          reason?: string | null
          reporter_ip_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_comment_reports_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "blog_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_comments: {
        Row: {
          author_name: string
          content: string
          created_at: string
          hidden_reason: string | null
          id: string
          post_id: string
          report_count: number
          reporter_ip_hash: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          content: string
          created_at?: string
          hidden_reason?: string | null
          id?: string
          post_id: string
          report_count?: number
          reporter_ip_hash?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          author_name?: string
          content?: string
          created_at?: string
          hidden_reason?: string | null
          id?: string
          post_id?: string
          report_count?: number
          reporter_ip_hash?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          canonical_url: string | null
          content_html: string | null
          content_markdown: string | null
          created_at: string | null
          faq_schema: Json | null
          hero_image_alt: string | null
          hero_image_url: string | null
          id: string
          image_url: string | null
          infographic_url: string | null
          language: string | null
          meta_description: string | null
          meta_keywords: string[] | null
          modified_at: string | null
          published_at: string | null
          reading_time: number | null
          received_at: string | null
          slug: string
          summary: string | null
          synced_at: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          content_html?: string | null
          content_markdown?: string | null
          created_at?: string | null
          faq_schema?: Json | null
          hero_image_alt?: string | null
          hero_image_url?: string | null
          id: string
          image_url?: string | null
          infographic_url?: string | null
          language?: string | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          modified_at?: string | null
          published_at?: string | null
          reading_time?: number | null
          received_at?: string | null
          slug: string
          summary?: string | null
          synced_at?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          canonical_url?: string | null
          content_html?: string | null
          content_markdown?: string | null
          created_at?: string | null
          faq_schema?: Json | null
          hero_image_alt?: string | null
          hero_image_url?: string | null
          id?: string
          image_url?: string | null
          infographic_url?: string | null
          language?: string | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          modified_at?: string | null
          published_at?: string | null
          reading_time?: number | null
          received_at?: string | null
          slug?: string
          summary?: string | null
          synced_at?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      blog_report_rate_limits: {
        Row: {
          id: string
          ip_hash: string
          reported_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          ip_hash: string
          reported_at?: string
        }
        Update: {
          id?: string
          ip_hash?: string
          reported_at?: string
        }
        Relationships: []
      }
      client_entities: {
        Row: {
          alias: string | null
          client_id: string
          created_at: string
          entity_name: string
          entity_type: string | null
          id: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alias?: string | null
          client_id: string
          created_at?: string
          entity_name: string
          entity_type?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          alias?: string | null
          client_id?: string
          created_at?: string
          entity_name?: string
          entity_type?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_entities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_entities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_error_logs: {
        Row: {
          component_stack: string | null
          created_at: string
          id: string
          message: string
          route: string | null
          section: string
          stack: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          component_stack?: string | null
          created_at?: string
          id?: string
          message: string
          route?: string | null
          section?: string
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          component_stack?: string | null
          created_at?: string
          id?: string
          message?: string
          route?: string | null
          section?: string
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      client_identities: {
        Row: {
          client_id: string
          created_at: string
          id: string
          identity_type: string
          is_primary: boolean
          metadata: Json | null
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          identity_type?: string
          is_primary?: boolean
          metadata?: Json | null
          updated_at?: string
          value: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          identity_type?: string
          is_primary?: boolean
          metadata?: Json | null
          updated_at?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_identities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_identities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_intake_submissions: {
        Row: {
          brand_or_alias: string | null
          consent_to_process: boolean | null
          created_at: string
          email: string
          focus_scope: string | null
          full_name: string
          gdpr_agreed_at: string | null
          id: string
          known_aliases: string[] | null
          metadata: Json | null
          operational_mode: string | null
          prior_attacks: boolean | null
          problematic_platforms: string[] | null
          status: string | null
          topics_to_flag: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_or_alias?: string | null
          consent_to_process?: boolean | null
          created_at?: string
          email: string
          focus_scope?: string | null
          full_name: string
          gdpr_agreed_at?: string | null
          id?: string
          known_aliases?: string[] | null
          metadata?: Json | null
          operational_mode?: string | null
          prior_attacks?: boolean | null
          problematic_platforms?: string[] | null
          status?: string | null
          topics_to_flag?: string[] | null
          updated_at?: string
        }
        Update: {
          brand_or_alias?: string | null
          consent_to_process?: boolean | null
          created_at?: string
          email?: string
          focus_scope?: string | null
          full_name?: string
          gdpr_agreed_at?: string | null
          id?: string
          known_aliases?: string[] | null
          metadata?: Json | null
          operational_mode?: string | null
          prior_attacks?: boolean | null
          problematic_platforms?: string[] | null
          status?: string | null
          topics_to_flag?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      client_portal_users: {
        Row: {
          client_id: string
          created_at: string
          id: string
          invited_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          invited_by?: string | null
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          invited_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_portal_users_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_portal_users_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          client_type: string | null
          contactemail: string | null
          contactname: string | null
          created_at: string
          id: string
          industry: string | null
          keywordtargets: string | null
          name: string
          notes: string | null
          onboarded_at: string | null
          primary_contact_user_id: string | null
          status: string | null
          tier: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          client_type?: string | null
          contactemail?: string | null
          contactname?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          keywordtargets?: string | null
          name: string
          notes?: string | null
          onboarded_at?: string | null
          primary_contact_user_id?: string | null
          status?: string | null
          tier?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          client_type?: string | null
          contactemail?: string | null
          contactname?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          keywordtargets?: string | null
          name?: string
          notes?: string | null
          onboarded_at?: string | null
          primary_contact_user_id?: string | null
          status?: string | null
          tier?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          company: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          message: string
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          message: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          message?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      content_authors: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          credentials: string[]
          id: string
          name: string
          slug: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          credentials?: string[]
          id?: string
          name: string
          slug: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          credentials?: string[]
          id?: string
          name?: string
          slug?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      content_categories: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          kind: string
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          kind?: string
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          kind?: string
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      content_items: {
        Row: {
          author_id: string | null
          body: string | null
          canonical_url: string | null
          category_id: string | null
          content_risk_level: string
          cover_image: string | null
          created_at: string
          detection_confidence: number | null
          downloads: NonNullable<Json>
          excerpt: string | null
          executive_risk: string | null
          fact_checked_at: string | null
          fact_checked_by: string | null
          faq: NonNullable<Json>
          featured: boolean
          id: string
          is_seed_content: boolean
          legal_reviewed_at: string | null
          legal_reviewed_by: string | null
          meta_description: string | null
          meta_title: string | null
          noindex: boolean
          og_image: string | null
          published_at: string | null
          reading_minutes: number | null
          references_list: NonNullable<Json>
          reviewed: boolean
          reviewed_at: string | null
          sections: NonNullable<Json>
          slug: string
          source_notes: string | null
          stats: NonNullable<Json>
          status: string
          subtitle: string | null
          tags: string[]
          threat_level: string | null
          title: string
          type: string
          updated_at: string
          verified: boolean
          view_count: number
          viz: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body?: string | null
          canonical_url?: string | null
          category_id?: string | null
          content_risk_level?: string
          cover_image?: string | null
          created_at?: string
          detection_confidence?: number | null
          downloads?: NonNullable<Json>
          excerpt?: string | null
          executive_risk?: string | null
          fact_checked_at?: string | null
          fact_checked_by?: string | null
          faq?: NonNullable<Json>
          featured?: boolean
          id?: string
          is_seed_content?: boolean
          legal_reviewed_at?: string | null
          legal_reviewed_by?: string | null
          meta_description?: string | null
          meta_title?: string | null
          noindex?: boolean
          og_image?: string | null
          published_at?: string | null
          reading_minutes?: number | null
          references_list?: NonNullable<Json>
          reviewed?: boolean
          reviewed_at?: string | null
          sections?: NonNullable<Json>
          slug: string
          source_notes?: string | null
          stats?: NonNullable<Json>
          status?: string
          subtitle?: string | null
          tags?: string[]
          threat_level?: string | null
          title: string
          type?: string
          updated_at?: string
          verified?: boolean
          view_count?: number
          viz?: NonNullable<Json>
        }
        Update: {
          author_id?: string | null
          body?: string | null
          canonical_url?: string | null
          category_id?: string | null
          content_risk_level?: string
          cover_image?: string | null
          created_at?: string
          detection_confidence?: number | null
          downloads?: NonNullable<Json>
          excerpt?: string | null
          executive_risk?: string | null
          fact_checked_at?: string | null
          fact_checked_by?: string | null
          faq?: NonNullable<Json>
          featured?: boolean
          id?: string
          is_seed_content?: boolean
          legal_reviewed_at?: string | null
          legal_reviewed_by?: string | null
          meta_description?: string | null
          meta_title?: string | null
          noindex?: boolean
          og_image?: string | null
          published_at?: string | null
          reading_minutes?: number | null
          references_list?: NonNullable<Json>
          reviewed?: boolean
          reviewed_at?: string | null
          sections?: NonNullable<Json>
          slug?: string
          source_notes?: string | null
          stats?: NonNullable<Json>
          status?: string
          subtitle?: string | null
          tags?: string[]
          threat_level?: string | null
          title?: string
          type?: string
          updated_at?: string
          verified?: boolean
          view_count?: number
          viz?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "content_items_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "content_authors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "content_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      content_leads: {
        Row: {
          content_id: string | null
          created_at: string
          email: string
          id: string
          name: string | null
          payload: NonNullable<Json>
          source: string | null
          tool: string | null
        }
        ComputedFields: never
        Insert: {
          content_id?: string | null
          created_at?: string
          email: string
          id?: string
          name?: string | null
          payload?: NonNullable<Json>
          source?: string | null
          tool?: string | null
        }
        Update: {
          content_id?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          payload?: NonNullable<Json>
          source?: string | null
          tool?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_leads_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_links: {
        Row: {
          created_at: string
          id: string
          relation: string
          source_id: string
          target_id: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          relation?: string
          source_id: string
          target_id: string
          weight?: number
        }
        Update: {
          created_at?: string
          id?: string
          relation?: string
          source_id?: string
          target_id?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "content_links_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_links_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_sources: {
        Row: {
          created_at: string
          id: string
          metadata: Json | null
          published_at: string | null
          source_type: string | null
          status: string | null
          summary: string | null
          tags: string[] | null
          title: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: Json | null
          published_at?: string | null
          source_type?: string | null
          status?: string | null
          summary?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: Json | null
          published_at?: string | null
          source_type?: string | null
          status?: string | null
          summary?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      content_taxonomy: {
        Row: {
          common_risks: NonNullable<Json>
          created_at: string
          description: string | null
          examples: NonNullable<Json>
          faq: NonNullable<Json>
          id: string
          kind: string
          meta_description: string | null
          meta_title: string | null
          name: string
          overview: string | null
          published: boolean
          recommended_monitoring: NonNullable<Json>
          slug: string
          sort_order: number
          threat_level: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          common_risks?: NonNullable<Json>
          created_at?: string
          description?: string | null
          examples?: NonNullable<Json>
          faq?: NonNullable<Json>
          id?: string
          kind: string
          meta_description?: string | null
          meta_title?: string | null
          name: string
          overview?: string | null
          published?: boolean
          recommended_monitoring?: NonNullable<Json>
          slug: string
          sort_order?: number
          threat_level?: string | null
          updated_at?: string
        }
        Update: {
          common_risks?: NonNullable<Json>
          created_at?: string
          description?: string | null
          examples?: NonNullable<Json>
          faq?: NonNullable<Json>
          id?: string
          kind?: string
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          overview?: string | null
          published?: boolean
          recommended_monitoring?: NonNullable<Json>
          slug?: string
          sort_order?: number
          threat_level?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      counter_narratives: {
        Row: {
          content: string | null
          created_at: string
          entity_name: string | null
          id: string
          metadata: Json | null
          narrative_type: string | null
          platform: string | null
          status: string | null
          theme: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          narrative_type?: string | null
          platform?: string | null
          status?: string | null
          theme?: string | null
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          narrative_type?: string | null
          platform?: string | null
          status?: string | null
          theme?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      data_breach_incidents: {
        Row: {
          affected_records: number | null
          created_at: string
          description: string | null
          id: string
          incident_type: string | null
          metadata: Json | null
          reported_at: string | null
          resolved_at: string | null
          severity: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          affected_records?: number | null
          created_at?: string
          description?: string | null
          id?: string
          incident_type?: string | null
          metadata?: Json | null
          reported_at?: string | null
          resolved_at?: string | null
          severity?: string | null
          status?: string | null
        }
        Update: {
          affected_records?: number | null
          created_at?: string
          description?: string | null
          id?: string
          incident_type?: string | null
          metadata?: Json | null
          reported_at?: string | null
          resolved_at?: string | null
          severity?: string | null
          status?: string | null
        }
        Relationships: []
      }
      data_retention_schedule: {
        Row: {
          automated_deletion: boolean | null
          created_at: string
          cross_border_considerations: string | null
          data_category: string | null
          data_type: string | null
          deletion_job_name: string | null
          deletion_method: string | null
          exceptions: string | null
          id: string
          last_review_date: string | null
          legal_basis: string | null
          metadata: Json | null
          next_review_date: string | null
          responsible_team: string | null
          retention_justification: string | null
          retention_period: string | null
          review_frequency: string | null
          status: string | null
          table_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          automated_deletion?: boolean | null
          created_at?: string
          cross_border_considerations?: string | null
          data_category?: string | null
          data_type?: string | null
          deletion_job_name?: string | null
          deletion_method?: string | null
          exceptions?: string | null
          id?: string
          last_review_date?: string | null
          legal_basis?: string | null
          metadata?: Json | null
          next_review_date?: string | null
          responsible_team?: string | null
          retention_justification?: string | null
          retention_period?: string | null
          review_frequency?: string | null
          status?: string | null
          table_name?: string | null
          updated_at?: string
        }
        Update: {
          automated_deletion?: boolean | null
          created_at?: string
          cross_border_considerations?: string | null
          data_category?: string | null
          data_type?: string | null
          deletion_job_name?: string | null
          deletion_method?: string | null
          exceptions?: string | null
          id?: string
          last_review_date?: string | null
          legal_basis?: string | null
          metadata?: Json | null
          next_review_date?: string | null
          responsible_team?: string | null
          retention_justification?: string | null
          retention_period?: string | null
          review_frequency?: string | null
          status?: string | null
          table_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      data_subject_requests: {
        Row: {
          appeal_status: string | null
          assigned_to: string | null
          automated_decisions_reviewed: boolean | null
          closure_reason: string | null
          communication_log: Json | null
          completed_at: string | null
          created_at: string
          data_categories: string[] | null
          data_deleted: boolean | null
          data_exported: boolean | null
          data_mapping: Json | null
          data_subject_email: string | null
          data_subject_name: string | null
          deadline: string | null
          details: string | null
          id: string
          identity_verified: boolean | null
          impact_assessment: string | null
          legal_basis_for_refusal: string | null
          metadata: Json | null
          objection_grounds: string | null
          priority: string | null
          processing_notes: string | null
          processing_systems: string[] | null
          regulatory_authority: string | null
          request_date: string | null
          request_details: string | null
          request_type: string | null
          response_date: string | null
          response_method: string | null
          response_sent: boolean | null
          restriction_applied: boolean | null
          review_notes: string | null
          status: string | null
          subject_email: string | null
          subject_name: string | null
          systems_affected: string[] | null
          third_parties_notified: boolean | null
          updated_at: string | null
          verification_status: string | null
        }
        ComputedFields: never
        Insert: {
          appeal_status?: string | null
          assigned_to?: string | null
          automated_decisions_reviewed?: boolean | null
          closure_reason?: string | null
          communication_log?: Json | null
          completed_at?: string | null
          created_at?: string
          data_categories?: string[] | null
          data_deleted?: boolean | null
          data_exported?: boolean | null
          data_mapping?: Json | null
          data_subject_email?: string | null
          data_subject_name?: string | null
          deadline?: string | null
          details?: string | null
          id?: string
          identity_verified?: boolean | null
          impact_assessment?: string | null
          legal_basis_for_refusal?: string | null
          metadata?: Json | null
          objection_grounds?: string | null
          priority?: string | null
          processing_notes?: string | null
          processing_systems?: string[] | null
          regulatory_authority?: string | null
          request_date?: string | null
          request_details?: string | null
          request_type?: string | null
          response_date?: string | null
          response_method?: string | null
          response_sent?: boolean | null
          restriction_applied?: boolean | null
          review_notes?: string | null
          status?: string | null
          subject_email?: string | null
          subject_name?: string | null
          systems_affected?: string[] | null
          third_parties_notified?: boolean | null
          updated_at?: string | null
          verification_status?: string | null
        }
        Update: {
          appeal_status?: string | null
          assigned_to?: string | null
          automated_decisions_reviewed?: boolean | null
          closure_reason?: string | null
          communication_log?: Json | null
          completed_at?: string | null
          created_at?: string
          data_categories?: string[] | null
          data_deleted?: boolean | null
          data_exported?: boolean | null
          data_mapping?: Json | null
          data_subject_email?: string | null
          data_subject_name?: string | null
          deadline?: string | null
          details?: string | null
          id?: string
          identity_verified?: boolean | null
          impact_assessment?: string | null
          legal_basis_for_refusal?: string | null
          metadata?: Json | null
          objection_grounds?: string | null
          priority?: string | null
          processing_notes?: string | null
          processing_systems?: string[] | null
          regulatory_authority?: string | null
          request_date?: string | null
          request_details?: string | null
          request_type?: string | null
          response_date?: string | null
          response_method?: string | null
          response_sent?: boolean | null
          restriction_applied?: boolean | null
          review_notes?: string | null
          status?: string | null
          subject_email?: string | null
          subject_name?: string | null
          systems_affected?: string[] | null
          third_parties_notified?: boolean | null
          updated_at?: string | null
          verification_status?: string | null
        }
        Relationships: []
      }
      dpia_records: {
        Row: {
          approval_date: string | null
          approved_by: string | null
          assessment_date: string | null
          assessment_title: string | null
          assessor_name: string | null
          assessor_role: string | null
          automated_decision_making: string | null
          consultation_required: boolean | null
          created_at: string
          data_categories: string | null
          data_minimization_measures: string | null
          data_retention_period: string | null
          data_types: string | null
          dpo_opinion: string | null
          entity_name: string | null
          id: string
          identified_risks: Json | null
          legal_basis: string | null
          metadata: Json | null
          mitigation_measures: Json | null
          necessity_justification: string | null
          processing_purpose: string | null
          profiling_activities: string | null
          proportionality_assessment: string | null
          residual_risk: string | null
          review_date: string | null
          security_measures: string | null
          status: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approval_date?: string | null
          approved_by?: string | null
          assessment_date?: string | null
          assessment_title?: string | null
          assessor_name?: string | null
          assessor_role?: string | null
          automated_decision_making?: string | null
          consultation_required?: boolean | null
          created_at?: string
          data_categories?: string | null
          data_minimization_measures?: string | null
          data_retention_period?: string | null
          data_types?: string | null
          dpo_opinion?: string | null
          entity_name?: string | null
          id?: string
          identified_risks?: Json | null
          legal_basis?: string | null
          metadata?: Json | null
          mitigation_measures?: Json | null
          necessity_justification?: string | null
          processing_purpose?: string | null
          profiling_activities?: string | null
          proportionality_assessment?: string | null
          residual_risk?: string | null
          review_date?: string | null
          security_measures?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          approval_date?: string | null
          approved_by?: string | null
          assessment_date?: string | null
          assessment_title?: string | null
          assessor_name?: string | null
          assessor_role?: string | null
          automated_decision_making?: string | null
          consultation_required?: boolean | null
          created_at?: string
          data_categories?: string | null
          data_minimization_measures?: string | null
          data_retention_period?: string | null
          data_types?: string | null
          dpo_opinion?: string | null
          entity_name?: string | null
          id?: string
          identified_risks?: Json | null
          legal_basis?: string | null
          metadata?: Json | null
          mitigation_measures?: Json | null
          necessity_justification?: string | null
          processing_purpose?: string | null
          profiling_activities?: string | null
          proportionality_assessment?: string | null
          residual_risk?: string | null
          review_date?: string | null
          security_measures?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      eidetic_alert_actions: {
        Row: {
          action_type: string
          actor: string | null
          alert_id: string
          created_at: string
          id: string
          metadata: Json | null
          new_status: string | null
          notes: string | null
          prior_status: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          actor?: string | null
          alert_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          new_status?: string | null
          notes?: string | null
          prior_status?: string | null
        }
        Update: {
          action_type?: string
          actor?: string | null
          alert_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          new_status?: string | null
          notes?: string | null
          prior_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eidetic_alert_actions_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "eidetic_resurfacing_events"
            referencedColumns: ["id"]
          },
        ]
      }
      eidetic_alert_preferences: {
        Row: {
          created_at: string
          digest_frequency: string
          digest_last_sent_at: string | null
          digest_send_time: string
          email_enabled: boolean
          email_min_severity: string
          event_type_filter: string[] | null
          id: string
          mute_until: string | null
          narrative_category_filter: string[] | null
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          quiet_hours_timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          digest_frequency?: string
          digest_last_sent_at?: string | null
          digest_send_time?: string
          email_enabled?: boolean
          email_min_severity?: string
          event_type_filter?: string[] | null
          id?: string
          mute_until?: string | null
          narrative_category_filter?: string[] | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          quiet_hours_timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          digest_frequency?: string
          digest_last_sent_at?: string | null
          digest_send_time?: string
          email_enabled?: boolean
          email_min_severity?: string
          event_type_filter?: string[] | null
          id?: string
          mute_until?: string | null
          narrative_category_filter?: string[] | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          quiet_hours_timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      eidetic_autopilot_runs: {
        Row: {
          anomalies_detected: number
          completed_at: string | null
          error_message: string | null
          footprints_changed: number
          footprints_processed: number
          id: string
          metadata: Json | null
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          anomalies_detected?: number
          completed_at?: string | null
          error_message?: string | null
          footprints_changed?: number
          footprints_processed?: number
          id?: string
          metadata?: Json | null
          started_at?: string
          status?: string
        }
        Update: {
          anomalies_detected?: number
          completed_at?: string | null
          error_message?: string | null
          footprints_changed?: number
          footprints_processed?: number
          id?: string
          metadata?: Json | null
          started_at?: string
          status?: string
        }
        Relationships: []
      }
      eidetic_digest_log: {
        Row: {
          created_at: string
          critical_count: number
          digest_type: string
          email_message_id: string | null
          email_sent: boolean
          event_count: number
          high_count: number
          id: string
          period_end: string
          period_start: string
          resolved_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          critical_count?: number
          digest_type: string
          email_message_id?: string | null
          email_sent?: boolean
          event_count?: number
          high_count?: number
          id?: string
          period_end: string
          period_start: string
          resolved_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          critical_count?: number
          digest_type?: string
          email_message_id?: string | null
          email_sent?: boolean
          event_count?: number
          high_count?: number
          id?: string
          period_end?: string
          period_start?: string
          resolved_count?: number
          user_id?: string
        }
        Relationships: []
      }
      eidetic_dispatched_responses: {
        Row: {
          action_type: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          dispatched_at: string | null
          error_message: string | null
          event_id: string | null
          hook_id: string | null
          id: string
          payload: NonNullable<Json>
          result: Json | null
          status: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          dispatched_at?: string | null
          error_message?: string | null
          event_id?: string | null
          hook_id?: string | null
          id?: string
          payload?: NonNullable<Json>
          result?: Json | null
          status?: string
        }
        Update: {
          action_type?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          dispatched_at?: string | null
          error_message?: string | null
          event_id?: string | null
          hook_id?: string | null
          id?: string
          payload?: NonNullable<Json>
          result?: Json | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "eidetic_dispatched_responses_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "eidetic_resurfacing_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eidetic_dispatched_responses_hook_id_fkey"
            columns: ["hook_id"]
            isOneToOne: false
            referencedRelation: "eidetic_response_hooks"
            referencedColumns: ["id"]
          },
        ]
      }
      eidetic_footprint_queue: {
        Row: {
          content_excerpt: string | null
          created_at: string
          decay_score: number | null
          id: string
          prospect_name: string | null
          routed_at: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          content_excerpt?: string | null
          created_at?: string
          decay_score?: number | null
          id?: string
          prospect_name?: string | null
          routed_at?: string | null
          status?: string | null
        }
        Update: {
          content_excerpt?: string | null
          created_at?: string
          decay_score?: number | null
          id?: string
          prospect_name?: string | null
          routed_at?: string | null
          status?: string | null
        }
        Relationships: []
      }
      eidetic_notification_log: {
        Row: {
          created_at: string
          error_message: string | null
          event_id: string | null
          id: string
          recipient_email: string
          recipient_user_id: string | null
          sent_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          event_id?: string | null
          id?: string
          recipient_email: string
          recipient_user_id?: string | null
          sent_at?: string
          status?: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          event_id?: string | null
          id?: string
          recipient_email?: string
          recipient_user_id?: string | null
          sent_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "eidetic_notification_log_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "eidetic_resurfacing_events"
            referencedColumns: ["id"]
          },
        ]
      }
      eidetic_response_hooks: {
        Row: {
          action_config: NonNullable<Json>
          action_type: string
          created_at: string
          created_by: string | null
          description: string | null
          enabled: boolean
          id: string
          name: string
          requires_approval: boolean
          trigger_event_types: string[]
          trigger_min_severity: string
          trigger_narrative_categories: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_config?: NonNullable<Json>
          action_type: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          id?: string
          name: string
          requires_approval?: boolean
          trigger_event_types?: string[]
          trigger_min_severity?: string
          trigger_narrative_categories?: string[] | null
          updated_at?: string
        }
        Update: {
          action_config?: NonNullable<Json>
          action_type?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          id?: string
          name?: string
          requires_approval?: boolean
          trigger_event_types?: string[]
          trigger_min_severity?: string
          trigger_narrative_categories?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      eidetic_resurfacing_events: {
        Row: {
          acknowledged: boolean
          acknowledged_at: string | null
          acknowledged_by: string | null
          assigned_to: string | null
          client_id: string | null
          content_excerpt: string | null
          content_url: string | null
          created_at: string
          decay_delta: number | null
          event_type: string
          footprint_id: string | null
          id: string
          metadata: Json | null
          narrative_category: string | null
          new_decay_score: number | null
          new_threat_30d: number | null
          notified_at: string | null
          prev_decay_score: number | null
          prev_threat_30d: number | null
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          snoozed_until: string | null
          status: string
          threat_delta: number | null
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          assigned_to?: string | null
          client_id?: string | null
          content_excerpt?: string | null
          content_url?: string | null
          created_at?: string
          decay_delta?: number | null
          event_type: string
          footprint_id?: string | null
          id?: string
          metadata?: Json | null
          narrative_category?: string | null
          new_decay_score?: number | null
          new_threat_30d?: number | null
          notified_at?: string | null
          prev_decay_score?: number | null
          prev_threat_30d?: number | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity: string
          snoozed_until?: string | null
          status?: string
          threat_delta?: number | null
        }
        Update: {
          acknowledged?: boolean
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          assigned_to?: string | null
          client_id?: string | null
          content_excerpt?: string | null
          content_url?: string | null
          created_at?: string
          decay_delta?: number | null
          event_type?: string
          footprint_id?: string | null
          id?: string
          metadata?: Json | null
          narrative_category?: string | null
          new_decay_score?: number | null
          new_threat_30d?: number | null
          notified_at?: string | null
          prev_decay_score?: number | null
          prev_threat_30d?: number | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          snoozed_until?: string | null
          status?: string
          threat_delta?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "eidetic_resurfacing_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eidetic_resurfacing_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eidetic_resurfacing_events_footprint_id_fkey"
            columns: ["footprint_id"]
            isOneToOne: false
            referencedRelation: "memory_footprints"
            referencedColumns: ["id"]
          },
        ]
      }
      entities: {
        Row: {
          created_at: string
          description: string | null
          entity_type: string | null
          id: string
          metadata: Json | null
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          entity_type?: string | null
          id?: string
          metadata?: Json | null
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          entity_type?: string | null
          id?: string
          metadata?: Json | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      entity_fingerprints_advanced: {
        Row: {
          aliases: string[] | null
          confidence_score: number | null
          context_tags: string[] | null
          created_at: string
          entity_id: string | null
          false_positive_blocklist: string[] | null
          id: string
          locations: string[] | null
          metadata: Json | null
          organization: string | null
          primary_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aliases?: string[] | null
          confidence_score?: number | null
          context_tags?: string[] | null
          created_at?: string
          entity_id?: string | null
          false_positive_blocklist?: string[] | null
          id?: string
          locations?: string[] | null
          metadata?: Json | null
          organization?: string | null
          primary_name?: string | null
          updated_at?: string
        }
        Update: {
          aliases?: string[] | null
          confidence_score?: number | null
          context_tags?: string[] | null
          created_at?: string
          entity_id?: string | null
          false_positive_blocklist?: string[] | null
          id?: string
          locations?: string[] | null
          metadata?: Json | null
          organization?: string | null
          primary_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      entity_graph: {
        Row: {
          created_at: string
          frequency: number | null
          id: string
          last_seen: string | null
          metadata: Json | null
          related_entity: string | null
          relationship_type: string | null
          source_entity: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          frequency?: number | null
          id?: string
          last_seen?: string | null
          metadata?: Json | null
          related_entity?: string | null
          relationship_type?: string | null
          source_entity?: string | null
        }
        Update: {
          created_at?: string
          frequency?: number | null
          id?: string
          last_seen?: string | null
          metadata?: Json | null
          related_entity?: string | null
          relationship_type?: string | null
          source_entity?: string | null
        }
        Relationships: []
      }
      entity_precision_stats: {
        Row: {
          created_at: string
          entity_name: string | null
          false_positives: number | null
          id: string
          metadata: Json | null
          precision_score: number | null
          recall_score: number | null
          total_scans: number | null
          true_positives: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_name?: string | null
          false_positives?: number | null
          id?: string
          metadata?: Json | null
          precision_score?: number | null
          recall_score?: number | null
          total_scans?: number | null
          true_positives?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          entity_name?: string | null
          false_positives?: number | null
          id?: string
          metadata?: Json | null
          precision_score?: number | null
          recall_score?: number | null
          total_scans?: number | null
          true_positives?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      error_alert_events: {
        Row: {
          created_at: string
          detail: string | null
          email_sent: boolean
          error_count: number
          id: string
          notify_email: string | null
          rule_id: string | null
          section: string | null
          threshold: number
          window_minutes: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          email_sent?: boolean
          error_count: number
          id?: string
          notify_email?: string | null
          rule_id?: string | null
          section?: string | null
          threshold: number
          window_minutes: number
        }
        Update: {
          created_at?: string
          detail?: string | null
          email_sent?: boolean
          error_count?: number
          id?: string
          notify_email?: string | null
          rule_id?: string | null
          section?: string | null
          threshold?: number
          window_minutes?: number
        }
        Relationships: [
          {
            foreignKeyName: "error_alert_events_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "error_alert_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      error_alert_rules: {
        Row: {
          cooldown_minutes: number
          created_at: string
          enabled: boolean
          id: string
          last_triggered_at: string | null
          notify_email: string
          section: string | null
          threshold: number
          updated_at: string
          window_minutes: number
        }
        ComputedFields: never
        Insert: {
          cooldown_minutes?: number
          created_at?: string
          enabled?: boolean
          id?: string
          last_triggered_at?: string | null
          notify_email: string
          section?: string | null
          threshold?: number
          updated_at?: string
          window_minutes?: number
        }
        Update: {
          cooldown_minutes?: number
          created_at?: string
          enabled?: boolean
          id?: string
          last_triggered_at?: string | null
          notify_email?: string
          section?: string | null
          threshold?: number
          updated_at?: string
          window_minutes?: number
        }
        Relationships: []
      }
      executive_reports: {
        Row: {
          client_id: string | null
          created_at: string
          executive_summary: string | null
          id: string
          key_metrics: Json | null
          metadata: Json | null
          pdf_url: string | null
          period_end: string | null
          period_start: string | null
          report_type: string | null
          status: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          executive_summary?: string | null
          id?: string
          key_metrics?: Json | null
          metadata?: Json | null
          pdf_url?: string | null
          period_end?: string | null
          period_start?: string | null
          report_type?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          executive_summary?: string | null
          id?: string
          key_metrics?: Json | null
          metadata?: Json | null
          pdf_url?: string | null
          period_end?: string | null
          period_start?: string | null
          report_type?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "executive_reports_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "executive_reports_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      gsc_sync_runs: {
        Row: {
          created_at: string
          error: string | null
          id: string
          period_end: string | null
          period_start: string | null
          rows_upserted: number
          site_url: string
          status: string
          tracked_matched: number
          triggered_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          period_end?: string | null
          period_start?: string | null
          rows_upserted?: number
          site_url: string
          status?: string
          tracked_matched?: number
          triggered_by?: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          period_end?: string | null
          period_start?: string | null
          rows_upserted?: number
          site_url?: string
          status?: string
          tracked_matched?: number
          triggered_by?: string
        }
        Relationships: []
      }
      gsc_weekly_snapshots: {
        Row: {
          clicks: number
          created_at: string
          ctr: number
          id: string
          impressions: number
          is_tracked: boolean
          keyword: string
          period_end: string
          period_start: string
          position: number
          site_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          created_at?: string
          ctr?: number
          id?: string
          impressions?: number
          is_tracked?: boolean
          keyword: string
          period_end: string
          period_start: string
          position?: number
          site_url: string
          updated_at?: string
        }
        Update: {
          clicks?: number
          created_at?: string
          ctr?: number
          id?: string
          impressions?: number
          is_tracked?: boolean
          keyword?: string
          period_end?: string
          period_start?: string
          position?: number
          site_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      keyword_targets: {
        Row: {
          active: boolean
          assigned_module: string
          category: string
          created_at: string
          entity: string
          id: string
          intent_type: string | null
          keyword: string
          last_checked_at: string | null
          notes: string | null
          priority: number
          sentiment_target: string
          suppression_page_path: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          assigned_module?: string
          category: string
          created_at?: string
          entity: string
          id?: string
          intent_type?: string | null
          keyword: string
          last_checked_at?: string | null
          notes?: string | null
          priority?: number
          sentiment_target?: string
          suppression_page_path?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          assigned_module?: string
          category?: string
          created_at?: string
          entity?: string
          id?: string
          intent_type?: string | null
          keyword?: string
          last_checked_at?: string | null
          notes?: string | null
          priority?: number
          sentiment_target?: string
          suppression_page_path?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lead_magnets: {
        Row: {
          company: string | null
          created_at: string
          email: string | null
          id: string
          metadata: Json | null
          name: string | null
          phone: string | null
          source: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          metadata?: Json | null
          name?: string | null
          phone?: string | null
          source?: string | null
          status?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          metadata?: Json | null
          name?: string | null
          phone?: string | null
          source?: string | null
          status?: string | null
        }
        Relationships: []
      }
      legal_shield_intakes: {
        Row: {
          consent_given: boolean | null
          created_at: string
          desired_outcome: string | null
          email: string
          evidence_files: NonNullable<Json>
          evidence_summary: string | null
          full_name: string
          id: string
          issue_description: string
          issue_type: string
          metadata: Json | null
          phone: string | null
          status: string | null
          updated_at: string
          urgency: string | null
        }
        ComputedFields: never
        Insert: {
          consent_given?: boolean | null
          created_at?: string
          desired_outcome?: string | null
          email: string
          evidence_files?: NonNullable<Json>
          evidence_summary?: string | null
          full_name: string
          id?: string
          issue_description: string
          issue_type: string
          metadata?: Json | null
          phone?: string | null
          status?: string | null
          updated_at?: string
          urgency?: string | null
        }
        Update: {
          consent_given?: boolean | null
          created_at?: string
          desired_outcome?: string | null
          email?: string
          evidence_files?: NonNullable<Json>
          evidence_summary?: string | null
          full_name?: string
          id?: string
          issue_description?: string
          issue_type?: string
          metadata?: Json | null
          phone?: string | null
          status?: string | null
          updated_at?: string
          urgency?: string | null
        }
        Relationships: []
      }
      lia_records: {
        Row: {
          assessment_type: string | null
          assessor_name: string | null
          assessor_role: string | null
          balancing_test: string | null
          created_at: string
          data_categories: string | null
          data_sources: string[] | null
          data_subject_impact: string | null
          details: Json | null
          entity_name: string | null
          id: string
          legitimate_interest: string | null
          mitigation_measures: string | null
          necessity_test: string | null
          opt_out_mechanism: string | null
          processing_methods: string | null
          purpose_description: string | null
          retention_period: string | null
          review_date: string | null
          risk_level: string | null
          safeguards: string | null
          status: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assessment_type?: string | null
          assessor_name?: string | null
          assessor_role?: string | null
          balancing_test?: string | null
          created_at?: string
          data_categories?: string | null
          data_sources?: string[] | null
          data_subject_impact?: string | null
          details?: Json | null
          entity_name?: string | null
          id?: string
          legitimate_interest?: string | null
          mitigation_measures?: string | null
          necessity_test?: string | null
          opt_out_mechanism?: string | null
          processing_methods?: string | null
          purpose_description?: string | null
          retention_period?: string | null
          review_date?: string | null
          risk_level?: string | null
          safeguards?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          assessment_type?: string | null
          assessor_name?: string | null
          assessor_role?: string | null
          balancing_test?: string | null
          created_at?: string
          data_categories?: string | null
          data_sources?: string[] | null
          data_subject_impact?: string | null
          details?: Json | null
          entity_name?: string | null
          id?: string
          legitimate_interest?: string | null
          mitigation_measures?: string | null
          necessity_test?: string | null
          opt_out_mechanism?: string | null
          processing_methods?: string | null
          purpose_description?: string | null
          retention_period?: string | null
          review_date?: string | null
          risk_level?: string | null
          safeguards?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      live_status: {
        Row: {
          active_threats: number | null
          created_at: string
          details: Json | null
          id: string
          last_report: string | null
          last_threat_seen: string | null
          name: string
          system_status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_threats?: number | null
          created_at?: string
          details?: Json | null
          id?: string
          last_report?: string | null
          last_threat_seen?: string | null
          name: string
          system_status?: string
          updated_at?: string
        }
        Update: {
          active_threats?: number | null
          created_at?: string
          details?: Json | null
          id?: string
          last_report?: string | null
          last_threat_seen?: string | null
          name?: string
          system_status?: string
          updated_at?: string
        }
        Relationships: []
      }
      memory_clusters: {
        Row: {
          centroid_embedding: string | null
          created_at: string
          entity_name: string | null
          footprint_count: number
          id: string
          narrative_theme: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          centroid_embedding?: string | null
          created_at?: string
          entity_name?: string | null
          footprint_count?: number
          id?: string
          narrative_theme?: string | null
          updated_at?: string
        }
        Update: {
          centroid_embedding?: string | null
          created_at?: string
          entity_name?: string | null
          footprint_count?: number
          id?: string
          narrative_theme?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      memory_decay_profiles: {
        Row: {
          action_status: string | null
          created_at: string
          decay_trigger: string | null
          emotional_charge: string | null
          footprint_id: string | null
          id: string
          legal_outcome: string | null
          recommended_action: string | null
          relevancy_score: number | null
          scheduled_for: string | null
          social_velocity: number | null
        }
        ComputedFields: never
        Insert: {
          action_status?: string | null
          created_at?: string
          decay_trigger?: string | null
          emotional_charge?: string | null
          footprint_id?: string | null
          id?: string
          legal_outcome?: string | null
          recommended_action?: string | null
          relevancy_score?: number | null
          scheduled_for?: string | null
          social_velocity?: number | null
        }
        Update: {
          action_status?: string | null
          created_at?: string
          decay_trigger?: string | null
          emotional_charge?: string | null
          footprint_id?: string | null
          id?: string
          legal_outcome?: string | null
          recommended_action?: string | null
          relevancy_score?: number | null
          scheduled_for?: string | null
          social_velocity?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "memory_decay_profiles_footprint_id_fkey"
            columns: ["footprint_id"]
            isOneToOne: false
            referencedRelation: "memory_footprints"
            referencedColumns: ["id"]
          },
        ]
      }
      memory_footprints: {
        Row: {
          ai_memory_tags: string[] | null
          ai_scored_at: string | null
          authority_weight: number | null
          client_id: string | null
          cluster_id: string | null
          content_hash: string | null
          content_url: string | null
          created_at: string
          decay_score: number | null
          discovered_at: string | null
          embedded_at: string | null
          embedding: string | null
          first_seen: string | null
          id: string
          is_active: boolean | null
          last_autopilot_at: string | null
          last_seen: string | null
          memory_context: string | null
          memory_type: string | null
          narrative_category: string | null
          narrative_summary: string | null
          sentiment_trajectory: Json | null
          threat_persistence_30d: number | null
          threat_persistence_365d: number | null
          threat_persistence_90d: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_memory_tags?: string[] | null
          ai_scored_at?: string | null
          authority_weight?: number | null
          client_id?: string | null
          cluster_id?: string | null
          content_hash?: string | null
          content_url?: string | null
          created_at?: string
          decay_score?: number | null
          discovered_at?: string | null
          embedded_at?: string | null
          embedding?: string | null
          first_seen?: string | null
          id?: string
          is_active?: boolean | null
          last_autopilot_at?: string | null
          last_seen?: string | null
          memory_context?: string | null
          memory_type?: string | null
          narrative_category?: string | null
          narrative_summary?: string | null
          sentiment_trajectory?: Json | null
          threat_persistence_30d?: number | null
          threat_persistence_365d?: number | null
          threat_persistence_90d?: number | null
          updated_at?: string
        }
        Update: {
          ai_memory_tags?: string[] | null
          ai_scored_at?: string | null
          authority_weight?: number | null
          client_id?: string | null
          cluster_id?: string | null
          content_hash?: string | null
          content_url?: string | null
          created_at?: string
          decay_score?: number | null
          discovered_at?: string | null
          embedded_at?: string | null
          embedding?: string | null
          first_seen?: string | null
          id?: string
          is_active?: boolean | null
          last_autopilot_at?: string | null
          last_seen?: string | null
          memory_context?: string | null
          memory_type?: string | null
          narrative_category?: string | null
          narrative_summary?: string | null
          sentiment_trajectory?: Json | null
          threat_persistence_30d?: number | null
          threat_persistence_365d?: number | null
          threat_persistence_90d?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      memory_recalibrators: {
        Row: {
          asset_url: string | null
          content_excerpt: string | null
          created_at: string
          deployed_at: string | null
          effectiveness_score: number | null
          footprint_id: string | null
          full_text: string | null
          id: string
          is_deployed: boolean | null
          recalibration_type: string | null
        }
        ComputedFields: never
        Insert: {
          asset_url?: string | null
          content_excerpt?: string | null
          created_at?: string
          deployed_at?: string | null
          effectiveness_score?: number | null
          footprint_id?: string | null
          full_text?: string | null
          id?: string
          is_deployed?: boolean | null
          recalibration_type?: string | null
        }
        Update: {
          asset_url?: string | null
          content_excerpt?: string | null
          created_at?: string
          deployed_at?: string | null
          effectiveness_score?: number | null
          footprint_id?: string | null
          full_text?: string | null
          id?: string
          is_deployed?: boolean | null
          recalibration_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "memory_recalibrators_footprint_id_fkey"
            columns: ["footprint_id"]
            isOneToOne: false
            referencedRelation: "memory_footprints"
            referencedColumns: ["id"]
          },
        ]
      }
      moderation_audit_log: {
        Row: {
          action: string
          actor_user_id: string | null
          comment_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          comment_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          reason?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          comment_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "moderation_audit_log_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "blog_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      moderation_blocklist: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          severity: string
          term: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          severity?: string
          term: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          severity?: string
          term?: string
        }
        Relationships: []
      }
      monitored_platforms: {
        Row: {
          config: Json | null
          created_at: string
          id: string
          is_active: boolean | null
          platform_name: string
          platform_type: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          config?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          platform_name: string
          platform_type?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          config?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          platform_name?: string
          platform_type?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      monitoring_status: {
        Row: {
          created_at: string
          details: Json | null
          id: string
          is_active: boolean | null
          last_check: string | null
          module_name: string
          sources_count: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: Json | null
          id?: string
          is_active?: boolean | null
          last_check?: string | null
          module_name: string
          sources_count?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          details?: Json | null
          id?: string
          is_active?: boolean | null
          last_check?: string | null
          module_name?: string
          sources_count?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      oblivion_takedowns: {
        Row: {
          client_id: string | null
          created_at: string
          evidence: Json | null
          id: string
          legal_basis: string | null
          metadata: Json | null
          platform: string | null
          request_type: string | null
          resolution_notes: string | null
          resolved_at: string | null
          status: string
          submitted_at: string | null
          target_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          evidence?: Json | null
          id?: string
          legal_basis?: string | null
          metadata?: Json | null
          platform?: string | null
          request_type?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string
          submitted_at?: string | null
          target_url: string
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          evidence?: Json | null
          id?: string
          legal_basis?: string | null
          metadata?: Json | null
          platform?: string | null
          request_type?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string
          submitted_at?: string | null
          target_url?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "oblivion_takedowns_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oblivion_takedowns_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      operator_command_log: {
        Row: {
          command_text: string | null
          created_at: string
          id: string
          intent: string | null
          metadata: Json | null
          priority: string | null
          response_type: string | null
          target: string | null
        }
        ComputedFields: never
        Insert: {
          command_text?: string | null
          created_at?: string
          id?: string
          intent?: string | null
          metadata?: Json | null
          priority?: string | null
          response_type?: string | null
          target?: string | null
        }
        Update: {
          command_text?: string | null
          created_at?: string
          id?: string
          intent?: string | null
          metadata?: Json | null
          priority?: string | null
          response_type?: string | null
          target?: string | null
        }
        Relationships: []
      }
      operator_response_log: {
        Row: {
          command_id: string | null
          created_at: string
          id: string
          metadata: Json | null
          processed_by: string | null
          response_text: string | null
        }
        ComputedFields: never
        Insert: {
          command_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          processed_by?: string | null
          response_text?: string | null
        }
        Update: {
          command_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          processed_by?: string | null
          response_text?: string | null
        }
        Relationships: []
      }
      ops_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string | null
          id: string
          module: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          module: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          module?: string
        }
        Relationships: []
      }
      outdated_content_requests: {
        Row: {
          created_at: string
          expected_change: string | null
          google_ticket_ref: string | null
          id: string
          notes: string | null
          reason: string | null
          status: string
          submitted_at: string | null
          submitted_by: string | null
          target_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expected_change?: string | null
          google_ticket_ref?: string | null
          id?: string
          notes?: string | null
          reason?: string | null
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
          target_url: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          expected_change?: string | null
          google_ticket_ref?: string | null
          id?: string
          notes?: string | null
          reason?: string | null
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
          target_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      panoptica_sensor_events: {
        Row: {
          created_at: string
          detected_at: string | null
          event_content: string | null
          flagged: boolean | null
          id: string
          metadata: Json | null
          relevance_score: number | null
          risk_level: string | null
          source_detail: string | null
          source_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_at?: string | null
          event_content?: string | null
          flagged?: boolean | null
          id?: string
          metadata?: Json | null
          relevance_score?: number | null
          risk_level?: string | null
          source_detail?: string | null
          source_type?: string | null
        }
        Update: {
          created_at?: string
          detected_at?: string | null
          event_content?: string | null
          flagged?: boolean | null
          id?: string
          metadata?: Json | null
          relevance_score?: number | null
          risk_level?: string | null
          source_detail?: string | null
          source_type?: string | null
        }
        Relationships: []
      }
      panoptica_system_health: {
        Row: {
          created_at: string
          diagnostic: string | null
          id: string
          last_sync: string | null
          metadata: Json | null
          sensor_name: string | null
          sync_status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diagnostic?: string | null
          id?: string
          last_sync?: string | null
          metadata?: Json | null
          sensor_name?: string | null
          sync_status?: string | null
        }
        Update: {
          created_at?: string
          diagnostic?: string | null
          id?: string
          last_sync?: string | null
          metadata?: Json | null
          sensor_name?: string | null
          sync_status?: string | null
        }
        Relationships: []
      }
      portal_notification_reads: {
        Row: {
          created_at: string
          event_id: string
          id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          read_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_notification_reads_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "eidetic_resurfacing_events"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_removal_items: {
        Row: {
          ai_rationale: string | null
          category: string | null
          created_at: string
          excerpt: string | null
          id: string
          removal_status: string
          severity: number
          submission_id: string
          updated_at: string
          url: string | null
          user_confirmed: boolean
          user_dismissed: boolean
        }
        ComputedFields: never
        Insert: {
          ai_rationale?: string | null
          category?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          removal_status?: string
          severity?: number
          submission_id: string
          updated_at?: string
          url?: string | null
          user_confirmed?: boolean
          user_dismissed?: boolean
        }
        Update: {
          ai_rationale?: string | null
          category?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          removal_status?: string
          severity?: number
          submission_id?: string
          updated_at?: string
          url?: string | null
          user_confirmed?: boolean
          user_dismissed?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "portal_removal_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "portal_removal_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_removal_submissions: {
        Row: {
          client_id: string
          confirmed_at: string | null
          created_at: string
          dispatched_at: string | null
          id: string
          notes: string | null
          requiem_run_id: string | null
          scan_completed_at: string | null
          scan_started_at: string | null
          source_text: string | null
          source_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          confirmed_at?: string | null
          created_at?: string
          dispatched_at?: string | null
          id?: string
          notes?: string | null
          requiem_run_id?: string | null
          scan_completed_at?: string | null
          scan_started_at?: string | null
          source_text?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string
          confirmed_at?: string | null
          created_at?: string
          dispatched_at?: string | null
          id?: string
          notes?: string | null
          requiem_run_id?: string | null
          scan_completed_at?: string | null
          scan_started_at?: string | null
          source_text?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      privacy_notices: {
        Row: {
          approved_by: string | null
          automated_decisions: string | null
          contact_details: string | null
          content: string | null
          cookies_policy: string | null
          created_at: string
          data_categories_covered: string[] | null
          data_controller: string | null
          effective_date: string | null
          id: string
          individual_rights: string | null
          international_transfers: string | null
          jurisdiction: string | null
          language: string | null
          last_reviewed: string | null
          legal_bases: string[] | null
          metadata: Json | null
          notice_type: string | null
          publication_url: string | null
          purposes: string[] | null
          recipients: string[] | null
          retention_periods: string | null
          review_frequency: string | null
          status: string | null
          title: string | null
          updated_at: string
          version: string | null
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          automated_decisions?: string | null
          contact_details?: string | null
          content?: string | null
          cookies_policy?: string | null
          created_at?: string
          data_categories_covered?: string[] | null
          data_controller?: string | null
          effective_date?: string | null
          id?: string
          individual_rights?: string | null
          international_transfers?: string | null
          jurisdiction?: string | null
          language?: string | null
          last_reviewed?: string | null
          legal_bases?: string[] | null
          metadata?: Json | null
          notice_type?: string | null
          publication_url?: string | null
          purposes?: string[] | null
          recipients?: string[] | null
          retention_periods?: string | null
          review_frequency?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
          version?: string | null
        }
        Update: {
          approved_by?: string | null
          automated_decisions?: string | null
          contact_details?: string | null
          content?: string | null
          cookies_policy?: string | null
          created_at?: string
          data_categories_covered?: string[] | null
          data_controller?: string | null
          effective_date?: string | null
          id?: string
          individual_rights?: string | null
          international_transfers?: string | null
          jurisdiction?: string | null
          language?: string | null
          last_reviewed?: string | null
          legal_bases?: string[] | null
          metadata?: Json | null
          notice_type?: string | null
          publication_url?: string | null
          purposes?: string[] | null
          recipients?: string[] | null
          retention_periods?: string | null
          review_frequency?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
          version?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      redirects: {
        Row: {
          created_at: string
          from_path: string
          id: string
          status_code: number
          to_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_path: string
          id?: string
          status_code?: number
          to_path: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          from_path?: string
          id?: string
          status_code?: number
          to_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      reputation_scan_submissions: {
        Row: {
          admin_notes: string | null
          company: string | null
          created_at: string
          details: string | null
          email: string | null
          full_name: string | null
          id: string
          keywords: string | null
          metadata: Json | null
          phone: string | null
          scan_type: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          company?: string | null
          created_at?: string
          details?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          keywords?: string | null
          metadata?: Json | null
          phone?: string | null
          scan_type?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          company?: string | null
          created_at?: string
          details?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          keywords?: string | null
          metadata?: Json | null
          phone?: string | null
          scan_type?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      reputation_scores: {
        Row: {
          client_id: string | null
          computed_at: string
          created_at: string
          entity_name: string | null
          id: string
          metadata: Json | null
          sentiment_score: number | null
          threat_score: number | null
          visibility_score: number | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          computed_at?: string
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          sentiment_score?: number | null
          threat_score?: number | null
          visibility_score?: number | null
        }
        Update: {
          client_id?: string | null
          computed_at?: string
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          sentiment_score?: number | null
          threat_score?: number | null
          visibility_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "reputation_scores_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client_portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reputation_scores_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      requiem_jobs: {
        Row: {
          client_id: string | null
          completed_at: string | null
          created_at: string
          deployed_domains: Json | null
          entity_config: Json | null
          entity_name: string | null
          error_message: string | null
          generated_pages: Json | null
          id: string
          job_type: string | null
          query: string | null
          result_summary: Json | null
          scan_results: Json | null
          scheduled_for: string | null
          started_at: string | null
          status: string
          updated_at: string
          urls: string[] | null
          variant_count: number
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          deployed_domains?: Json | null
          entity_config?: Json | null
          entity_name?: string | null
          error_message?: string | null
          generated_pages?: Json | null
          id?: string
          job_type?: string | null
          query?: string | null
          result_summary?: Json | null
          scan_results?: Json | null
          scheduled_for?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
          urls?: string[] | null
          variant_count?: number
        }
        Update: {
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          deployed_domains?: Json | null
          entity_config?: Json | null
          entity_name?: string | null
          error_message?: string | null
          generated_pages?: Json | null
          id?: string
          job_type?: string | null
          query?: string | null
          result_summary?: Json | null
          scan_results?: Json | null
          scheduled_for?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
          urls?: string[] | null
          variant_count?: number
        }
        Relationships: []
      }
      requiem_payloads: {
        Row: {
          author_name: string | null
          created_at: string
          deployed_url: string | null
          filename: string
          html_content: string | null
          id: string
          job_id: string | null
          pub_date: string | null
          scan_result_id: string | null
          title: string | null
          variant_index: number | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          created_at?: string
          deployed_url?: string | null
          filename: string
          html_content?: string | null
          id?: string
          job_id?: string | null
          pub_date?: string | null
          scan_result_id?: string | null
          title?: string | null
          variant_index?: number | null
        }
        Update: {
          author_name?: string | null
          created_at?: string
          deployed_url?: string | null
          filename?: string
          html_content?: string | null
          id?: string
          job_id?: string | null
          pub_date?: string | null
          scan_result_id?: string | null
          title?: string | null
          variant_index?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "requiem_payloads_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "requiem_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requiem_payloads_scan_result_id_fkey"
            columns: ["scan_result_id"]
            isOneToOne: false
            referencedRelation: "requiem_scan_results"
            referencedColumns: ["id"]
          },
        ]
      }
      requiem_scan_results: {
        Row: {
          authority_score: number | null
          content_text: string | null
          created_at: string
          entity_identity: Json | null
          id: string
          image_url: string | null
          is_negative: boolean | null
          job_id: string | null
          paragraphs: Json | null
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          authority_score?: number | null
          content_text?: string | null
          created_at?: string
          entity_identity?: Json | null
          id?: string
          image_url?: string | null
          is_negative?: boolean | null
          job_id?: string | null
          paragraphs?: Json | null
          title?: string | null
          url: string
        }
        Update: {
          authority_score?: number | null
          content_text?: string | null
          created_at?: string
          entity_identity?: Json | null
          id?: string
          image_url?: string | null
          is_negative?: boolean | null
          job_id?: string | null
          paragraphs?: Json | null
          title?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "requiem_scan_results_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "requiem_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      requiem_serp_snapshots: {
        Row: {
          captured_at: string
          created_at: string
          id: string
          job_id: string | null
          parsed_results: Json | null
          query: string
          raw_response: Json | null
          search_engine: string | null
          total_results: number | null
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          created_at?: string
          id?: string
          job_id?: string | null
          parsed_results?: Json | null
          query: string
          raw_response?: Json | null
          search_engine?: string | null
          total_results?: number | null
        }
        Update: {
          captured_at?: string
          created_at?: string
          id?: string
          job_id?: string | null
          parsed_results?: Json | null
          query?: string
          raw_response?: Json | null
          search_engine?: string | null
          total_results?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "requiem_serp_snapshots_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "requiem_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      scan_results: {
        Row: {
          ai_detection_confidence: number | null
          confidence_score: number | null
          content: string | null
          created_at: string
          detected_entities: Json | null
          domain_authority: number | null
          entity_name: string | null
          id: string
          incident_playbook: string | null
          media_is_ai_generated: boolean | null
          metadata: Json | null
          platform: string | null
          potential_reach: number | null
          rank_position: number | null
          sentiment: string | null
          serpapi_query_id: string | null
          severity: string | null
          source_credibility_score: number | null
          source_type: string | null
          status: string | null
          threat_type: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          ai_detection_confidence?: number | null
          confidence_score?: number | null
          content?: string | null
          created_at?: string
          detected_entities?: Json | null
          domain_authority?: number | null
          entity_name?: string | null
          id?: string
          incident_playbook?: string | null
          media_is_ai_generated?: boolean | null
          metadata?: Json | null
          platform?: string | null
          potential_reach?: number | null
          rank_position?: number | null
          sentiment?: string | null
          serpapi_query_id?: string | null
          severity?: string | null
          source_credibility_score?: number | null
          source_type?: string | null
          status?: string | null
          threat_type?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          ai_detection_confidence?: number | null
          confidence_score?: number | null
          content?: string | null
          created_at?: string
          detected_entities?: Json | null
          domain_authority?: number | null
          entity_name?: string | null
          id?: string
          incident_playbook?: string | null
          media_is_ai_generated?: boolean | null
          metadata?: Json | null
          platform?: string | null
          potential_reach?: number | null
          rank_position?: number | null
          sentiment?: string | null
          serpapi_query_id?: string | null
          severity?: string | null
          source_credibility_score?: number | null
          source_type?: string | null
          status?: string | null
          threat_type?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      scanner_query_log: {
        Row: {
          executed_at: string
          execution_time_ms: number | null
          id: string
          metadata: Json | null
          platform: string | null
          query_text: string | null
          results_count: number | null
          results_matched_entity: number | null
          source: string | null
          total_results_returned: number | null
        }
        ComputedFields: never
        Insert: {
          executed_at?: string
          execution_time_ms?: number | null
          id?: string
          metadata?: Json | null
          platform?: string | null
          query_text?: string | null
          results_count?: number | null
          results_matched_entity?: number | null
          source?: string | null
          total_results_returned?: number | null
        }
        Update: {
          executed_at?: string
          execution_time_ms?: number | null
          id?: string
          metadata?: Json | null
          platform?: string | null
          query_text?: string | null
          results_count?: number | null
          results_matched_entity?: number | null
          source?: string | null
          total_results_returned?: number | null
        }
        Relationships: []
      }
      shield_ai_outputs: {
        Row: {
          alert_id: string | null
          created_at: string
          created_by: string | null
          function_name: string
          id: string
          input_summary: string | null
          model_used: string | null
          output_text: string | null
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          created_at?: string
          created_by?: string | null
          function_name: string
          id?: string
          input_summary?: string | null
          model_used?: string | null
          output_text?: string | null
        }
        Update: {
          alert_id?: string | null
          created_at?: string
          created_by?: string | null
          function_name?: string
          id?: string
          input_summary?: string | null
          model_used?: string | null
          output_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shield_ai_outputs_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_alert_events: {
        Row: {
          actor_id: string | null
          alert_id: string
          created_at: string
          event_type: string
          from_status: Database["public"]["Enums"]["shield_alert_status"] | null
          id: string
          metadata: NonNullable<Json>
          notes: string | null
          to_status: Database["public"]["Enums"]["shield_alert_status"] | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          alert_id: string
          created_at?: string
          event_type: string
          from_status?:
            | Database["public"]["Enums"]["shield_alert_status"]
            | null
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          to_status?: Database["public"]["Enums"]["shield_alert_status"] | null
        }
        Update: {
          actor_id?: string | null
          alert_id?: string
          created_at?: string
          event_type?: string
          from_status?:
            | Database["public"]["Enums"]["shield_alert_status"]
            | null
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          to_status?: Database["public"]["Enums"]["shield_alert_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "shield_alert_events_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_alerts: {
        Row: {
          alert_type: Database["public"]["Enums"]["shield_alert_type"]
          assigned_to: string | null
          client_id: string | null
          client_visible: boolean
          confidence_score: number
          created_at: string
          created_by: string | null
          detected_at: string
          entity_name: string | null
          harm_score: number
          id: string
          legal_risk_score: number
          public_risk_score: number
          reach_score: number
          severity: Database["public"]["Enums"]["shield_severity"]
          source: string | null
          source_platform: string | null
          source_threat_id: string | null
          source_url: string | null
          status: Database["public"]["Enums"]["shield_alert_status"]
          summary: string | null
          title: string
          total_score: number
          updated_at: string
          urgency_score: number
        }
        ComputedFields: never
        Insert: {
          alert_type?: Database["public"]["Enums"]["shield_alert_type"]
          assigned_to?: string | null
          client_id?: string | null
          client_visible?: boolean
          confidence_score?: number
          created_at?: string
          created_by?: string | null
          detected_at?: string
          entity_name?: string | null
          harm_score?: number
          id?: string
          legal_risk_score?: number
          public_risk_score?: number
          reach_score?: number
          severity?: Database["public"]["Enums"]["shield_severity"]
          source?: string | null
          source_platform?: string | null
          source_threat_id?: string | null
          source_url?: string | null
          status?: Database["public"]["Enums"]["shield_alert_status"]
          summary?: string | null
          title: string
          total_score?: number
          updated_at?: string
          urgency_score?: number
        }
        Update: {
          alert_type?: Database["public"]["Enums"]["shield_alert_type"]
          assigned_to?: string | null
          client_id?: string | null
          client_visible?: boolean
          confidence_score?: number
          created_at?: string
          created_by?: string | null
          detected_at?: string
          entity_name?: string | null
          harm_score?: number
          id?: string
          legal_risk_score?: number
          public_risk_score?: number
          reach_score?: number
          severity?: Database["public"]["Enums"]["shield_severity"]
          source?: string | null
          source_platform?: string | null
          source_threat_id?: string | null
          source_url?: string | null
          status?: Database["public"]["Enums"]["shield_alert_status"]
          summary?: string | null
          title?: string
          total_score?: number
          updated_at?: string
          urgency_score?: number
        }
        Relationships: []
      }
      shield_decision_logs: {
        Row: {
          actor_id: string | null
          alert_id: string | null
          created_at: string
          decision: string
          id: string
          incident_id: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          alert_id?: string | null
          created_at?: string
          decision: string
          id?: string
          incident_id?: string | null
          reason?: string | null
        }
        Update: {
          actor_id?: string | null
          alert_id?: string | null
          created_at?: string
          decision?: string
          id?: string
          incident_id?: string | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shield_decision_logs_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shield_decision_logs_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "shield_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_evidence_items: {
        Row: {
          alert_id: string
          captured_at: string
          captured_by: string | null
          captured_text: string | null
          content_hash: string | null
          evidence_type: string
          id: string
          metadata: NonNullable<Json>
          notes: string | null
          source_platform: string | null
          source_url: string | null
          storage_path: string | null
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          captured_at?: string
          captured_by?: string | null
          captured_text?: string | null
          content_hash?: string | null
          evidence_type: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          source_platform?: string | null
          source_url?: string | null
          storage_path?: string | null
        }
        Update: {
          alert_id?: string
          captured_at?: string
          captured_by?: string | null
          captured_text?: string | null
          content_hash?: string | null
          evidence_type?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          source_platform?: string | null
          source_url?: string | null
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shield_evidence_items_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_incident_alerts: {
        Row: {
          alert_id: string
          incident_id: string
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          incident_id: string
        }
        Update: {
          alert_id?: string
          incident_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shield_incident_alerts_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shield_incident_alerts_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "shield_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_incident_tasks: {
        Row: {
          created_at: string
          due_at: string | null
          id: string
          incident_id: string
          owner_id: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_at?: string | null
          id?: string
          incident_id: string
          owner_id?: string | null
          status?: string
          title: string
        }
        Update: {
          created_at?: string
          due_at?: string | null
          id?: string
          incident_id?: string
          owner_id?: string | null
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "shield_incident_tasks_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "shield_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_incidents: {
        Row: {
          client_id: string | null
          created_at: string
          id: string
          owner_id: string | null
          severity: Database["public"]["Enums"]["shield_severity"]
          status: string
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          id?: string
          owner_id?: string | null
          severity?: Database["public"]["Enums"]["shield_severity"]
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          id?: string
          owner_id?: string | null
          severity?: Database["public"]["Enums"]["shield_severity"]
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      shield_intake_upload_rate_limits: {
        Row: {
          created_at: string
          id: string
          ip_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_hash: string
        }
        Update: {
          created_at?: string
          id?: string
          ip_hash?: string
        }
        Relationships: []
      }
      shield_public_warnings: {
        Row: {
          alert_id: string | null
          approved_at: string | null
          approved_by: string | null
          body: string
          client_id: string | null
          created_at: string
          id: string
          published_url: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          body: string
          client_id?: string | null
          created_at?: string
          id?: string
          published_url?: string | null
          status?: string
          title: string
        }
        Update: {
          alert_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          body?: string
          client_id?: string | null
          created_at?: string
          id?: string
          published_url?: string | null
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "shield_public_warnings_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_route_templates: {
        Row: {
          active: boolean
          created_at: string
          id: string
          provider: string | null
          route: string
          template_body: string
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          provider?: string | null
          route: string
          template_body: string
          title: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          provider?: string | null
          route?: string
          template_body?: string
          title?: string
        }
        Relationships: []
      }
      shield_score_events: {
        Row: {
          actor_id: string | null
          alert_id: string
          confidence_score: number
          created_at: string
          harm_score: number
          id: string
          legal_risk_score: number
          metadata: NonNullable<Json>
          public_risk_score: number
          reach_score: number
          reason: string | null
          severity: Database["public"]["Enums"]["shield_severity"]
          total_score: number
          urgency_score: number
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          alert_id: string
          confidence_score?: number
          created_at?: string
          harm_score?: number
          id?: string
          legal_risk_score?: number
          metadata?: NonNullable<Json>
          public_risk_score?: number
          reach_score?: number
          reason?: string | null
          severity?: Database["public"]["Enums"]["shield_severity"]
          total_score?: number
          urgency_score?: number
        }
        Update: {
          actor_id?: string | null
          alert_id?: string
          confidence_score?: number
          created_at?: string
          harm_score?: number
          id?: string
          legal_risk_score?: number
          metadata?: NonNullable<Json>
          public_risk_score?: number
          reach_score?: number
          reason?: string | null
          severity?: Database["public"]["Enums"]["shield_severity"]
          total_score?: number
          urgency_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "shield_score_events_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_takedown_cases: {
        Row: {
          abuse_contact: string | null
          alert_id: string
          created_at: string
          created_by: string | null
          id: string
          legal_basis: string | null
          notes: string | null
          oblivion_takedown_id: string | null
          removed_at: string | null
          response_due_at: string | null
          route: string
          status: Database["public"]["Enums"]["shield_takedown_status"]
          submitted_at: string | null
          target_provider: string | null
          target_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abuse_contact?: string | null
          alert_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          legal_basis?: string | null
          notes?: string | null
          oblivion_takedown_id?: string | null
          removed_at?: string | null
          response_due_at?: string | null
          route: string
          status?: Database["public"]["Enums"]["shield_takedown_status"]
          submitted_at?: string | null
          target_provider?: string | null
          target_url?: string | null
          updated_at?: string
        }
        Update: {
          abuse_contact?: string | null
          alert_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          legal_basis?: string | null
          notes?: string | null
          oblivion_takedown_id?: string | null
          removed_at?: string | null
          response_due_at?: string | null
          route?: string
          status?: Database["public"]["Enums"]["shield_takedown_status"]
          submitted_at?: string | null
          target_provider?: string | null
          target_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shield_takedown_cases_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "shield_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_takedown_submissions: {
        Row: {
          body: string
          channel: string
          created_at: string
          external_ref: string | null
          id: string
          recipient: string | null
          subject: string | null
          submitted_by: string | null
          takedown_case_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          channel?: string
          created_at?: string
          external_ref?: string | null
          id?: string
          recipient?: string | null
          subject?: string | null
          submitted_by?: string | null
          takedown_case_id: string
        }
        Update: {
          body?: string
          channel?: string
          created_at?: string
          external_ref?: string | null
          id?: string
          recipient?: string | null
          subject?: string | null
          submitted_by?: string | null
          takedown_case_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shield_takedown_submissions_takedown_case_id_fkey"
            columns: ["takedown_case_id"]
            isOneToOne: false
            referencedRelation: "shield_takedown_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      shield_token_audit_events: {
        Row: {
          action: string | null
          created_at: string
          event_type: string
          failure_reason: string | null
          function_name: string | null
          id: string
          ip_address: string | null
          jti: string | null
          metadata: NonNullable<Json>
          success: boolean
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          created_at?: string
          event_type: string
          failure_reason?: string | null
          function_name?: string | null
          id?: string
          ip_address?: string | null
          jti?: string | null
          metadata?: NonNullable<Json>
          success: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string | null
          created_at?: string
          event_type?: string
          failure_reason?: string | null
          function_name?: string | null
          id?: string
          ip_address?: string | null
          jti?: string | null
          metadata?: NonNullable<Json>
          success?: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      shield_used_jtis: {
        Row: {
          action: string
          consumed_at: string
          consumed_by_function: string
          expires_at: string
          ip_address: string | null
          jti: string
          minted_at: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          consumed_at?: string
          consumed_by_function: string
          expires_at: string
          ip_address?: string | null
          jti: string
          minted_at?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          consumed_at?: string
          consumed_by_function?: string
          expires_at?: string
          ip_address?: string | null
          jti?: string
          minted_at?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      strategy_responses: {
        Row: {
          actions: Json | null
          content: string | null
          created_at: string
          description: string | null
          entity_name: string | null
          executed_at: string | null
          execution_result: Json | null
          id: string
          metadata: Json | null
          priority: string | null
          resources: Json | null
          status: string | null
          strategy_id: string | null
          strategy_type: string | null
          timeframe: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actions?: Json | null
          content?: string | null
          created_at?: string
          description?: string | null
          entity_name?: string | null
          executed_at?: string | null
          execution_result?: Json | null
          id?: string
          metadata?: Json | null
          priority?: string | null
          resources?: Json | null
          status?: string | null
          strategy_id?: string | null
          strategy_type?: string | null
          timeframe?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          actions?: Json | null
          content?: string | null
          created_at?: string
          description?: string | null
          entity_name?: string | null
          executed_at?: string | null
          execution_result?: Json | null
          id?: string
          metadata?: Json | null
          priority?: string | null
          resources?: Json | null
          status?: string | null
          strategy_id?: string | null
          strategy_type?: string | null
          timeframe?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      suppression_assets: {
        Row: {
          asset_title: string | null
          asset_type: string | null
          asset_url: string | null
          created_at: string
          current_rank: number | null
          engagement_score: number | null
          gsc_clicks: number | null
          gsc_ctr: number | null
          gsc_impressions: number | null
          id: string
          metadata: Json | null
          published_at: string | null
          publishing_channel: string | null
          rank_goal: number | null
          status: string | null
          target_keyword: string | null
          title: string | null
          updated_at: string
          url: string | null
          visibility_score: number | null
        }
        ComputedFields: never
        Insert: {
          asset_title?: string | null
          asset_type?: string | null
          asset_url?: string | null
          created_at?: string
          current_rank?: number | null
          engagement_score?: number | null
          gsc_clicks?: number | null
          gsc_ctr?: number | null
          gsc_impressions?: number | null
          id?: string
          metadata?: Json | null
          published_at?: string | null
          publishing_channel?: string | null
          rank_goal?: number | null
          status?: string | null
          target_keyword?: string | null
          title?: string | null
          updated_at?: string
          url?: string | null
          visibility_score?: number | null
        }
        Update: {
          asset_title?: string | null
          asset_type?: string | null
          asset_url?: string | null
          created_at?: string
          current_rank?: number | null
          engagement_score?: number | null
          gsc_clicks?: number | null
          gsc_ctr?: number | null
          gsc_impressions?: number | null
          id?: string
          metadata?: Json | null
          published_at?: string | null
          publishing_channel?: string | null
          rank_goal?: number | null
          status?: string | null
          target_keyword?: string | null
          title?: string | null
          updated_at?: string
          url?: string | null
          visibility_score?: number | null
        }
        Relationships: []
      }
      system_config: {
        Row: {
          config_key: string
          config_value: string | null
          created_at: string
          description: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config_key: string
          config_value?: string | null
          created_at?: string
          description?: string | null
          id?: string
          updated_at?: string
        }
        Update: {
          config_key?: string
          config_value?: string | null
          created_at?: string
          description?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      system_health_checks: {
        Row: {
          check_time: string | null
          check_type: string | null
          created_at: string
          details: Json | null
          id: string
          metrics: Json | null
          module: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          check_time?: string | null
          check_type?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          metrics?: Json | null
          module?: string | null
          status?: string | null
        }
        Update: {
          check_time?: string | null
          check_type?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          metrics?: Json | null
          module?: string | null
          status?: string | null
        }
        Relationships: []
      }
      threat_ingestion_queue: {
        Row: {
          created_at: string
          detected_at: string | null
          id: string
          metadata: Json | null
          source: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_at?: string | null
          id?: string
          metadata?: Json | null
          source?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string
          detected_at?: string | null
          id?: string
          metadata?: Json | null
          source?: string | null
          status?: string | null
        }
        Relationships: []
      }
      threats: {
        Row: {
          content: string | null
          created_at: string
          entity_name: string | null
          id: string
          metadata: Json | null
          severity: string | null
          source: string | null
          status: string | null
          threat_type: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          severity?: string | null
          source?: string | null
          status?: string | null
          threat_type?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          entity_name?: string | null
          id?: string
          metadata?: Json | null
          severity?: string | null
          source?: string | null
          status?: string | null
          threat_type?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: string
          user_id: string
        }
        Update: {
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      client_portal_clients: {
        Row: {
          created_at: string | null
          id: string | null
          industry: string | null
          name: string | null
          onboarded_at: string | null
          status: string | null
          tier: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string | null
          industry?: string | null
          name?: string | null
          onboarded_at?: string | null
          status?: string | null
          tier?: string | null
          website?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string | null
          industry?: string | null
          name?: string | null
          onboarded_at?: string | null
          status?: string | null
          tier?: string | null
          website?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      get_user_client_ids: { Args: { _user_id: string }; Returns: string[] }
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      increment_content_view: { Args: { item_id: string }; Returns: undefined }
      is_current_user_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      log_compliance_activity: {
        Args: {
          p_activity_type?: string
          p_description?: string
          p_entity_name?: string
          p_metadata?: Json
        }
        Returns: undefined
      }
      match_memories: {
        Args: {
          match_count?: number
          match_threshold?: number
          query_embedding: string
        }
        Returns: {
          cluster_id: string
          content_url: string
          decay_score: number
          id: string
          memory_context: string
          memory_type: string
          narrative_summary: string
          similarity: number
        }[]
      }
      portal_resurfacing_event_action: {
        Args: {
          _action: string
          _event_id: string
          _hours?: number
          _notes?: string
        }
        Returns: {
          acknowledged: boolean
          acknowledged_at: string | null
          acknowledged_by: string | null
          assigned_to: string | null
          client_id: string | null
          content_excerpt: string | null
          content_url: string | null
          created_at: string
          decay_delta: number | null
          event_type: string
          footprint_id: string | null
          id: string
          metadata: Json | null
          narrative_category: string | null
          new_decay_score: number | null
          new_threat_30d: number | null
          notified_at: string | null
          prev_decay_score: number | null
          prev_threat_30d: number | null
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          snoozed_until: string | null
          status: string
          threat_delta: number | null
        }
        SetofOptions: {
          from: "*"
          to: "eidetic_resurfacing_events"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      user_owns_client: {
        Args: { _client_id: string; _user_id: string }
        Returns: boolean
      }
      user_owns_entity: {
        Args: { _entity: string; _user_id: string }
        Returns: boolean
      }
      verify_gsc_sync_secret: { Args: { _token: string }; Returns: boolean }
    }
    Enums: {
      shield_alert_status:
        | "new"
        | "triaged"
        | "evidence_required"
        | "evidence_captured"
        | "action_required"
        | "takedown_opened"
        | "legal_review"
        | "law_enforcement_review"
        | "monitoring"
        | "resolved"
        | "false_positive"
      shield_alert_type:
        | "impersonation"
        | "spoofed_domain"
        | "phishing"
        | "scam_ad"
        | "fake_endorsement"
        | "deepfake"
        | "data_leak"
        | "doxxing"
        | "harassment"
        | "defamation_risk"
        | "misinformation"
        | "hostile_narrative"
        | "account_takeover"
        | "dark_web_exposure"
        | "search_result_risk"
        | "unknown"
      shield_severity: "p1_critical" | "p2_high" | "p3_medium" | "p4_low"
      shield_takedown_status:
        | "draft"
        | "submitted"
        | "acknowledged"
        | "removed"
        | "rejected"
        | "escalated"
        | "closed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      shield_alert_status: [
        "new",
        "triaged",
        "evidence_required",
        "evidence_captured",
        "action_required",
        "takedown_opened",
        "legal_review",
        "law_enforcement_review",
        "monitoring",
        "resolved",
        "false_positive",
      ],
      shield_alert_type: [
        "impersonation",
        "spoofed_domain",
        "phishing",
        "scam_ad",
        "fake_endorsement",
        "deepfake",
        "data_leak",
        "doxxing",
        "harassment",
        "defamation_risk",
        "misinformation",
        "hostile_narrative",
        "account_takeover",
        "dark_web_exposure",
        "search_result_risk",
        "unknown",
      ],
      shield_severity: ["p1_critical", "p2_high", "p3_medium", "p4_low"],
      shield_takedown_status: [
        "draft",
        "submitted",
        "acknowledged",
        "removed",
        "rejected",
        "escalated",
        "closed",
      ],
    },
  },
} as const
