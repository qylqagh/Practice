const g = globalThis as any
g.defineEventHandler = (fn: any) => fn
g.createError = (o: any) => { const e = new Error(o.message); e.statusCode = o.statusCode; e.data = o.data; return e }
g.getRouterParam = (e: any, k: string) => e.params?.[k]
g.readBody = async (e: any) => e.body
g.getQuery = (e: any) => e.query || {}
g.getCookie = (e: any, k: string) => e.cookies?.[k]
g.setCookie = () => {}
g.deleteCookie = () => {}
g.getRequestURL = (e: any) => new URL('http://x' + (e.path || '/'))
