import { AITool, FilterState } from '@/types';
import { allLanguages } from '@/lib/localize';
import { dictionaries } from '@/lib/dictionaries';

/** Common words that should not influence the search (en / uz / ru) */
const STOP_WORDS = new Set([
  'and', 'for', 'the', 'with', 'your', 'from', 'into', 'that', 'this', 'make',
  'uchun', 'bilan', 'yoki', 'qilish', 'bo\'yicha',
  'для', 'при', 'что', 'как', 'или', 'над',
]);

/** Category name in all three languages, so "yozish" or "код" find the right category */
function categoryLabels(category: string): string {
  const key = `category.${category}` as keyof typeof dictionaries.en;
  return [dictionaries.en[key], dictionaries.uz[key], dictionaries.ru[key]].join(' ').toLowerCase();
}

/**
 * Recommendation engine - matches user query with relevant AI tools
 * Uses keyword matching and scoring algorithm
 */
export function getRecommendedTools(
  query: string,
  allTools: AITool[],
  limit: number = 6
): AITool[] {
  if (!query || query.trim() === '') {
    // Return trending tools when no query
    return allTools.filter(tool => tool.trending).slice(0, limit);
  }

  // Cut long words to their first 4 letters so that word endings
  // (e.g. "videos"/"video", "изображения"/"изображений", "matnni"/"matn") still match.
  const searchTerms = query
    .toLowerCase()
    .split(/\s+/)
    .filter(term => term.length > 2 && !STOP_WORDS.has(term))
    .map(term => (term.length >= 5 ? term.slice(0, 4) : term));
  
  // Score each tool based on relevance
  const scoredTools = allTools.map(tool => {
    let score = 0;
    const description = allLanguages(tool.description).toLowerCase();
    const categoryText = categoryLabels(tool.category);
    const searchableText = [
      tool.name,
      description,
      categoryText,
      ...tool.tags,
    ].join(' ').toLowerCase();

    searchTerms.forEach(term => {
      // Exact matches in name get highest score
      if (tool.name.toLowerCase().includes(term)) {
        score += 10;
      }
      
      // Tags and category matches
      if (tool.tags.some(tag => tag.includes(term))) {
        score += 7;
      }
      
      if (categoryText.includes(term)) {
        score += 5;
      }
      
      // Description matches
      if (description.includes(term)) {
        score += 3;
      }
      
      // General text match
      if (searchableText.includes(term)) {
        score += 1;
      }
    });

    // Small boost for popular tools, only when something already matched
    if (score > 0 && tool.trending) score += 1;

    return { tool, score };
  });

  // Filter and sort by score
  return scoredTools
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.tool);
}

/**
 * Filter tools based on user-selected filters
 */
export function filterTools(tools: AITool[], filters: FilterState): AITool[] {
  return tools.filter(tool => {
    // Category filter
    if (filters.category !== 'All' && tool.category !== filters.category) {
      return false;
    }

    // Pricing filter
    if (filters.pricing !== 'All' && tool.pricing !== filters.pricing) {
      return false;
    }

    // Trending filter
    if (filters.showTrending && !tool.trending) {
      return false;
    }

    // Text search is handled by getRecommendedTools (it scores each word separately)
    return true;
  });
}

/**
 * Get tools by category
 */
export function getToolsByCategory(
  tools: AITool[],
  category: string
): AITool[] {
  return tools.filter(tool => tool.category === category);
}

/**
 * Get trending tools
 */
export function getTrendingTools(tools: AITool[], limit: number = 6): AITool[] {
  return tools.filter(tool => tool.trending).slice(0, limit);
}
