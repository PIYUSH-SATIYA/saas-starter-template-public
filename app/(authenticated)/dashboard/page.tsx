"use client";

import { useToast } from "@/hooks/use-toast";
import { useCallback, useEffect, useState } from "react";
import { TodoItem } from "@/components/TodoItem";
import { TodoForm } from "@/components/TodoForm";
import { Todo } from "@/generated/prisma/client";
import { useUser } from "@clerk/nextjs";
import { AlertTriangle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/Pagination";
import Link from "next/link";
import { useDebounceValue } from "usehooks-ts";

export default function Dashboard() {
    const { user } = useUser();
    const { toast } = useToast();
    const [todos, setTodos] = useState<Todo[]>([]);
    const [searchTerms, setSearchTerms] = useState("");
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubscribed, setIsSubscribed] = useState(false);

    const [debounceSearchTerm] = useDebounceValue(searchTerms, 300); // This injects some delay even if we have set the arg(here searchTerm) to query each time to db when it updates saving some db queries.
    // basically we don't want to immidiately query the db or send some req. to the api however we have set it, as the user types the search term
    // standard production practice

    const fetchTodos = useCallback(
        async (page: number) => {
            try {
                setIsLoading(true);
                const resp = await fetch(
                    `/api/todos?page=${page}&search=${debounceSearchTerm}`
                );

                if (!resp.ok) {
                    throw new Error("Failed to fetch todos");
                }

                const data = await resp.json();
                setTodos(data.todos);
                setTotalPages(data.totalPages);
                setCurrentPage(data.currentPage);
                setIsLoading(false);
                toast({
                    title: "Success",
                    description: "Todos fetched successfully.",
                });
            } catch (error) {
                setIsLoading(false);
                toast({
                    title: "Error",
                    description: "Failed to fetch todos. Please try again.",
                    variant: "destructive",
                });
            }
        },
        [toast, debounceSearchTerm]
    );

    useEffect(() => {
        fetchTodos(1);
        fetchSubscriptionStatus();
    }, []);

    const fetchSubscriptionStatus = async () => {
        const resp = await fetch(`/api/subscription`);

        if (resp.ok) {
            const data = await resp.json();
            setIsSubscribed(data.isSubscribed);
        }
    };

    const handleAddTodo = async (title: string) => {
        toast({
            title: "Adding Todo",
            description: "Please wait...",
        });
        try {
            const resp = await fetch(`/api/todos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title }),
            });

            if (!resp.ok) {
                throw new Error("Failed to add todo");
            }

            await fetchTodos(currentPage);
            toast({
                title: "Success",
                description: "Todo added successfully.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to add todo. Please try again.",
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
            const resp = await fetch(`/api/todos/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ completed }),
            });

            if (!resp.ok) {
                throw new Error("Failed to update todo");
            }

            await fetchTodos(currentPage);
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
            const resp = await fetch(`/api/todos/${id}`, {
                method: "DELETE",
            });
            if (!resp.ok) {
                throw new Error("Failed to delete todo");
            }

            await fetchTodos(currentPage);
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
                <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
                <div
                    className="absolute top-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: "2s" }}
                ></div>
                <div
                    className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: "4s" }}
                ></div>
            </div>

            <div className="container mx-auto p-6 max-w-6xl">
                {/* Demo Banner */}
                <div className="glass-card rounded-2xl p-6 mb-8 border-l-4 border-green-500">
                    <div className="flex items-start space-x-4">
                        <div className="p-2 bg-green-500/20 rounded-lg">
                            <svg
                                className="w-5 h-5 text-green-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-green-400 mb-2">
                                SaaS Starter Template Demo
                            </h3>
                            <p className="text-muted-foreground mb-3">
                                You're viewing the demo functionality! This todo
                                system showcases the full CRUD capabilities,
                                authentication flow, database operations, and
                                real-time features that come pre-built in this
                                starter template.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full">
                                    ✅ Clerk Auth
                                </span>
                                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full">
                                    🗄️ PostgreSQL + Prisma
                                </span>
                                <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-medium rounded-full">
                                    🔔 Webhooks
                                </span>
                                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-medium rounded-full">
                                    💳 Subscription Ready
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Hero Section */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4 text-gradient animate-float">
                        Welcome back,{" "}
                        {user?.firstName ||
                            user?.emailAddresses[0].emailAddress?.split("@")[0]}
                        ! ✨
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8">
                        Explore the demo features of your SaaS starter template
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Total Tasks
                                </p>
                                <p className="text-2xl font-bold text-gradient">
                                    {todos.length}
                                </p>
                            </div>
                            <div className="p-3 gradient-primary rounded-xl">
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
                                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Completed
                                </p>
                                <p className="text-2xl font-bold text-green-400">
                                    {
                                        todos.filter((todo) => todo.completed)
                                            .length
                                    }
                                </p>
                            </div>
                            <div className="p-3 bg-green-500/20 rounded-xl">
                                <svg
                                    className="w-6 h-6 text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Pending
                                </p>
                                <p className="text-2xl font-bold text-yellow-400">
                                    {
                                        todos.filter((todo) => !todo.completed)
                                            .length
                                    }
                                </p>
                            </div>
                            <div className="p-3 bg-yellow-500/20 rounded-xl">
                                <svg
                                    className="w-6 h-6 text-yellow-400"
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
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add New Todo Card */}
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
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gradient">
                            Add New Task
                        </h2>
                    </div>
                    <TodoForm onSubmit={(title) => handleAddTodo(title)} />
                </div>

                {/* Subscription Alert */}
                {!isSubscribed && todos.length >= 3 && (
                    <div className="glass-card rounded-2xl p-6 mb-8 border border-red-500/30 bg-red-500/10">
                        <div className="flex items-center">
                            <AlertTriangle className="h-6 w-6 text-red-400 mr-3" />
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-red-300">
                                    Upgrade to unlock more tasks
                                </h3>
                                <p className="text-red-200/80 mt-1">
                                    You've reached the maximum number of free
                                    todos.{" "}
                                    <Link
                                        href="/subscribe"
                                        className="font-medium underline text-red-300 hover:text-red-200 transition-colors"
                                    >
                                        Subscribe now
                                    </Link>{" "}
                                    to add unlimited tasks.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Todo List */}
                <div className="glass-card rounded-3xl p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center">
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
                                        d="M4 6h16M4 10h16M4 14h16M4 18h16"
                                    />
                                </svg>
                            </div>
                            <h2 className="text-3xl font-bold text-gradient">
                                Your Tasks
                            </h2>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mb-8">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg
                                className="h-5 w-5 text-muted-foreground"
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
                        <input
                            type="text"
                            placeholder="Search your tasks..."
                            value={searchTerms}
                            onChange={(e) => setSearchTerms(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 glass rounded-2xl border-0 focus:ring-2 focus:ring-blue-500 text-lg placeholder-muted-foreground"
                        />
                    </div>

                    {/* Todo Content */}
                    {isLoading ? (
                        <div className="text-center py-16">
                            <div className="inline-flex items-center space-x-2">
                                <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-xl text-muted-foreground">
                                    Loading your awesome tasks...
                                </p>
                            </div>
                        </div>
                    ) : todos.length === 0 ? (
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
                                No tasks yet
                            </h3>
                            <p className="text-lg text-muted-foreground">
                                Create your first task above to get started! 🚀
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4 mb-8">
                                {todos.map((todo: Todo) => (
                                    <TodoItem
                                        key={todo.id}
                                        todo={todo}
                                        onUpdate={handleUpdateTodo}
                                        onDelete={handleDeleteTodo}
                                    />
                                ))}
                            </div>

                            <div className="flex justify-center">
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={(page) => fetchTodos(page)}
                                />
                            </div>
                        </>
                    )}
                </div>

                {/* Template Features Showcase */}
                <div className="mt-16 mb-8">
                    <h2 className="text-3xl font-bold text-gradient text-center mb-8">
                        🚀 What's Included in This Starter
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="glass-card p-6 rounded-2xl">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-green-500/20 rounded-lg mr-3">
                                    <svg
                                        className="w-5 h-5 text-green-400"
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
                                <h3 className="font-semibold text-green-400">
                                    Authentication
                                </h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Clerk integration with social logins, user
                                management, and protected routes
                            </p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-blue-500/20 rounded-lg mr-3">
                                    <svg
                                        className="w-5 h-5 text-blue-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4 7v10c0 2.21 3.581 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.581 4 8 4s8-1.79 8-4M4 7c0-2.21 3.581-4 8-4s8 1.79 8 4"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-semibold text-blue-400">
                                    Database Setup
                                </h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                PostgreSQL with Prisma ORM, migrations, and
                                type-safe operations
                            </p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-purple-500/20 rounded-lg mr-3">
                                    <svg
                                        className="w-5 h-5 text-purple-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 10V3L4 14h7v7l9-11h-7z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-semibold text-purple-400">
                                    Webhooks Ready
                                </h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Event-driven architecture with webhook handlers
                                and real-time updates
                            </p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-yellow-500/20 rounded-lg mr-3">
                                    <svg
                                        className="w-5 h-5 text-yellow-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-semibold text-yellow-400">
                                    Subscription System
                                </h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                User subscription management and payment
                                processing ready
                            </p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-pink-500/20 rounded-lg mr-3">
                                    <svg
                                        className="w-5 h-5 text-pink-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-semibold text-pink-400">
                                    Modern UI/UX
                                </h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Dark theme with glass morphism effects and
                                responsive design
                            </p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-cyan-500/20 rounded-lg mr-3">
                                    <svg
                                        className="w-5 h-5 text-cyan-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-semibold text-cyan-400">
                                    Production Ready
                                </h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                TypeScript, ESLint, and best practices for
                                scalable applications
                            </p>
                        </div>
                    </div>

                    <div className="text-center mt-8">
                        <div className="glass-card p-6 rounded-2xl inline-block">
                            <p className="text-muted-foreground mb-4">
                                Ready to customize this template for your SaaS
                                idea?
                            </p>
                            <div className="flex items-center justify-center space-x-2">
                                <span className="text-green-400">✨</span>
                                <span className="font-semibold text-gradient">
                                    Replace this demo with your core features
                                </span>
                                <span className="text-green-400">✨</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
