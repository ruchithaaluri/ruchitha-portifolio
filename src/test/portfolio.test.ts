import { describe, expect, it } from "vitest";
import { CATEGORIES, PROFILE, SHOWCASE_ITEMS, STATS } from "@/data/portfolio";

describe("Ruchitha Aluri portfolio data rules", () => {
  it("uses Ruchitha Aluri as the portfolio identity and keeps phone private", () => {
    expect(PROFILE.name).toBe("Ruchitha Aluri");
    expect(PROFILE.email).toBe("ruchithaaluri4854@gmail.com");
    expect("phone" in PROFILE).toBe(false);
    expect(JSON.stringify(PROFILE)).not.toContain("9440328849");
  });

  it("includes all 5 showcase items matching resume projects and highlights", () => {
    expect(SHOWCASE_ITEMS).toHaveLength(5);
    expect(SHOWCASE_ITEMS[0]?.githubUrl).toBe(
      "https://github.com/ruchithaaluri/lifeos-agentic-command-center",
    );
    expect(SHOWCASE_ITEMS[1]?.githubUrl).toBe(
      "https://github.com/ruchithaaluri/snapdragon-localops-ai",
    );
    expect(SHOWCASE_ITEMS[2]?.githubUrl).toBe(
      "https://github.com/ruchithaaluri/interactive-skill-enhancer",
    );
  });

  it("keeps every showcase item filterable under a declared category and displays real CGPA", () => {
    for (const item of SHOWCASE_ITEMS) {
      expect(CATEGORIES).toContain(item.category);
    }
    expect(STATS[0]?.value).toBe("8.63");
  });
});