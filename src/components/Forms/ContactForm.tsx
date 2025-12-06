"use client";

import contactService from "@/lib/contactService";
import { formSchema, FormSchemaType } from "@/lib/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderIcon, SendIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Button } from "../shadcnui/button";
import { Field, FieldError, FieldLabel } from "../shadcnui/field";
import { Input } from "../shadcnui/input";

const ContactForm = () => {
	const rhForm = useForm<FormSchemaType>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			userName: "",
			userMail: "",
			userMobileNumber: "",
		},
		mode: "all",
	});
	const submitData = async ({
		userName,
		userMail,
		userMobileNumber,
	}: FormSchemaType) => {
		const { isSuccess, threwError } = await contactService({
			userName,
			userMail,
			userMobileNumber,
		});

		if (isSuccess) {
			toast.success(threwError);
			rhForm.reset();
		}

		if (!isSuccess) {
			toast.error(threwError);
		}
	};

	return (
		<form
			className="space-y-3"
			onSubmit={rhForm.handleSubmit(submitData)}
			noValidate>
			<Controller
				name="userName"
				control={rhForm.control}
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor={field.name}>Name</FieldLabel>
						<Input
							{...field}
							id={field.name}
							aria-invalid={fieldState.invalid}
							placeholder="Enter your name"
							autoComplete="off"
						/>
						{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
					</Field>
				)}
			/>

			<Controller
				name="userMail"
				control={rhForm.control}
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor={field.name}>Email Id</FieldLabel>
						<Input
							{...field}
							id={field.name}
							aria-invalid={fieldState.invalid}
							placeholder="Enter your email id"
							autoComplete="off"
						/>
						{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
					</Field>
				)}
			/>

			<Controller
				name="userMobileNumber"
				control={rhForm.control}
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor={field.name}>Mobile Number</FieldLabel>
						<Input
							type="number"
							{...field}
							id={field.name}
							aria-invalid={fieldState.invalid}
							placeholder="Enter your mobile number"
							autoComplete="off"
						/>
						{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
					</Field>
				)}
			/>

			<Button
				className="w-full cursor-pointer"
				disabled={rhForm.formState.isSubmitting}>
				{rhForm.formState.isSubmitting ? (
					<>
						<LoaderIcon className="animate-spin" />
						Sending...
					</>
				) : (
					<>
						<SendIcon />
						Send
					</>
				)}
			</Button>
		</form>
	);
};

export default ContactForm;
