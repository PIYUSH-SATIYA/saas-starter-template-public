"use client";

import { useState, useCallback, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { TodoItem } from "@/components/TodoItem";
import { Todo, User } from "@/generated/prisma/client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/Pagination";
import { useDebounceValue } from "usehooks-ts";

interface UserWithTodos extends User {
    todos: Todo[];
}

export default function AdminDashboard() {
    const { toast } = useToast();
    const [email, setEmail] = useState("");
    const [debouncedEmail, setDebouncedEmail] = useDebounceValue("", 300);
    const [user, setUser] = useState<UserWithTodos | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchUserData = useCallback(
        async (page: number) => {
            setIsLoading(true);
            try {
                const response = await fetch(
                    `/api/admin?email=${debouncedEmail}&page=${page}`
                );
                if (!response.ok) throw new Error("Failed to fetch user data");
                const data = await response.json();
                setUser(data.user);
                setTotalPages(data.totalPages);
                setCurrentPage(data.currentPage);
                toast({
                    title: "Success",
                    description: "User data fetched successfully.",
                });
            } catch (error) {
                toast({
                    title: "Error",
                    description: "Failed to fetch user data. Please try again.",
                    variant: "destructive",
                });
            } finally {
                setIsLoading(false);
            }
        },
        [debouncedEmail, toast]
    );

    useEffect(() => {
        if (debouncedEmail) {
            fetchUserData(1);
        }
    }, [debouncedEmail, fetchUserData]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setDebouncedEmail(email);
    };

    const handleUpdateSubscription = async () => {
        toast({
            title: "Updating Subscription",
            description: "Please wait...",
        });
        try {
            const response = await fetch("/api/admin", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: debouncedEmail,
                    isSubscribed: !user?.isSubscribed,
                }),
            });
            if (!response.ok) throw new Error("Failed to update subscription");
            fetchUserData(currentPage);
            toast({
                title: "Success",
                description: "Subscription updated successfully.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update subscription. Please try again.",
                variant: "destructive",
            });
        }
    };

    const handleUpdateTodo = async (id: string, completed: boolean) => {
        toast({
            title: "Updating Todo",
            description: "Please wait...",
        });
        try {
            const response = await fetch("/api/admin", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: debouncedEmail,
                    todoId: id,
                    todoCompleted: completed,
                }),
            });
            if (!response.ok) throw new Error("Failed to update todo");
            fetchUserData(currentPage);
            toast({
                title: "Success",
                description: "Todo updated successfully.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update todo. Please try again.",
                variant: "destructive",
            });
        }
    };

    const handleDeleteTodo = async (id: string) => {
        toast({
            title: "Deleting Todo",
            description: "Please wait...",
        });
        try {
            const response = await fetch("/api/admin", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ todoId: id }),
            });
            if (!response.ok) throw new Error("Failed to delete todo");
            fetchUserData(currentPage);
            toast({
                title: "Success",
                description: "Todo deleted successfully.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to delete todo. Please try again.",
                variant: "destructive",
            });
        }
    };

    return (
        <div className="min-h-screen relative">
            {/* Animated background elements */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-float"></div>
                <div
                    className="absolute top-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: "2s" }}
                ></div>
                <div
                    className="absolute bottom-20 left-1/3 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: "4s" }}
                ></div>
            </div>

            <div className="container mx-auto p-6 max-w-6xl">
                {/* Hero Section */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4 text-gradient animate-float">
                        Admin Dashboard 🛠️
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8">
                        Manage users and monitor system activity
                    </p>
                </div>

                {/* Search User Card */}
                <div className="glass-card rounded-3xl p-8 mb-8">
                    <div className="flex items-center mb-6">
                        <div className="p-3 gradient-primary rounded-xl mr-4">
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gradient">
                            Search User
                        </h2>
                    </div>

                    <form
                        onSubmit={handleSearch}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <div className="flex-1 relative">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter user email address..."
                                className="w-full px-6 py-4 glass rounded-2xl border-0 focus:ring-2 focus:ring-blue-500 text-lg placeholder-muted-foreground transition-all duration-300 focus:scale-[1.02]"
                                required
                            />
                            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                <svg
                                    className="w-5 h-5 text-muted-foreground"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                                    />
                                </svg>
                            </div>
                        </div>
                        <Button
                            type="submit"
                            className="gradient-primary text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                            <svg
                                className="w-5 h-5 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            Search User
                        </Button>
                    </form>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="glass-card rounded-3xl p-8 text-center">
                        <div className="inline-flex items-center space-x-2">
                            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-xl text-muted-foreground">
                                Loading user data...
                            </p>
                        </div>
                    </div>
                )}

                {/* User Found */}
                {user && !isLoading && (
                    <>
                        {/* User Details Card */}
                        <div className="glass-card rounded-3xl p-8 mb-8">
                            <div className="flex items-center mb-6">
                                <div className="p-3 gradient-accent rounded-xl mr-4">
                                    <svg
                                        className="w-6 h-6 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                        />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-gradient">
                                    User Details
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="glass rounded-2xl p-6">
                                    <div className="flex items-center mb-2">
                                        <svg
                                            className="w-5 h-5 text-blue-400 mr-2"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                                            />
                                        </svg>
                                        <span className="text-sm text-muted-foreground">
                                            Email
                                        </span>
                                    </div>
                                    <p className="text-lg font-medium">
                                        {user.email}
                                    </p>
                                </div>

                                <div className="glass rounded-2xl p-6">
                                    <div className="flex items-center mb-2">
                                        <svg
                                            className="w-5 h-5 text-green-400 mr-2"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                        <span className="text-sm text-muted-foreground">
                                            Status
                                        </span>
                                    </div>
                                    <div className="flex items-center">
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                user.isSubscribed
                                                    ? "bg-green-500/20 text-green-300"
                                                    : "bg-red-500/20 text-red-300"
                                            }`}
                                        >
                                            {user.isSubscribed
                                                ? "✓ Subscribed"
                                                : "✗ Not Subscribed"}
                                        </span>
                                    </div>
                                </div>

                                {user.subscriptionEnds && (
                                    <div className="glass rounded-2xl p-6">
                                        <div className="flex items-center mb-2">
                                            <svg
                                                className="w-5 h-5 text-yellow-400 mr-2"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                            </svg>
                                            <span className="text-sm text-muted-foreground">
                                                Expires
                                            </span>
                                        </div>
                                        <p className="text-lg font-medium">
                                            {new Date(
                                                user.subscriptionEnds
                                            ).toLocaleDateString()}
                                        </p>
                                    </div>
                                )}

                                <div className="glass rounded-2xl p-6">
                                    <div className="flex items-center mb-4">
                                        <svg
                                            className="w-5 h-5 text-purple-400 mr-2"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                        <span className="text-sm text-muted-foreground">
                                            Actions
                                        </span>
                                    </div>
                                    <Button
                                        onClick={handleUpdateSubscription}
                                        className={`w-full ${
                                            user.isSubscribed
                                                ? "bg-red-500/20 text-red-300 border-red-500/30 hover:bg-red-500/30"
                                                : "gradient-primary text-white"
                                        } px-4 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300`}
                                    >
                                        {user.isSubscribed
                                            ? "Cancel Subscription"
                                            : "Subscribe User"}
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* User Todos */}
                        <div className="glass-card rounded-3xl p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center">
                                    <div className="p-3 gradient-secondary rounded-xl mr-4">
                                        <svg
                                            className="w-6 h-6 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M4 6h16M4 10h16M4 14h16M4 18h16"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-bold text-gradient">
                                            User's Tasks
                                        </h2>
                                        <p className="text-muted-foreground mt-1">
                                            {user.todos.length} total tasks
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {user.todos.length > 0 ? (
                                <>
                                    <div className="space-y-4 mb-8">
                                        {user.todos.map((todo) => (
                                            <TodoItem
                                                key={todo.id}
                                                todo={todo}
                                                isAdmin={true}
                                                onUpdate={handleUpdateTodo}
                                                onDelete={handleDeleteTodo}
                                            />
                                        ))}
                                    </div>

                                    <div className="flex justify-center">
                                        <Pagination
                                            currentPage={currentPage}
                                            totalPages={totalPages}
                                            onPageChange={(page) =>
                                                fetchUserData(page)
                                            }
                                        />
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-16">
                                    <div className="mb-6">
                                        <svg
                                            className="w-24 h-24 mx-auto text-muted-foreground/50"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1}
                                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-semibold mb-2">
                                        No tasks found
                                    </h3>
                                    <p className="text-lg text-muted-foreground">
                                        This user hasn't created any tasks yet.
                                    </p>
                                </div>
                            )}
                        </div>
                    </>
                )}

                {/* No User Found */}
                {!user && debouncedEmail && !isLoading && (
                    <div className="glass-card rounded-3xl p-8 text-center">
                        <div className="mb-6">
                            <svg
                                className="w-24 h-24 mx-auto text-muted-foreground/50"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-semibold mb-2">
                            No user found
                        </h3>
                        <p className="text-lg text-muted-foreground">
                            No user found with the email address "
                            {debouncedEmail}"
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
