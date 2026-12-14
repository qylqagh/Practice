export const usePageSeo = (opts: { title: string; description: string; path: string; type?: string; image?: string }) => {
  const config = useRuntimeConfig()
  const origin = (config.public.siteUrl as string) || useRequestURL().origin
  const canonical = origin + opts.path
  const image = opts.image || origin + '/og-image.svg'
  useSeoMeta({
    title: opts.title, description: opts.description,
    ogTitle: opts.title, ogDescription: opts.description, ogUrl: canonical, ogImage: image,
    ogType: (opts.type || 'website') as any, ogSiteName: 'Интегратор детских кружков',
    twitterCard: 'summary_large_image', twitterTitle: opts.title, twitterDescription: opts.description, twitterImage: image,
  })
  useHead({ link: [{ rel: 'canonical', href: canonical }], htmlAttrs: { lang: 'ru' } })
}
