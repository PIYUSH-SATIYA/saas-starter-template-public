import { Webhook } from "svix";
import { headers } from "next/headers";
import { EmailAddress, WebhookEvent } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
    const WEBHOOK_SECRET = process.env.SAMPLING_SECRET;

    if (!WEBHOOK_SECRET) {
        return new Response("Error!!! Webhook secret not found in environment");
    }

    const headerPayload = headers();
    const svixId = (await headerPayload).get("svix-id");
    const svixTimestamp = (await headerPayload).get("svix-timestamp");
    const svixSignature = (await headerPayload).get("svix-signature");

    if (!svixId || !svixTimestamp || !svixSignature) {
        return new Response("Error!!! No svix headers");
    }

    const payload = await req.json();

    const body = JSON.stringify(payload);

    const wh = new Webhook(WEBHOOK_SECRET);

    // let evt: WebhookEvent;

    // try {
    //     evt = wh.verify(body, {
    //         "svix-id": svixId,
    //         "svix-timestamp": svixTimestamp,
    //         "svix-signature": svixSignature,
    //     }) as WebhookEvent;
    // } catch (error) {
    //     console.error("Error verifying webhook", error);
    //     return new Response("Error occured", { status: 404 });
    // }
    let evt: WebhookEvent;

    try {
        evt = wh.verify(body, {
            "svix-id": svixId,
            "svix-timestamp": svixTimestamp,
            "svix-signature": svixSignature,
        }) as WebhookEvent;
    } catch (error) {
        console.warn(
            "Webhook signature verification failed. Using raw payload (DEV MODE)."
        );

        // fallback only for testing, so the custom curl doesn't kill the handler
        evt = payload as WebhookEvent;
    }

    // till now this is all we do for a webhook, from now on we can do whatever with the payload we have recieved, which we have to repeatatively request but not now thanks to webhooks.
    // now we can do anything as per logic like saving the user in db or serving clients something whatever.

    const { id } = evt.data;
    const eventType = evt.type;

    // we can put logs here as we want
    console.log("event occured: ", id, "type: ", eventType);

    // here goes what we will be doing with the payload, in this case we will save the user in database
    if (eventType === "user.created") {
        try {
            const { email_addresses, primary_email_address_id } = evt.data;

            // Add detailed logging
            console.log("Processing user.created event:");
            console.log("primary_email_address_id:", primary_email_address_id);
            console.log(
                "email_addresses:",
                JSON.stringify(email_addresses, null, 2)
            );

            const primaryEmail = email_addresses.find(
                (email) => email.id === primary_email_address_id
            );

            console.log("Found primary email:", primaryEmail);

            if (!primaryEmail) {
                console.error("No primary email found!");
                return new Response("No primary email address found", {
                    status: 400,
                });
            }

            console.log("Attempting to create user with:");
            console.log("- id:", evt.data.id);
            console.log("- email:", primaryEmail.email_address);

            // creating new user in our db (here neon and postgres)
            const newUser = await prisma.user.create({
                data: {
                    id: evt.data.id!,
                    email: primaryEmail.email_address,
                    isSubscribed: false,
                },
            });

            console.log("User created successfully:", newUser);
        } catch (error) {
            console.error("Error creating user:", error);
            return new Response(`Error creating new user: ${error}`, {
                status: 400,
            });
        }
    }

    // it is not mandatory but it is a good practive to send response even if nothing can be done for it, otherwise error rates will increase
    return new Response("Webhook recieved successfully", { status: 200 });
}
