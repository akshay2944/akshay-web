import { Resend } from "resend";

const resend = new Resend(process.env.EMAIL_API);

export const sendRegistrationEmail = async (email, name) => {
  const { data, error } = await resend.emails.send({
    from: "V2 Mart <onboarding@resend.dev>",
    to: [email],
    subject: "Registration Successful",
    html: `
      <h2>Welcome to V2 Mart, ${name}!</h2>
      <p>Your store registration was successful.</p>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
sendRegistrationEmail("akshay1082006@gmail.com","aksjay kumar")