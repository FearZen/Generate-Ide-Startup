import {
    TECHNOLOGIES,
    TARGET_USERS,
    PROBLEMS,
    TWISTS,
    USER_CONTEXT,
    THEMATIC_NAMES,
    INVESTOR_COMMENTS,
} from "../data/startup-data";
import { StartupIdea } from "../types/startup";

function pickRandom<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

export function generateStartupIdea(): StartupIdea {
    // 1. Pick Target User
    const targetUser = pickRandom(TARGET_USERS);

    // 2. Determine Context (Fallback to lifestyle if user not in context map)
    const context = USER_CONTEXT[targetUser] || {
        industries: ["Produktivitas", "Gaya Hidup Digital"],
        twistCategory: "lifestyle"
    };

    // 3. Pick Industry from Context
    const industry = pickRandom(context.industries);

    // 4. Pick Technology
    const tech = pickRandom(TECHNOLOGIES);

    // 5. Pick Problem
    const problem = pickRandom(PROBLEMS);

    // 6. Pick Twist from Context Category
    const twist = pickRandom(TWISTS[context.twistCategory]);

    // 7. Generate Name (Theme-aware)
    let theme: keyof typeof THEMATIC_NAMES = "tech";
    const industryLower = industry.toLowerCase();
    if (industryLower.includes("food") || industryLower.includes("makan") || industryLower.includes("snack")) {
        theme = "food";
    } else if (industryLower.includes("pet") || industryLower.includes("kucing") || industryLower.includes("hewan")) {
        theme = "animal";
    } else if (Math.random() > 0.5) {
        theme = "general";
    }

    const prefix = pickRandom(THEMATIC_NAMES[theme].prefixes);
    const suffixTheme = Math.random() > 0.4 ? "tech" : theme;
    const suffix = pickRandom(THEMATIC_NAMES[suffixTheme].suffixes);
    const name = prefix + suffix;

    // 8. Generate Pitch & Idea
    // Summary: [Tech]-powered [Industry] untuk [TargetUser]
    const idea = `${tech}-powered ${industry} untuk ${targetUser}.`;

    // Pitch Pattern New: {name} adalah platform berbasis {technology} yang membantu {targetUser} mengatasi masalah {problem} dalam bidang {industry}, khususnya bagi mereka yang {twist}.
    const pitch = `${name} adalah platform berbasis ${tech} yang membantu ${targetUser} mengatasi masalah ${problem} dalam bidang ${industry}, khususnya bagi mereka yang ${twist}.`;

    // 9. Generate Score
    const score = parseFloat((Math.random() * 9 + 1).toFixed(1));

    // 10. Investor Comment
    const comment = pickRandom(INVESTOR_COMMENTS);

    let category = "";
    if (score >= 8) {
        category = "Siap Masuk Silicon Valley";
    } else if (score >= 5) {
        category = "Mungkin Bisa Didanai";
    } else {
        category = "Ide Buruk";
    }

    return {
        name,
        idea,
        pitch,
        score,
        comment,
        category,
    };
}
