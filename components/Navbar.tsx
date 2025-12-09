"use client";

import Link from "next/link";
import { useUser, useClerk } from "@clerk/nextjs";
import { LogOut, CreditCard, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function Navbar() {
    const { user } = useUser();
    const { signOut } = useClerk();

    return (
        <nav className="sticky top-0 z-50 glass backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center group">
                            <div className="p-2 gradient-primary rounded-xl mr-3 group-hover:scale-110 transition-transform duration-300">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-gradient">
                                myTodo
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                {/* Welcome Message */}
                                <div className="hidden md:block text-right">
                                    <p className="text-sm text-muted-foreground">
                                        Welcome back,
                                    </p>
                                    <p className="text-sm font-medium text-gradient">
                                        {user.firstName ||
                                            user.emailAddresses[0].emailAddress?.split(
                                                "@"
                                            )[0]}
                                    </p>
                                </div>

                                {/* User Dropdown */}
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            className="relative h-12 w-12 rounded-full glass"
                                        >
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage
                                                    src={user.imageUrl}
                                                    alt="User avatar"
                                                />
                                                <AvatarFallback className="gradient-primary text-white font-semibold">
                                                    {user.firstName?.charAt(
                                                        0
                                                    ) ||
                                                        user.emailAddresses[0].emailAddress?.charAt(
                                                            0
                                                        ) ||
                                                        "U"}
                                                </AvatarFallback>
                                            </Avatar>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="w-64 glass rounded-2xl p-2"
                                    >
                                        <div className="px-4 py-3 border-b border-white/10">
                                            <p className="text-sm font-medium text-foreground">
                                                {user.firstName} {user.lastName}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {
                                                    user.emailAddresses[0]
                                                        .emailAddress
                                                }
                                            </p>
                                        </div>

                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/dashboard"
                                                className="flex items-center py-3 px-4 rounded-xl transition-colors cursor-pointer"
                                            >
                                                <User className="mr-3 h-4 w-4" />
                                                <span>Dashboard</span>
                                            </Link>
                                        </DropdownMenuItem>

                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/subscribe"
                                                className="flex items-center py-3 px-4 rounded-xl transition-colors cursor-pointer"
                                            >
                                                <CreditCard className="mr-3 h-4 w-4" />
                                                <span>Upgrade Plan</span>
                                                <div className="ml-auto">
                                                    <span className="px-2 py-1 text-xs gradient-primary text-white rounded-lg">
                                                        Pro
                                                    </span>
                                                </div>
                                            </Link>
                                        </DropdownMenuItem>

                                        <DropdownMenuSeparator className="bg-white/10" />

                                        <DropdownMenuItem
                                            onClick={() => signOut()}
                                            className="flex items-center py-3 px-4 rounded-xl transition-colors cursor-pointer text-red-300 hover:text-red-200 hover:bg-red-500/20"
                                        >
                                            <LogOut className="mr-3 h-4 w-4" />
                                            <span>Sign out</span>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Button
                                    variant="ghost"
                                    asChild
                                    className="glass hover:bg-white/10 transition-all duration-300"
                                >
                                    <Link href="/sign-in">Sign In</Link>
                                </Button>
                                <Button
                                    asChild
                                    className="gradient-primary text-white px-6 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
                                >
                                    <Link href="/sign-up">Get Started</Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
