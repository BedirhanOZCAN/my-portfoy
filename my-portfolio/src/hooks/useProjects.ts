import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
// DÜZELTME 1: 'type' kelimesini ekleyerek import ediyoruz (TypeScript kuralı)
import type { Project } from "../types";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .order("id", { ascending: false });

        if (error) throw error;
        setProjects(data || []);
      } catch (err) {
        // DÜZELTME 2: 'any' yerine güvenli kontrol (Type Guard)
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Bilinmeyen bir hata oluştu");
        }
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  return { projects, loading, error };
}
