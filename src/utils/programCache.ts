// Caché en memoria para datos de programas
// TTL: 5 minutos (ajustable según frecuencia de actualización de datos)

let cachedPrograms = null;
let cacheTimestamp = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutos

export async function getCachedPrograms(getData, endpoints) {
    const now = Date.now();

    // Retornar caché si es válido
    if (cachedPrograms && (now - cacheTimestamp) < CACHE_TTL) {
        return cachedPrograms;
    }

    // Fetch datos frescos
    const response = await getData({ url: endpoints.newProgram });
    const { data: { data: NewProgram = [] } = {} } = response;

    const responseCurrentPortal = await getData({ url: endpoints.currentPortal });
    const { data: CurrentProgram = [] } = responseCurrentPortal;

    // Retornar datos sin procesar (el procesamiento se hace en index.astro)
    const programs = {
        NewProgram,
        CurrentProgram
    };

    cachedPrograms = programs;
    cacheTimestamp = now;

    return programs;
}
