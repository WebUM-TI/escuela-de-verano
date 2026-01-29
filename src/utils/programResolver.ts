export function findProgram(
    slug: string,
    NewProgram: any[],
    CurrentProgram: any[]
) {
    let program = NewProgram.find((p: any) => p.slug === slug);
    let source: "new" | "old" = "new";

    if (!program) {
        program = CurrentProgram.find((p: any) => p.slug === slug);
        source = "old";
    }

    console.log("Program: ", program);
    console.log("Source: ", source);

    return { program, source };
}

export function shouldRedirect(program: any, source: "new" | "old") {
    if (!program) {
        return { redirect: true, url: "/404", status: 404 };
    }

    if (program.status === false || program.status === "false") {
        const url =
            source === "new"
                ? program.slug
                : `https://umanizales.edu.co/oferta-academica/${program.slug}`;
        return { redirect: true, url, status: 302 };
    }

    return { redirect: false };
}
