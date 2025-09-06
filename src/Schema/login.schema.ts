import { loginSchema } from '@/Schema/login.schema';
import * as z from "zod"
export const loginSchema = z.object({
    email:z.email().nonempty("this field cannot be empty"),
    password:z.string().nonempty("this field cannot be empty").min(6,"min length is 6 char"),
});


export type loginSchemaType=z.infer<typeof loginSchema>