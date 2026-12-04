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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      fan_suggestions: {
        Row: {
          approved_at: string | null
          box: string
          created_at: string
          from_name: string | null
          id: string
          kind: string | null
          status: string
          what: string
          why: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          box: string
          created_at?: string
          from_name?: string | null
          id?: string
          kind?: string | null
          status?: string
          what: string
          why?: string | null
        }
        Update: {
          approved_at?: string | null
          box?: string
          created_at?: string
          from_name?: string | null
          id?: string
          kind?: string | null
          status?: string
          what?: string
          why?: string | null
        }
        Relationships: []
      }
      guestbook_entries: {
        Row: {
          approved_at: string | null
          created_at: string
          episode: string | null
          id: string
          message: string
          name: string
          page: string | null
          place: string | null
          reply: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          created_at?: string
          episode?: string | null
          id?: string
          message: string
          name: string
          page?: string | null
          place?: string | null
          reply?: string | null
          status?: string
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          episode?: string | null
          id?: string
          message?: string
          name?: string
          page?: string | null
          place?: string | null
          reply?: string | null
          status?: string
        }
        Relationships: []
      }
      guestbook_key_failures: {
        Row: {
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
        }
        Update: {
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      guestbook_settings: {
        Row: {
          id: number
          key_hash: string
          key_salt: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          key_hash: string
          key_salt: string
          updated_at?: string
        }
        Update: {
          id?: number
          key_hash?: string
          key_salt?: string
          updated_at?: string
        }
        Relationships: []
      }
      interview_suggestions: {
        Row: {
          approved_at: string | null
          created_at: string
          from_name: string | null
          id: string
          status: string
          who: string
          why: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          created_at?: string
          from_name?: string | null
          id?: string
          status?: string
          who: string
          why?: string | null
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          from_name?: string | null
          id?: string
          status?: string
          who?: string
          why?: string | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          consented_at: string
          created_at: string
          email: string
          id: string
          unsubscribe_token: string
          unsubscribed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consented_at: string
          created_at?: string
          email: string
          id?: string
          unsubscribe_token?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          consented_at?: string
          created_at?: string
          email?: string
          id?: string
          unsubscribe_token?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      page_suggestions: {
        Row: {
          created_at: string
          done_at: string | null
          email: string | null
          from_name: string | null
          id: string
          message: string
          page_path: string
          page_title: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done_at?: string | null
          email?: string | null
          from_name?: string | null
          id?: string
          message: string
          page_path: string
          page_title?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          done_at?: string | null
          email?: string | null
          from_name?: string | null
          id?: string
          message?: string
          page_path?: string
          page_title?: string | null
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
