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
      admin_users: {
        Row: {
          email: string
          user_id: string
        }
        Insert: {
          email: string
          user_id: string
        }
        Update: {
          email?: string
          user_id?: string
        }
        Relationships: []
      }
      comment_reactions: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          reaction: string
          reactor_id: string
          reactor_key_hash: string | null
          reactor_name: string
        }
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          reaction: string
          reactor_id: string
          reactor_key_hash?: string | null
          reactor_name?: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          reaction?: string
          reactor_id?: string
          reactor_key_hash?: string | null
          reactor_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_reactions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "discussion_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      community_admin_reservations: {
        Row: {
          email: string
        }
        Insert: {
          email: string
        }
        Update: {
          email?: string
        }
        Relationships: []
      }
      discussion_browser_activity: {
        Row: {
          last_post: string | null
          token_hash: string
        }
        Insert: {
          last_post?: string | null
          token_hash: string
        }
        Update: {
          last_post?: string | null
          token_hash?: string
        }
        Relationships: []
      }
      discussion_comments: {
        Row: {
          author_name: string | null
          body: string
          created_at: string
          delete_token_hash: string | null
          deleted: boolean
          edit_key_hash: string | null
          edited_at: string | null
          id: string
          is_creator: boolean
          like_count: number
          parent_id: string | null
          pinned: boolean
          profile_handle: string | null
          profile_type: string | null
        }
        Insert: {
          author_name?: string | null
          body: string
          created_at?: string
          delete_token_hash?: string | null
          deleted?: boolean
          edit_key_hash?: string | null
          edited_at?: string | null
          id?: string
          is_creator?: boolean
          like_count?: number
          parent_id?: string | null
          pinned?: boolean
          profile_handle?: string | null
          profile_type?: string | null
        }
        Update: {
          author_name?: string | null
          body?: string
          created_at?: string
          delete_token_hash?: string | null
          deleted?: boolean
          edit_key_hash?: string | null
          edited_at?: string | null
          id?: string
          is_creator?: boolean
          like_count?: number
          parent_id?: string | null
          pinned?: boolean
          profile_handle?: string | null
          profile_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discussion_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "discussion_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      discussion_reactions: {
        Row: {
          comment_id: string
          count: number
          reaction: string
        }
        Insert: {
          comment_id: string
          count?: number
          reaction: string
        }
        Update: {
          comment_id?: string
          count?: number
          reaction?: string
        }
        Relationships: [
          {
            foreignKeyName: "discussion_reactions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "discussion_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      discussion_votes: {
        Row: {
          comment_id: string
          reaction: string
          token_hash: string
        }
        Insert: {
          comment_id: string
          reaction: string
          token_hash: string
        }
        Update: {
          comment_id?: string
          reaction?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "discussion_votes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "discussion_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_hashed_reaction: {
        Args: {
          _comment_id: string
          _reaction: string
          _reactor_id: string
          _reactor_name?: string
        }
        Returns: string
      }
      add_reaction: {
        Args: {
          _comment_id: string
          _reaction: string
          _reactor_id: string
          _reactor_name?: string
        }
        Returns: boolean
      }
      community_can_change: {
        Args: { _id: string; _key: string }
        Returns: boolean
      }
      create_community_comment: {
        Args: {
          _body: string
          _name?: string
          _parent?: string
          _profile_handle?: string
          _profile_type?: string
          _token: string
        }
        Returns: Json
      }
      delete_comment: { Args: { _id: string; _key: string }; Returns: boolean }
      delete_discussion_comment: {
        Args: { _id: string; _token: string }
        Returns: boolean
      }
      edit_comment: {
        Args: { _id: string; _key: string; _new_text: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      list_comment_reactions: {
        Args: { _comment_ids: string[]; _reactor_id: string }
        Returns: {
          comment_id: string
          created_at: string
          is_self: boolean
          reaction: string
          reactor_name: string
        }[]
      }
      post_community_comment: {
        Args: {
          _body: string
          _name?: string
          _parent?: string
          _profile_handle?: string
          _profile_type?: string
          _token: string
        }
        Returns: string
      }
      public_comment_reactions: {
        Args: { _comment_ids: string[] }
        Returns: {
          comment_id: string
          created_at: string
          reaction: string
          reactor_name: string
        }[]
      }
      remove_reaction:
        | {
            Args: {
              _comment_id: string
              _reaction: string
              _reactor_id: string
            }
            Returns: boolean
          }
        | {
            Args: {
              _comment_id: string
              _reaction: string
              _reactor_id: string
              _reactor_name: string
            }
            Returns: boolean
          }
      toggle_community_reaction: {
        Args: { _id: string; _reaction: string; _token: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
