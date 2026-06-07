const z = require('zod')
    const movieSchema = z.object({
        title: z.string({
            invalid_type_error: 'El título es requerido y debe ser una cadena de texto',
            required_error: 'El título es requerido'
        }),
        year: z.number().int().min(1900).max(2024),
        director: z.string(),
        duration: z.number().int().positive(),
        rate: z.number().min(0).max(10).default(0),
        poster: z.string().url(),
        genre: z.array(z.enum(['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance', 'Thriller', 'Animation', 'Adventure', 'Fantasy', 'Crime']))

    })

    function validateMovie(input) {
        return movieSchema.safeParse(input)
    }
    
    function validatePartialMovie(input) {
        return movieSchema.partial().safeParse(input)
    }


    module.exports = { validateMovie, validatePartialMovie }