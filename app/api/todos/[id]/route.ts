import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

export async function DELETE(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params; // <- important

    const { userId } = await auth();

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    try {
        const todoId = id;

        const todo = await prisma.todo.findUnique({
            where: { id: todoId },
        });

        if (!todo) {
            return NextResponse.json({ error: "Todo not found", status: 404 });
        }

        if (userId !== todo.userId) {
            return NextResponse.json({ error: "Forbidden", status: 403 });
        }
        const deleted = await prisma.todo.delete({
            where: { id: todoId },
        });
        return NextResponse.json({
            deleted,
            message: "Todo deleted successfully",
            status: 200,
        });
    } catch (error) {
        console.error("Error deleting todo", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function PUT(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const { userId } = await auth();
    const { id } = await context.params; // <- important

    if (!userId) {
        return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    try {
        const todoId = id as string;

        const todo = await prisma.todo.findUnique({
            where: { id: todoId },
        });

        if (!todo) {
            return NextResponse.json({ error: "Todo not found", status: 404 });
        }

        if (userId !== todo.userId) {
            return NextResponse.json({ error: "Forbidden", status: 403 });
        }

        const { title, completed } = await req.json();

        const updated = await prisma.todo.update({
            where: { id: todoId },
            data: { title, completed },
        });

        return NextResponse.json({
            updated,
            message: "Todo updated successfully",
            status: 200,
        });
    } catch (error) {
        console.error("Error updating todo", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
