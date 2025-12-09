import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

export async function POST() {
    const user = await auth();
    const userId = user?.userId;

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    // here we can handle some events like payment etc. if we actually want the user to subscribe first.

    // we are directly getting it form our db
    try {
        const user = prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return NextResponse.json({ error: "User not found", status: 404 });
        }

        // now that there is user and all that, we want to set its subscription ending just one month from now
        const subscriptionEnds = new Date();
        subscriptionEnds.setMonth(subscriptionEnds.getMonth() + 1);

        // now we have to update this in our db, and as we are using prisma we are not required to write sql query

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                isSubscribed: true,
                subscriptionEnds: subscriptionEnds,
            },
        });

        return NextResponse.json({
            message: "User updated successfully",
            subscriptionEnds: updatedUser.subscriptionEnds,
        });
    } catch (error) {
        console.error("Error updating subscription", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function GET() {
    const user = await auth();
    const userId = user.userId;

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    try {
        // we are selectively finding those users only two fields for a user
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { isSubscribed: true, subscriptionEnds: true },
        });
        if (!user) {
            return NextResponse.json({ error: "User not found", status: 404 });
        }

        const now = new Date();

        if (user.subscriptionEnds && user.subscriptionEnds < now) {
            await prisma.user.update({
                where: {
                    id: userId,
                },
                data: { isSubscribed: false, subscriptionEnds: null },
            });

            return NextResponse.json({
                isSubscribed: false,
                subscriptionEnds: null,
            });
        }

        return NextResponse.json({
            isSubscribed: user.isSubscribed,
            subscriptionEnds: user.subscriptionEnds,
        });
    } catch (error) {
        console.error("Error updating subscription", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
