export function resolveBannerImage(program: any, slug: string): string {
  return program.image || `${import.meta.env.API_URL}/${program.banner}`;
}
