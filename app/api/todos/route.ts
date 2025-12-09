import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

const ITEMS_PER_PAGE = 10;

export async function GET(req: NextRequest) {
    const user = await auth();
    const userId = user.userId;

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    // this is making new URL obj from the url we get from the req object out of which we are also getting searchparams
    const { searchParams } = new URL(req.url);

    // we expect the "page" and "search" params passed in the url and hence we are extracting here them out of searchparams
    const page = parseInt(searchParams.get("page") || "1");
    const search = searchParams.get("search") || "";

    try {
        const todos = await prisma.todo.findMany({
            where: { userId, title: { contains: search, mode: "insensitive" } },
            orderBy: { createdAt: "desc" },
            take: ITEMS_PER_PAGE,
            skip: (page - 1) * ITEMS_PER_PAGE, // If we on page 2 we have to skip initial 10 items ((2 - 1) * ITEMS_PER_PAGE) and similarly for any page
        });

        // to get total no. of todos,

        const totalItems = await prisma.todo.count({
            where: { userId, title: { contains: search, mode: "insensitive" } },
        });

        const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

        return NextResponse.json({
            todos,
            currentPage: page,
            totalPages,
        });
    } catch (error) {
        console.error("Error updating subscription", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    const userId = (await auth()).userId;

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { todos: true }, // include is just join operation
    });

    console.log(user); // just to see what will be the user with include todos

    if (!user) {
        return NextResponse.json({ error: "user not found", status: 404 });
    }

    // we want to put a limit that if a user is not subscribed then he can't post more than three todos
    if (!user.isSubscribed && user.todos.length >= 3) {
        return NextResponse.json({
            error: "Free plan limit exhausted, please subscribe to save more todos",
            status: 403,
        });
    }

    const { title } = await req.json();

    const todo = await prisma.todo.create({ data: { title, userId } });

    return NextResponse.json({ todo, status: 201 });
}
