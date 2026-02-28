// services/categoryService.ts
import { supabase } from "@/lib/supabase";
import { Category, CreateCategoryDto, UpdateCategoryDto } from "@/types";

export const categoryService = {
  // Get all categories
  async getCategories(): Promise<Category[]> {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("order_index", { ascending: true });

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },

  // Get category by slug
  async getCategoryBySlug(slug: string): Promise<Category | null> {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .single();

      if (error) {
        if (error.code === "PGRST116") return null;
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching category:", error);
      throw error;
    }
  },

  // Get category by ID
  async getCategoryById(id: string): Promise<Category | null> {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        if (error.code === "PGRST116") return null;
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching category:", error);
      throw error;
    }
  },

  // Create category
  async createCategory(data: CreateCategoryDto): Promise<Category> {
    try {
      const { data: category, error } = await supabase
        .from("categories")
        .insert(data)
        .select()
        .single();

      if (error) throw error;

      return category;
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  },

  // Update category
  async updateCategory(id: string, data: UpdateCategoryDto): Promise<Category> {
    try {
      const { data: category, error } = await supabase
        .from("categories")
        .update(data)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      return category;
    } catch (error) {
      console.error("Error updating category:", error);
      throw error;
    }
  },

  // Delete category
  async deleteCategory(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Error deleting category:", error);
      throw error;
    }
  },

  // Get categories with article count
  async getCategoriesWithCount(): Promise<
    (Category & { article_count: number })[]
  > {
    try {
      const { data: categories, error: categoriesError } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("order_index", { ascending: true });

      if (categoriesError) throw categoriesError;

      const { data: articles, error: articlesError } = await supabase
        .from("articles")
        .select("category_id", { count: "exact" })
        .eq("is_published", true);

      if (articlesError) throw articlesError;

      const categoryCount: { [key: string]: number } = {};
      articles?.forEach((article) => {
        categoryCount[article.category_id] =
          (categoryCount[article.category_id] || 0) + 1;
      });

      return (
        categories?.map((cat) => ({
          ...cat,
          article_count: categoryCount[cat.id] || 0,
        })) || []
      );
    } catch (error) {
      console.error("Error fetching categories with count:", error);
      throw error;
    }
  },
};
