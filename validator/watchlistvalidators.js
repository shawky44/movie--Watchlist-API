import {z} from 'zod'


const addToWatchListSchema = z.object({
 movieId: z.string().uuid(),
 status: z.enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
    error : "Status must be one of PLANNED, WATCHING, COMPLETED, DROPPED"
 }).optional(),
 rating: z.coerce.number().min(0, { message: "Rating must be a number between 0 and 10" }).max(10,{ message: "Rating must be a number between 0 and 10" }).optional(),
 notes: z.string().max(500).optional(),
})
export {addToWatchListSchema}