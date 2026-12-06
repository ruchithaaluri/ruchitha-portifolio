import { describe, expect, it } from "vitest";
import { CATEGORIES, HACKATHONS, PROFILE, SHOWCASE_ITEMS, STATS } from "@/data/portfolio";

describe("Ruchitha Aluri portfolio data rules", () => {
  it("uses Ruchitha Aluri as the portfolio identity and keeps phone private", () => {
    expect(PROFILE.name).toBe("Ruchitha Aluri");
    expect(PROFILE.email).toBe("ruchithaaluri4854@gmail.com");
    expect("phone" in PROFILE).toBe(false);
    const privatePhoneDigits = ["944", "032", "8849"].join("");
    expect(JSON.stringify(PROFILE)).not.toContain(privatePhoneDigits);
  });

  it("keeps Projects strictly to 6 real GitHub/resume projects without internships or hackathons", () => {
    expect(SHOWCASE_ITEMS).toHaveLength(6);
    for (const item of SHOWCASE_ITEMS) {
      expect(item.githubUrl).toMatch(/^https:\/\/github\.com\/ruchithaaluri\//);
      expect(item.title.toLowerCase()).not.toContain("internship");
      expect(item.title.toLowerCase()).not.toContain("adobe unlocked");
      expect(item.title.toLowerCase()).not.toContain("decision intelligence");
    }
    expect(SHOWCASE_ITEMS[0]?.githubUrl).toBe(
      "https://github.com/ruchithaaluri/lifeos-agentic-command-center",
    );
    expect(SHOWCASE_ITEMS[1]?.githubUrl).toBe(
      "https://github.com/ruchithaaluri/snapdragon-localops-ai",
    );
    expect(SHOWCASE_ITEMS[2]?.githubUrl).toBe(
      "https://github.com/ruchithaaluri/interactive-skill-enhancer",
    );
    expect(SHOWCASE_ITEMS[3]?.githubUrl).toBe(
      "https://github.com/ruchithaaluri/Computer_Vision",
    );
    expect(SHOWCASE_ITEMS[2]?.liveUrl).toBe(
      "https://interactive-skill-enhancer-xi.vercel.app/",
    );
  });

  it("lists hackathons separately and keeps every project filterable with real CGPA", () => {
    expect(HACKATHONS.map((h) => h.name)).toContain("Adobe Unlocked Hackathon");
    expect(HACKATHONS.map((h) => h.name)).toContain("Amazon ML Challenge");
    for (const item of SHOWCASE_ITEMS) {
      expect(CATEGORIES).toContain(item.category);
    }
    expect(STATS[0]?.value).toBe("8.63");
  });
});