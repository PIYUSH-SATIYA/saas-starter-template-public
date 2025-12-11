"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { useToast } from "@/hooks/use-toast";

export default function SubscribePage() {
    const router = useRouter();
    const { toast } = useToast();
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [subscriptionEnds, setSubscriptionEnds] = useState<string | null>(
        null
    );
    const [isLoading, setIsLoading] = useState(true);

    const fetchSubscriptionStatus = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await fetch("/api/subscription");
            if (response.ok) {
                const data = await response.json();
                setIsSubscribed(data.isSubscribed);
                setSubscriptionEnds(data.subscriptionEnds);
            } else {
                throw new Error("Failed to fetch subscription status");
            }
        } catch (error) {
            toast({
                title: "Error",
                description:
                    "Failed to fetch subscription status. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchSubscriptionStatus();
    }, [fetchSubscriptionStatus]);

    const handleSubscribe = async () => {
        try {
            const response = await fetch("/api/subscription", {
                method: "POST",
            });
            if (response.ok) {
                const data = await response.json();
                setIsSubscribed(true);
                setSubscriptionEnds(data.subscriptionEnds);
                router.refresh();
                toast({
                    title: "Success",
                    description: "You have successfully subscribed!",
                });
            } else {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to subscribe");
            }
        } catch (error) {
            toast({
                title: "Error",
                description:
                    error instanceof Error
                        ? error.message
                        : "An error occurred while subscribing. Please try again.",
                variant: "destructive",
            });
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-xl text-muted-foreground">
                        Loading subscription status...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative">
            {/* Animated background elements */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
                <div
                    className="absolute top-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: "2s" }}
                ></div>
            </div>

            <div className="container mx-auto p-6 max-w-6xl">
                <BackButton />

                {/* Hero Section */}
                <div className="text-center mb-16">
                    {/* Demo Notice */}
                    <div className="glass-card rounded-2xl p-4 mb-8 border-l-4 border-yellow-500 max-w-4xl mx-auto">
                        <div className="flex items-center justify-center space-x-3">
                            <div className="p-1 bg-yellow-500/20 rounded">
                                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <strong className="text-yellow-400">
                                    Demo Subscription System
                                </strong>{" "}
                                - This showcases the subscription management
                                functionality included in the starter template
                            </p>
                        </div>
                    </div>

                    <h1 className="text-6xl font-bold mb-4 text-gradient animate-float">
                        Subscription Demo ✨
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8">
                        Example subscription system ready for payment
                        integration
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Features Column */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-gradient mb-8">
                            What you'll get:
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="p-2 gradient-primary rounded-lg flex-shrink-0">
                                    <svg
                                        className="w-5 h-5 text-white"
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
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">
                                        Unlimited Tasks
                                    </h3>
                                    <p className="text-muted-foreground">
                                        Create as many tasks as you need without
                                        any limits
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-2 gradient-primary rounded-lg flex-shrink-0">
                                    <svg
                                        className="w-5 h-5 text-white"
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
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">
                                        Priority Support
                                    </h3>
                                    <p className="text-muted-foreground">
                                        Get help when you need it with our
                                        dedicated support team
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-2 gradient-primary rounded-lg flex-shrink-0">
                                    <svg
                                        className="w-5 h-5 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">
                                        Advanced Security
                                    </h3>
                                    <p className="text-muted-foreground">
                                        Enhanced encryption and security
                                        features for your data
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-2 gradient-primary rounded-lg flex-shrink-0">
                                    <svg
                                        className="w-5 h-5 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">
                                        Analytics & Insights
                                    </h3>
                                    <p className="text-muted-foreground">
                                        Track your productivity with detailed
                                        analytics
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Subscription Card */}
                    <div className="glass-card rounded-3xl p-8 glow relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 gradient-primary"></div>

                        {isSubscribed ? (
                            <div className="text-center">
                                <div className="mb-6">
                                    <div className="w-20 h-20 mx-auto gradient-primary rounded-full flex items-center justify-center mb-4">
                                        <CheckCircle className="w-10 h-10 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-green-400 mb-2">
                                        You're all set!
                                    </h3>
                                    <p className="text-muted-foreground">
                                        You are a subscribed user with access to
                                        all premium features.
                                    </p>
                                </div>

                                <div className="glass rounded-2xl p-6 bg-green-500/10 border border-green-500/20">
                                    <p className="text-green-300 text-sm">
                                        <strong>Subscription ends:</strong>
                                        <br />
                                        {new Date(
                                            subscriptionEnds!
                                        ).toLocaleDateString("en-US", {
                                            weekday: "long",
                                            year: "numeric",
                                            month: "long",
                                            day: "numeric",
                                        })}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center">
                                <div className="mb-8">
                                    <div className="text-5xl font-bold text-gradient mb-2">
                                        $9.99
                                    </div>
                                    <p className="text-muted-foreground">
                                        per month
                                    </p>
                                </div>

                                <div className="glass rounded-2xl p-6 bg-red-500/10 border border-red-500/20 mb-8">
                                    <div className="flex items-center justify-center mb-2">
                                        <AlertTriangle className="h-5 w-5 text-red-400 mr-2" />
                                        <h4 className="font-semibold text-red-300">
                                            Free Plan Limitations
                                        </h4>
                                    </div>
                                    <p className="text-red-200/80 text-sm">
                                        You are currently on the free plan with
                                        limited features. Upgrade now to unlock
                                        unlimited tasks and premium features!
                                    </p>
                                </div>

                                <Button
                                    onClick={handleSubscribe}
                                    className="w-full gradient-primary text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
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
                                            d="M13 10V3L4 14h7v7l9-11h-7z"
                                        />
                                    </svg>
                                    Upgrade to Pro
                                </Button>

                                <p className="text-xs text-muted-foreground mt-4">
                                    Cancel anytime • 30-day money-back guarantee
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
