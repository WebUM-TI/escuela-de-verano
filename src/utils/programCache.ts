let cachedPrograms = null;
let cacheTimestamp = 0;
const CACHE_TTL = 2 * 60 * 1000;

export async function getCachedPrograms(getData, endpoints) {
    const now = Date.now();

    if (cachedPrograms && (now - cacheTimestamp) < CACHE_TTL) {
        return cachedPrograms;
    }

    const response = await getData({ url: endpoints.newProgram });
    const { data: { data: NewProgram = [] } = {} } = response;

    const responseCurrentPortal = await getData({ url: endpoints.currentPortal });
    const { data: CurrentProgram = [] } = responseCurrentPortal;

    const programs = {
        NewProgram,
        CurrentProgram
    };

    cachedPrograms = programs;
    cacheTimestamp = now;

    return programs;
}