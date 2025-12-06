import ky from "ky";
import { FormSchemaType } from "./schema";

const contactService = async ({
	userName,
	userMail,
	userMobileNumber,
}: FormSchemaType) => {
	try {
		const informations = {
			userName,
			userMail,
			userMobileNumber,
			access_key: process.env.NEXT_PUBLIC_CONTACT_API_KEY,
		};

		await ky
			.post("https://api.web3forms.com/submit", {
				json: informations,
			})
			.json();

		return {
			isSuccess: true,
			threwError: "sent successfully",
		};
	} catch (error) {
		console.log(error);
		return {
			isSuccess: false,
			threwError: "server problem",
		};
	}
};

export default contactService;
