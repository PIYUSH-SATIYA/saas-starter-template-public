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
    Instagram,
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
                                    <Zap className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-2xl font-bold text-gradient">
                                    SaaS Starter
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
                            Build Your SaaS,
                            <br />
                            <span className="text-6xl">
                                Ship Faster Than Ever
                            </span>
                        </h1>

                        <p className="text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
                            Production-ready SaaS starter template with
                            authenticatio, database, and all essential features.
                            From idea to launch in minutes.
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
                            Everything You Need
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Production-ready features and modern tech stack to
                            launch your SaaS quickly
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="glass-card rounded-3xl p-8 text-center">
                            <div className="p-4 gradient-primary rounded-2xl w-fit mx-auto mb-6">
                                <Users className="h-10 w-10 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gradient">
                                Authentication Ready
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Clerk authentication with user management,
                                social logins, and secure session handling
                                built-in and ready to use.
                            </p>
                        </div>

                        <div className="glass-card rounded-3xl p-8 text-center">
                            <div className="p-4 gradient-accent rounded-2xl w-fit mx-auto mb-6">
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
                                        d="M4 7v10c0 2.21 3.581 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.581 4 8 4s8-1.79 8-4M4 7c0-2.21 3.581-4 8-4s8 1.79 8 4"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gradient">
                                Database & ORM
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                PostgreSQL with Prisma ORM, migrations, and
                                type-safe database operations. Production-ready
                                schema included.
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
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gradient">
                                Webhooks & Events
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Event-driven architecture with webhook handlers,
                                subscription management, and real-time
                                notifications ready to customize.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Testimonials */}
                <div className="mb-20">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-gradient mb-4">
                            Trusted by Developers
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            See what developers are building with our starter
                            template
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
                                "This starter template saved me weeks of setup
                                time. The authentication, database schema, and
                                webhook infrastructure were exactly what I
                                needed. Launched my SaaS in record time!"
                            </blockquote>
                            <div className="flex items-center">
                                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mr-4">
                                    <span className="text-white font-semibold">
                                        AM
                                    </span>
                                </div>
                                <div>
                                    <div className="font-semibold text-foreground">
                                        Alex Martinez
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Full-stack Developer & Founder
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
                                "The code quality is exceptional and the
                                architecture is production-ready. Having Clerk
                                auth, Prisma, and webhooks pre-configured made
                                building my MVP incredibly smooth."
                            </blockquote>
                            <div className="flex items-center">
                                <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4">
                                    <span className="text-white font-semibold">
                                        SP
                                    </span>
                                </div>
                                <div>
                                    <div className="font-semibold text-foreground">
                                        Sophia Park
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Senior Engineer & Indie Hacker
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
                            Ready to Build Your SaaS?
                        </h2>

                        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                            Get started with our production-ready template and
                            launch your SaaS faster than you ever thought
                            possible.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Button
                                asChild
                                className="gradient-primary text-white px-10 py-5 rounded-2xl text-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                            >
                                <Link href="/sign-up">
                                    <Zap className="mr-2 h-6 w-6" />
                                    Start Building Now
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Section */}
            <section className="py-20 bg-gradient-to-br from-green-500/5 to-emerald-500/5">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gradient mb-4">
                                Get in Touch
                            </h2>
                            <p className="text-xl text-muted-foreground">
                                Have questions about the starter template? Want
                                to share what you're building?
                            </p>
                        </div>

                        <div className="glass-card rounded-3xl p-8">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-medium text-foreground mb-2"
                                        >
                                            Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-green-500 text-foreground placeholder-muted-foreground"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-medium text-foreground mb-2"
                                        >
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-green-500 text-foreground placeholder-muted-foreground"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="block text-sm font-medium text-foreground mb-2"
                                    >
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        required
                                        className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-green-500 text-foreground placeholder-muted-foreground"
                                        placeholder="What's this about?"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-foreground mb-2"
                                    >
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={6}
                                        required
                                        className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-green-500 text-foreground placeholder-muted-foreground resize-none"
                                        placeholder="Tell me about your project, questions, or feedback..."
                                    ></textarea>
                                </div>

                                <div className="text-center">
                                    <Button
                                        type="submit"
                                        className="gradient-primary text-white px-8 py-3 rounded-xl text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                                    >
                                        Send Message
                                    </Button>
                                    <p className="text-sm text-muted-foreground mt-4">
                                        Or email me directly at:{" "}
                                        <a
                                            href="mailto:piyushsatiya657@gmail.com"
                                            className="text-green-400 hover:text-green-300 transition-colors"
                                        >
                                            piyushsatiya657@gmail.com
                                        </a>
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="glass border-t border-white/10 py-12 mt-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center mb-6 md:mb-0">
                            <div className="p-2 gradient-primary rounded-xl mr-3">
                                <Zap className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-gradient">
                                SaaS Starter
                            </span>
                        </div>

                        <div className="flex justify-center space-x-8 mb-6 md:mb-0">
                            <a
                                href="https://www.github.com/PIYUSH-SATIYA"
                                className="text-muted-foreground hover:text-green-400 transition-colors p-2 glass rounded-lg hover:bg-white/10"
                            >
                                <Github className="h-6 w-6" />
                            </a>
                            <a
                                href="https://www.x.com/PBSatiya"
                                className="text-muted-foreground hover:text-green-400 transition-colors p-2 glass rounded-lg hover:bg-white/10"
                            >
                                <Twitter className="h-6 w-6" />
                            </a>
                            <a
                                href="https://www.instagram.com/piyush_satiya7984/"
                                className="text-muted-foreground hover:text-green-400 transition-colors p-2 glass rounded-lg hover:bg-white/10"
                            >
                                <Instagram className="h-6 w-6" />
                            </a>
                        </div>

                        <div className="text-center text-sm text-muted-foreground">
                            <p>
                                &copy; 2024 SaaS Starter. All rights reserved.
                            </p>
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
