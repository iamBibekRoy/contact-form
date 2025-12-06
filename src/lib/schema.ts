import z from "zod";

export const formSchema = z.object({
	userName: z.string().min(2, { error: "invalid name" }),
	userMail: z.email({ error: "invalid mailid" }),
	userMobileNumber: z.string().length(10, { error: "invalid mobile number" }),
});

export type FormSchemaType = z.infer<typeof formSchema>;
