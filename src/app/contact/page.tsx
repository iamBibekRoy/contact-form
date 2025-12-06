import ContactForm from "@/components/Forms/ContactForm";
import { Card } from "@/components/shadcnui/card";

const page = () => {
	return (
		<div className="grid h-[96dvh] place-items-center">
			<Card className="w-[300] px-6">
				<h2 className="font-semibold">Contact Form</h2>
				<ContactForm />
			</Card>
		</div>
	);
};

export default page;
