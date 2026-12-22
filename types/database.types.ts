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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      account_private: {
        Row: {
          created_at: string
          email: string | null
          is_permanently_suspended: boolean
          privacy_agreed_at: string | null
          suspended_at: string | null
          suspended_by: string | null
          suspended_duration: string | null
          suspended_reason: string | null
          suspended_until: string | null
          terms_agreed_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          is_permanently_suspended?: boolean
          privacy_agreed_at?: string | null
          suspended_at?: string | null
          suspended_by?: string | null
          suspended_duration?: string | null
          suspended_reason?: string | null
          suspended_until?: string | null
          terms_agreed_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          is_permanently_suspended?: boolean
          privacy_agreed_at?: string | null
          suspended_at?: string | null
          suspended_by?: string | null
          suspended_duration?: string | null
          suspended_reason?: string | null
          suspended_until?: string | null
          terms_agreed_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_private_suspended_by_fkey"
            columns: ["suspended_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_private_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_profiles: {
        Row: {
          careers: NonNullable<Json>
          contact_email: string | null
          contact_message: string | null
          created_at: string
          external_links: NonNullable<Json>
          headline: string | null
          introduction: string | null
          namecard_education: string | null
          namecard_handle: string | null
          namecard_image_path: string | null
          namecard_name: string | null
          namecard_target_job: string | null
          skill_groups: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          careers?: NonNullable<Json>
          contact_email?: string | null
          contact_message?: string | null
          created_at?: string
          external_links?: NonNullable<Json>
          headline?: string | null
          introduction?: string | null
          namecard_education?: string | null
          namecard_handle?: string | null
          namecard_image_path?: string | null
          namecard_name?: string | null
          namecard_target_job?: string | null
          skill_groups?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          careers?: NonNullable<Json>
          contact_email?: string | null
          contact_message?: string | null
          created_at?: string
          external_links?: NonNullable<Json>
          headline?: string | null
          introduction?: string | null
          namecard_education?: string | null
          namecard_handle?: string | null
          namecard_image_path?: string | null
          namecard_name?: string | null
          namecard_target_job?: string | null
          skill_groups?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          id: number
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: never
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      category_tools: {
        Row: {
          category_id: number
          sort_order: number
          tool_id: number
        }
        ComputedFields: never
        Insert: {
          category_id: number
          sort_order?: number
          tool_id: number
        }
        Update: {
          category_id?: number
          sort_order?: number
          tool_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "category_tools_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "category_tools_tool_id_fkey"
            columns: ["tool_id"]
            isOneToOne: false
            referencedRelation: "tools"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          author_id: string
          content: string
          created_at: string
          deleted_at: string | null
          edited_at: string | null
          id: number
          is_deleted: boolean
          is_edited: boolean
          parent_id: number | null
          post_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: never
          is_deleted?: boolean
          is_edited?: boolean
          parent_id?: number | null
          post_id: number
          updated_at?: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: never
          is_deleted?: boolean
          is_edited?: boolean
          parent_id?: number | null
          post_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "v_public_posts_feed"
            referencedColumns: ["id"]
          },
        ]
      }
      comparisons: {
        Row: {
          after_end_date: string
          after_start_date: string
          before_end_date: string
          before_start_date: string
          created_at: string
          id: number
          summary: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          after_end_date: string
          after_start_date: string
          before_end_date: string
          before_start_date: string
          created_at?: string
          id?: never
          summary?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          after_end_date?: string
          after_start_date?: string
          before_end_date?: string
          before_start_date?: string
          created_at?: string
          id?: never
          summary?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comparisons_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      likes: {
        Row: {
          created_at: string
          post_id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: number
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "v_public_posts_feed"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          actor_id: string | null
          comment_id: number | null
          created_at: string
          id: number
          is_read: boolean
          message: string
          post_id: number | null
          read_at: string | null
          recipient_id: string
          schedule_id: number | null
          schedule_target_date: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          comment_id?: number | null
          created_at?: string
          id?: never
          is_read?: boolean
          message: string
          post_id?: number | null
          read_at?: string | null
          recipient_id: string
          schedule_id?: number | null
          schedule_target_date?: string | null
          type: string
        }
        Update: {
          actor_id?: string | null
          comment_id?: number | null
          created_at?: string
          id?: never
          is_read?: boolean
          message?: string
          post_id?: number | null
          read_at?: string | null
          recipient_id?: string
          schedule_id?: number | null
          schedule_target_date?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "v_public_posts_feed"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "schedules"
            referencedColumns: ["id"]
          },
        ]
      }
      post_images: {
        Row: {
          created_at: string
          file_size: number
          id: string
          mime_type: string
          original_filename: string
          post_id: number
          sort_order: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_size: number
          id?: string
          mime_type: string
          original_filename: string
          post_id: number
          sort_order?: number
          storage_path: string
        }
        Update: {
          created_at?: string
          file_size?: number
          id?: string
          mime_type?: string
          original_filename?: string
          post_id?: number
          sort_order?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_images_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_images_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "v_public_posts_feed"
            referencedColumns: ["id"]
          },
        ]
      }
      post_tags: {
        Row: {
          created_at: string
          post_id: number
          tag_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: number
          tag_id: number
        }
        Update: {
          created_at?: string
          post_id?: number
          tag_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "post_tags_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_tags_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "v_public_posts_feed"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      post_tools: {
        Row: {
          created_at: string
          custom_name: string | null
          id: number
          post_id: number
          tool_id: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_name?: string | null
          id?: never
          post_id: number
          tool_id?: number | null
        }
        Update: {
          created_at?: string
          custom_name?: string | null
          id?: never
          post_id?: number
          tool_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "post_tools_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_tools_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "v_public_posts_feed"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_tools_tool_id_fkey"
            columns: ["tool_id"]
            isOneToOne: false
            referencedRelation: "tools"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          author_id: string
          category_id: number | null
          comment_count: number
          content: Json | null
          content_text: string | null
          created_at: string
          id: number
          like_count: number
          pinned_at: string | null
          published_at: string | null
          status: string
          thumbnail_image_id: string | null
          title: string | null
          updated_at: string
          view_count: number
          visibility: string
          work_type_id: number | null
        }
        ComputedFields: never
        Insert: {
          author_id: string
          category_id?: number | null
          comment_count?: number
          content?: Json | null
          content_text?: string | null
          created_at?: string
          id?: never
          like_count?: number
          pinned_at?: string | null
          published_at?: string | null
          status?: string
          thumbnail_image_id?: string | null
          title?: string | null
          updated_at?: string
          view_count?: number
          visibility?: string
          work_type_id?: number | null
        }
        Update: {
          author_id?: string
          category_id?: number | null
          comment_count?: number
          content?: Json | null
          content_text?: string | null
          created_at?: string
          id?: never
          like_count?: number
          pinned_at?: string | null
          published_at?: string | null
          status?: string
          thumbnail_image_id?: string | null
          title?: string | null
          updated_at?: string
          view_count?: number
          visibility?: string
          work_type_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_posts_thumbnail"
            columns: ["thumbnail_image_id"]
            isOneToOne: false
            referencedRelation: "post_images"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_work_type_id_fkey"
            columns: ["work_type_id"]
            isOneToOne: false
            referencedRelation: "work_types"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          auth_user_id: string | null
          avatar_path: string | null
          banner_icon: string
          banner_path: string | null
          bio: string | null
          created_at: string
          deleted_at: string | null
          desired_field: string | null
          desired_job: string | null
          grade_status: string | null
          id: string
          major: string | null
          nickname: string | null
          role: string
          school: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          avatar_path?: string | null
          banner_icon?: string
          banner_path?: string | null
          bio?: string | null
          created_at?: string
          deleted_at?: string | null
          desired_field?: string | null
          desired_job?: string | null
          grade_status?: string | null
          id: string
          major?: string | null
          nickname?: string | null
          role?: string
          school?: string | null
          updated_at?: string
        }
        Update: {
          auth_user_id?: string | null
          avatar_path?: string | null
          banner_icon?: string
          banner_path?: string | null
          bio?: string | null
          created_at?: string
          deleted_at?: string | null
          desired_field?: string | null
          desired_job?: string | null
          grade_status?: string | null
          id?: string
          major?: string | null
          nickname?: string | null
          role?: string
          school?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      schedules: {
        Row: {
          completed_at: string | null
          created_at: string
          id: number
          is_completed: boolean
          memo: string | null
          schedule_date: string
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: never
          is_completed?: boolean
          memo?: string | null
          schedule_date: string
          title: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: never
          is_completed?: boolean
          memo?: string | null
          schedule_date?: string
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedules_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          created_at: string
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          name: string
        }
        Update: {
          created_at?: string
          id?: never
          name?: string
        }
        Relationships: []
      }
      tools: {
        Row: {
          created_at: string
          id: number
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: never
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      work_types: {
        Row: {
          created_at: string
          id: number
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: never
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      v_public_posts_feed: {
        Row: {
          author_id: string | null
          author_nickname: string | null
          avatar_path: string | null
          category_id: number | null
          category_name: string | null
          category_slug: string | null
          comment_count: number | null
          content: Json | null
          content_text: string | null
          created_at: string | null
          desired_job: string | null
          id: number | null
          like_count: number | null
          pinned_at: string | null
          popularity_score: number | null
          published_at: string | null
          resolved_thumbnail_image_id: string | null
          status: string | null
          thumbnail_image_id: string | null
          title: string | null
          updated_at: string | null
          view_count: number | null
          visibility: string | null
          work_type_id: number | null
          work_type_name: string | null
          work_type_slug: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "fk_posts_thumbnail"
            columns: ["thumbnail_image_id"]
            isOneToOne: false
            referencedRelation: "post_images"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_work_type_id_fkey"
            columns: ["work_type_id"]
            isOneToOne: false
            referencedRelation: "work_types"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      admin_save_tool: {
        Args: {
          p_category_ids?: number[]
          p_is_active?: boolean
          p_name?: string
          p_sort_order?: number
          p_tool_id?: number
        }
        Returns: number
      }
      admin_search_all: {
        Args: {
          p_limit?: number
          p_offset?: number
          p_query: string
          p_tab?: string
        }
        Returns: Json
      }
      attach_post_tag: {
        Args: { p_name: string; p_post_id: number }
        Returns: number
      }
      calculate_popularity_score: {
        Args: {
          p_like_count: number
          p_published_at: string
          p_view_count: number
        }
        Returns: number
      }
      can_manage_post: { Args: { p_post_id: number }; Returns: boolean }
      can_read_post: { Args: { p_post_id: number }; Returns: boolean }
      check_nickname_available: {
        Args: { p_exclude_user_id?: string; p_nickname: string }
        Returns: boolean
      }
      delete_comment_safely: { Args: { p_comment_id: number }; Returns: string }
      get_admin_dashboard_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          suspended_users: number
          total_comments: number
          total_posts: number
          total_users: number
        }[]
      }
      get_category_popular_cards: {
        Args: { p_days?: number }
        Returns: {
          category_id: number
          category_name: string
          category_slug: string
          popularity_score: number
          post_id: number
          post_title: string
          published_at: string
          resolved_thumbnail_image_id: string
          sort_order: number
        }[]
      }
      get_growth_period_stats: {
        Args: { p_end_date: string; p_start_date: string; p_user_id: string }
        Returns: Json
      }
      get_my_suspension: {
        Args: Record<PropertyKey, never>
        Returns: {
          is_permanently_suspended: boolean
          suspended_at: string
          suspended_duration: string
          suspended_reason: string
          suspended_until: string
        }[]
      }
      get_popular_posts: {
        Args: { p_days?: number; p_limit?: number }
        Returns: {
          author_id: string | null
          author_nickname: string | null
          avatar_path: string | null
          category_id: number | null
          category_name: string | null
          category_slug: string | null
          comment_count: number | null
          content: Json | null
          content_text: string | null
          created_at: string | null
          desired_job: string | null
          id: number | null
          like_count: number | null
          pinned_at: string | null
          popularity_score: number | null
          published_at: string | null
          resolved_thumbnail_image_id: string | null
          status: string | null
          thumbnail_image_id: string | null
          title: string | null
          updated_at: string | null
          view_count: number | null
          visibility: string | null
          work_type_id: number | null
          work_type_name: string | null
          work_type_slug: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "v_public_posts_feed"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_meaningful_post_content: {
        Args: { p_content: Json; p_content_text: string }
        Returns: boolean
      }
      increment_post_view_count: {
        Args: { p_post_id: number }
        Returns: number
      }
      is_active_user: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      mark_all_notifications_read: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      search_public_posts: {
        Args: {
          p_category_slug?: string
          p_page?: number
          p_page_size?: number
          p_query?: string
          p_sort?: string
          p_tool_ids?: number[]
        }
        Returns: {
          author_id: string
          author_nickname: string
          avatar_path: string
          category_id: number
          category_name: string
          category_slug: string
          comment_count: number
          content: Json
          content_text: string
          created_at: string
          desired_job: string
          id: number
          is_liked: boolean
          like_count: number
          pinned_at: string
          popularity_score: number
          published_at: string
          resolved_thumbnail_image_id: string
          status: string
          thumbnail_image_id: string
          title: string
          total_count: number
          updated_at: string
          view_count: number
          visibility: string
          work_type_id: number
          work_type_name: string
          work_type_slug: string
        }[]
      }
      send_schedule_deadline_notifications: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      set_user_suspension: {
        Args: { p_duration?: string; p_reason?: string; p_user_id: string }
        Returns: undefined
      }
      sync_post_tags: {
        Args: { p_post_id: number; p_tag_names: string[] }
        Returns: {
          tag_id: number
          tag_name: string
        }[]
      }
      validate_blog_careers: { Args: { p_val: Json }; Returns: boolean }
      validate_blog_external_links: { Args: { p_val: Json }; Returns: boolean }
      validate_blog_skill_groups: { Args: { p_val: Json }; Returns: boolean }
      withdraw_user_account: {
        Args: { p_target_user_id: string }
        Returns: {
          bucket_id: string
          storage_path: string
        }[]
      }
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
