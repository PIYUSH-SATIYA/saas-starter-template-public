import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
    List,
    Clock,
    Github,
    Twitter,
    Facebook,
    Users,
    Sparkles,
    CheckCircle,
    Star,
    ArrowRight,
    Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function Home() {
    const { userId } = await auth();

    if (userId) {
        redirect("/dashboard");
    }

    return (
        <div className="min-h-screen relative">
            {/* Animated background elements */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-float"></div>
                <div
                    className="absolute top-40 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: "2s" }}
                ></div>
                <div
                    className="absolute bottom-20 left-1/3 w-80 h-80 bg-green-600/10 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: "4s" }}
                ></div>
            </div>

            {/* Navigation */}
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
                                <Link href="/sign-up">Get Started Free</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="container mx-auto px-6 py-12">
                {/* Hero Section */}
                <div className="text-center mb-20">
                    <div className="glass-card rounded-3xl p-16 mb-12 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 gradient-primary"></div>

                        <h1 className="text-7xl font-bold mb-6 text-gradient animate-float">
                            Master Your Tasks,
                            <br />
                            <span className="text-6xl">
                                Elevate Your Productivity
                            </span>
                        </h1>

                        <p className="text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
                            Experience the future of task management with our
                            beautifully crafted platform, specially designed for
                            modern professionals.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Button
                                asChild
                                className="gradient-primary text-white px-10 py-5 rounded-2xl text-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                            >
                                <Link href="/sign-up">
                                    <Zap className="mr-2 h-6 w-6" />
                                    Start Free Today
                                    <ArrowRight className="ml-2 h-6 w-6" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="glass px-10 py-5 rounded-2xl text-xl font-semibold hover:bg-white/10 transition-all duration-300"
                            >
                                <Link href="/sign-in">Watch Demo</Link>
                            </Button>
                        </div>

                        <div className="flex justify-center items-center mt-8 space-x-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>Free forever</span>
                            <span>•</span>
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>No credit card required</span>
                            <span>•</span>
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>Setup in 30 seconds</span>
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="mb-20">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-gradient mb-4">
                            Why Choose myTodo?
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Powerful features designed to make task management
                            effortless and enjoyable
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="glass-card rounded-3xl p-8 text-center">
                            <div className="p-4 gradient-primary rounded-2xl w-fit mx-auto mb-6">
                                <List className="h-10 w-10 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gradient">
                                Smart Organization
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Intelligent categorization and priority
                                management that adapts to your workflow
                                patterns.
                            </p>
                        </div>

                        <div className="glass-card rounded-3xl p-8 text-center">
                            <div className="p-4 gradient-accent rounded-2xl w-fit mx-auto mb-6">
                                <Clock className="h-10 w-10 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gradient">
                                Time Mastery
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Advanced scheduling with predictive reminders
                                and optimal time slot recommendations.
                            </p>
                        </div>

                        <div className="glass-card rounded-3xl p-8 text-center">
                            <div className="p-4 gradient-secondary rounded-2xl w-fit mx-auto mb-6">
                                <svg
                                    className="h-10 w-10 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gradient">
                                Secure & Reliable
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Enterprise-grade security with automatic backups
                                and data encryption to keep your tasks safe.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Testimonials */}
                <div className="mb-20">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-gradient mb-4">
                            Loved by Thousands
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            See what our amazing community has to say
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="glass-card rounded-3xl p-8">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="h-5 w-5 text-yellow-400 fill-current"
                                    />
                                ))}
                            </div>
                            <blockquote className="text-lg text-muted-foreground mb-6 leading-relaxed italic">
                                "myTodo has completely transformed how our team
                                operates. The interface is beautiful and the
                                features are incredibly powerful. We've seen a
                                40% increase in productivity!"
                            </blockquote>
                            <div className="flex items-center">
                                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mr-4">
                                    <span className="text-white font-semibold">
                                        SJ
                                    </span>
                                </div>
                                <div>
                                    <div className="font-semibold text-foreground">
                                        Sarah Johnson
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Product Manager at TechCorp
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card rounded-3xl p-8">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="h-5 w-5 text-yellow-400 fill-current"
                                    />
                                ))}
                            </div>
                            <blockquote className="text-lg text-muted-foreground mb-6 leading-relaxed italic">
                                "I've tried dozens of task management tools, but
                                nothing comes close to myTodo. The dark theme is
                                gorgeous and the features are exactly what I
                                needed."
                            </blockquote>
                            <div className="flex items-center">
                                <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4">
                                    <span className="text-white font-semibold">
                                        MT
                                    </span>
                                </div>
                                <div>
                                    <div className="font-semibold text-foreground">
                                        Mark Thompson
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Freelance Designer
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center">
                    <div className="glass-card rounded-3xl p-16 glow relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 gradient-primary"></div>

                        <h2 className="text-5xl font-bold text-gradient mb-6">
                            Ready to Transform Your Productivity?
                        </h2>

                        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                            Join thousands of professionals who've already
                            elevated their workflow with myTodo.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Button
                                asChild
                                className="gradient-primary text-white px-10 py-5 rounded-2xl text-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                            >
                                <Link href="/sign-up">
                                    <Sparkles className="mr-2 h-6 w-6" />
                                    Get Started Now
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="glass border-t border-white/10 py-12 mt-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center mb-6 md:mb-0">
                            <div className="p-2 gradient-primary rounded-xl mr-3">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-gradient">
                                myTodo
                            </span>
                        </div>

                        <div className="flex justify-center space-x-8 mb-6 md:mb-0">
                            <a
                                href="#"
                                className="text-muted-foreground hover:text-green-400 transition-colors p-2 glass rounded-lg hover:bg-white/10"
                            >
                                <Github className="h-6 w-6" />
                            </a>
                            <a
                                href="#"
                                className="text-muted-foreground hover:text-green-400 transition-colors p-2 glass rounded-lg hover:bg-white/10"
                            >
                                <Twitter className="h-6 w-6" />
                            </a>
                            <a
                                href="#"
                                className="text-muted-foreground hover:text-green-400 transition-colors p-2 glass rounded-lg hover:bg-white/10"
                            >
                                <Facebook className="h-6 w-6" />
                            </a>
                        </div>

                        <div className="text-center text-sm text-muted-foreground">
                            <p>&copy; 2024 myTodo. All rights reserved.</p>
                            <div className="flex justify-center space-x-4 mt-2">
                                <Link
                                    href="/privacy"
                                    className="hover:text-green-400 transition-colors"
                                >
                                    Privacy
                                </Link>
                                <Link
                                    href="/terms"
                                    className="hover:text-green-400 transition-colors"
                                >
                                    Terms
                                </Link>
                                <Link
                                    href="/support"
                                    className="hover:text-green-400 transition-colors"
                                >
                                    Support
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
