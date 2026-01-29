export function resolveBannerImage(program: any, slug: string): string {
    return program.image || `/images/banner-section/${slug}/banner.webp`;
}
