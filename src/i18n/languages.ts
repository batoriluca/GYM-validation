// Supported languages. Kept in its own tiny module so the middleware can
// import it without bundling every translation string.
export type Language = 'en' | 'ro' | 'it' | 'de'

export const LANGUAGES: Language[] = ['en', 'ro', 'it', 'de']
