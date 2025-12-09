"use client";

import { useState } from "react";
import { Todo } from "@/generated/prisma/client";
import { Button } from "@/components/ui/button";
import { Trash2, CheckCircle, XCircle, Calendar } from "lucide-react";

interface TodoItemProps {
    todo: Todo;
    isAdmin?: boolean;
    onUpdate: (id: string, completed: boolean) => void;
    onDelete: (id: string) => void;
}

export function TodoItem({
    todo,
    isAdmin = false,
    onUpdate,
    onDelete,
}: TodoItemProps) {
    const [isCompleted, setIsCompleted] = useState(todo.completed);
    const [isUpdating, setIsUpdating] = useState(false);

    const toggleComplete = async () => {
        setIsUpdating(true);
        const newCompletedState = !isCompleted;
        setIsCompleted(newCompletedState);
        await onUpdate(todo.id, newCompletedState);
        setIsUpdating(false);
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <div
            className={`glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] ${
                isCompleted ? "opacity-75 bg-green-500/5" : ""
            }`}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                    {/* Status Indicator */}
                    <div
                        className={`w-4 h-4 rounded-full flex-shrink-0 ${
                            isCompleted
                                ? "bg-green-500 animate-pulse"
                                : "bg-yellow-500/50 border-2 border-yellow-500"
                        }`}
                    ></div>

                    {/* Todo Content */}
                    <div className="flex-1">
                        <h3
                            className={`text-lg font-medium transition-all duration-300 ${
                                isCompleted
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground"
                            }`}
                        >
                            {todo.title}
                        </h3>

                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <Calendar className="w-4 h-4 mr-1" />
                            <span>Created {formatDate(todo.createdAt)}</span>
                            {isAdmin && (
                                <span className="ml-4 px-2 py-1 bg-blue-500/20 text-blue-300 rounded-md text-xs">
                                    User: {todo.userId}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2 ml-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleComplete}
                        disabled={isUpdating}
                        className={`transition-all duration-300 ${
                            isCompleted
                                ? "bg-orange-500/20 text-orange-300 border-orange-500/30 hover:bg-orange-500/30"
                                : "bg-green-500/20 text-green-300 border-green-500/30 hover:bg-green-500/30"
                        }`}
                    >
                        {isUpdating ? (
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                        ) : isCompleted ? (
                            <XCircle className="mr-2 h-4 w-4" />
                        ) : (
                            <CheckCircle className="mr-2 h-4 w-4" />
                        )}
                        {isCompleted ? "Undo" : "Complete"}
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(todo.id)}
                        className="bg-red-500/20 text-red-300 border-red-500/30 hover:bg-red-500/30 transition-all duration-300"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                    </Button>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 w-full bg-gray-700 rounded-full h-1">
                <div
                    className={`h-1 rounded-full transition-all duration-500 ${
                        isCompleted
                            ? "bg-green-500 w-full"
                            : "bg-yellow-500 w-1/3"
                    }`}
                ></div>
            </div>
        </div>
    );
}
