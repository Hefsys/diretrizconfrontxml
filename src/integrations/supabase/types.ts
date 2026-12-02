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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      empresas: {
        Row: {
          ativo: boolean
          cidade: string | null
          cnpj: string
          created_at: string
          created_by: string | null
          email: string | null
          endereco: string | null
          id: string
          inscricao_estadual: string | null
          nome_fantasia: string | null
          razao_social: string
          soma_ipi_dealernet: boolean
          telefone: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cidade?: string | null
          cnpj: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          id?: string
          inscricao_estadual?: string | null
          nome_fantasia?: string | null
          razao_social: string
          soma_ipi_dealernet?: boolean
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cidade?: string | null
          cnpj?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          id?: string
          inscricao_estadual?: string | null
          nome_fantasia?: string | null
          razao_social?: string
          soma_ipi_dealernet?: boolean
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      excel_linhas_armazenadas: {
        Row: {
          cfop: string | null
          ch_nfe: string | null
          cnpj_emitente: string
          competencia: string | null
          created_at: string
          data_documento: string
          data_entrada: string | null
          empresa_id: string
          id: string
          n_nf: string
          nome_emitente: string | null
          row_data: NonNullable<Json>
          serie: string
          sheet_name: string | null
          updated_at: string
          uploaded_by: string | null
          v_bc: number | null
          v_icms: number | null
          v_st: number | null
          valor_contabil: number | null
        }
        ComputedFields: never
        Insert: {
          cfop?: string | null
          ch_nfe?: string | null
          cnpj_emitente?: string
          competencia?: string | null
          created_at?: string
          data_documento?: string
          data_entrada?: string | null
          empresa_id: string
          id?: string
          n_nf: string
          nome_emitente?: string | null
          row_data: NonNullable<Json>
          serie?: string
          sheet_name?: string | null
          updated_at?: string
          uploaded_by?: string | null
          v_bc?: number | null
          v_icms?: number | null
          v_st?: number | null
          valor_contabil?: number | null
        }
        Update: {
          cfop?: string | null
          ch_nfe?: string | null
          cnpj_emitente?: string
          competencia?: string | null
          created_at?: string
          data_documento?: string
          data_entrada?: string | null
          empresa_id?: string
          id?: string
          n_nf?: string
          nome_emitente?: string | null
          row_data?: NonNullable<Json>
          serie?: string
          sheet_name?: string | null
          updated_at?: string
          uploaded_by?: string | null
          v_bc?: number | null
          v_icms?: number | null
          v_st?: number | null
          valor_contabil?: number | null
        }
        Relationships: []
      }
      fechamentos_mensais: {
        Row: {
          competencia: string
          empresa_id: string
          fechado_em: string
          fechado_por: string | null
          id: string
          resultados: NonNullable<Json>
          resumo: NonNullable<Json>
          titulo: string | null
        }
        ComputedFields: never
        Insert: {
          competencia: string
          empresa_id: string
          fechado_em?: string
          fechado_por?: string | null
          id?: string
          resultados: NonNullable<Json>
          resumo: NonNullable<Json>
          titulo?: string | null
        }
        Update: {
          competencia?: string
          empresa_id?: string
          fechado_em?: string
          fechado_por?: string | null
          id?: string
          resultados?: NonNullable<Json>
          resumo?: NonNullable<Json>
          titulo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fechamentos_mensais_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          cargo: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cargo?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      xmls_armazenados: {
        Row: {
          cancelada: boolean
          ch_nfe: string
          cnpj_dest: string | null
          cnpj_emitente: string | null
          created_at: string
          dh_emi: string | null
          empresa_id: string
          id: string
          n_nf: string | null
          serie: string | null
          updated_at: string
          uploaded_by: string | null
          v_escriturado: number | null
          v_ipi: number | null
          v_nf: number | null
          x_nome: string | null
          xml_data: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cancelada?: boolean
          ch_nfe: string
          cnpj_dest?: string | null
          cnpj_emitente?: string | null
          created_at?: string
          dh_emi?: string | null
          empresa_id: string
          id?: string
          n_nf?: string | null
          serie?: string | null
          updated_at?: string
          uploaded_by?: string | null
          v_escriturado?: number | null
          v_ipi?: number | null
          v_nf?: number | null
          x_nome?: string | null
          xml_data: NonNullable<Json>
        }
        Update: {
          cancelada?: boolean
          ch_nfe?: string
          cnpj_dest?: string | null
          cnpj_emitente?: string | null
          created_at?: string
          dh_emi?: string | null
          empresa_id?: string
          id?: string
          n_nf?: string | null
          serie?: string | null
          updated_at?: string
          uploaded_by?: string | null
          v_escriturado?: number | null
          v_ipi?: number | null
          v_nf?: number | null
          x_nome?: string | null
          xml_data?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "xmls_armazenados_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _uid: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
