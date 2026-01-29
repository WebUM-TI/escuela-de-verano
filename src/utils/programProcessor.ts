import { normalizeProgram } from "@utils/programNormalizer";
import { LEVEL_TRAINING_ORDER } from "@constants/filterConfig";

export function mergePrograms(NewProgram: any[], CurrentProgram: any[]) {
    return [
        ...NewProgram.filter((p) => p.status === true).map((p) =>
            normalizeProgram(p, "new")
        ), 
        ...CurrentProgram.filter((p) => {
            const match = NewProgram.find((n) => n.slug === p.slug);
            return !match || !match.status;
        }).map((p) => normalizeProgram(p, "old")),
    ];
}

export function sortPrograms(programs: any[]) {
    return programs.sort((a, b) => {
        const indexA = LEVEL_TRAINING_ORDER.indexOf(a.level_training);
        const indexB = LEVEL_TRAINING_ORDER.indexOf(b.level_training);

        if (indexA === indexB) {
            return a.program.localeCompare(b.program, "es", { sensitivity: "base" });
        }

        return indexA - indexB;
    });
}

export function processPrograms(NewProgram: any[], CurrentProgram: any[]) {
    const merged = mergePrograms(NewProgram, CurrentProgram);
    return sortPrograms(merged);
}
