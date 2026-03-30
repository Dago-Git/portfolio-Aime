"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const navItems = [
	{ name: "Accueil", path: "/" },
	{ name: "À propos", path: "/#about" },
	{ name: "Projets", path: "/#projects" },
	{ name: "Compétences", path: "/#skills" },
	{ name: "Expérience", path: "/#experiences" },
	{ name: "Contact", path: "/#contact" },
]

// Adjust navbar text color to ensure proper visibility in both themes
export function Navbar() {
	const [isScrolled, setIsScrolled] = useState(false)
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
	const [mounted, setMounted] = useState(false)
	const pathname = usePathname()
	const { theme, setTheme } = useTheme()

	useEffect(() => {
		setMounted(true)
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50)
		}
		window.addEventListener("scroll", handleScroll)
		return () => window.removeEventListener("scroll", handleScroll)
	}, [])

	if (!mounted) {
		return null
	}

	return (
		<motion.nav
			initial={{ y: -100 }}
			animate={{ y: 0 }}
			className={cn(
				"fixed top-0 z-50 w-full transition-all duration-300",
				isScrolled
					? "bg-background/80 backdrop-blur-md shadow-sm"
					: "bg-transparent"
			)}
		>
			<div className="container mx-auto px-4">
				<div className="flex h-16 items-center justify-between">
					<Link
						href="/"
						className="text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity flex items-center space-x-2"
					>
						<img src="/img/ico.svg" alt="Logo" className="h-6 w-6" />
						<span>Aimé Ramanoarison</span>
					</Link>

					<div className="hidden md:flex items-center space-x-8">
						{navItems.map((item) => (
							<Link
								key={item.path}
								href={item.path}
								className={cn(
									"relative text-sm transition-colors hover:text-primary",
									pathname === item.path
										? "text-primary"
										: "text-black dark:text-white" // Black in light mode, white in dark mode
								)}
							>
								{item.name}
								{pathname === item.path && (
									<motion.div
										layoutId="navbar-indicator"
										className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
									/>
								)}
							</Link>
						))}
					</div>

					<div className="flex items-center space-x-4">
						<Button
							variant="ghost"
							size="icon"
							aria-label="Toggle theme"
							onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
						>
							{theme === "dark" ? (
								<Sun className="h-5 w-5" />
							) : (
								<Moon className="h-5 w-5" />
							)}
						</Button>
						<Button
							variant="ghost"
							size="icon"
							className="md:hidden"
							onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						>
							<Menu className="h-5 w-5" />
						</Button>
					</div>
				</div>
			</div>

			{/* Mobile Menu */}
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{
					opacity: isMobileMenuOpen ? 1 : 0,
					y: isMobileMenuOpen ? 0 : -20,
				}}
				className={cn(
					"absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-md shadow-lg md:hidden",
					!isMobileMenuOpen && "hidden"
				)}
			>
				<div className="container mx-auto px-4 py-4">
					{navItems.map((item) => (
						<Link
							key={item.path}
							href={item.path}
							className={cn(
								"block py-2 text-sm transition-colors hover:text-primary",
								pathname === item.path
									? "text-primary"
									: "text-black dark:text-white" // Black in light mode, white in dark mode
							)}
							onClick={() => setIsMobileMenuOpen(false)}
						>
							{item.name}
						</Link>
					))}
				</div>
			</motion.div>
		</motion.nav>
	)
}
