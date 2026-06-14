import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-white/10 bg-surface-container py-16">
            <div className="container">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <h3 className="mb-4 font-display text-xl font-bold text-primary-container">
                            Sampada
                        </h3>
                        <p className="text-sm text-on-surface-variant">
                            Advanced engineering solutions for precision manufacturing and automation systems.
                        </p>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="mb-4 font-title-md text-on-surface">Products</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/products"
                                    className="text-on-surface-variant hover:text-primary-container transition-colors"
                                >
                                    CNC Turning Centers
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/products"
                                    className="text-on-surface-variant hover:text-primary-container transition-colors"
                                >
                                    Industrial Mill Lines
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/products"
                                    className="text-on-surface-variant hover:text-primary-container transition-colors"
                                >
                                    Automated Assembly Cells
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="mb-4 font-title-md text-on-surface">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/capabilities"
                                    className="text-on-surface-variant hover:text-primary-container transition-colors"
                                >
                                    Capabilities
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/"
                                    className="text-on-surface-variant hover:text-primary-container transition-colors"
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-on-surface-variant hover:text-primary-container transition-colors"
                                >
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="mb-4 font-title-md text-on-surface">Contact</h4>
                        <div className="space-y-2 text-sm text-on-surface-variant">
                            <p>Email: info@sampada.com</p>
                            <p>Phone: +1 (555) 123-4567</p>
                            <p>Location: Mumbai, India</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 border-t border-white/10 pt-8 flex flex-col gap-4 text-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {currentYear} Sampada Engineering. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/" className="hover:text-primary-container transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/" className="hover:text-primary-container transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
