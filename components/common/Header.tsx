import Link from "next/link";

export default function Header() {
    return (
        <header>
            <h2>Mahesh Koti</h2>
            <nav>
                <Link href="/">Home</Link>
                <Link href="portfolio">Portfolio</Link>
                <Link href="/shopify">Shopify</Link>
            </nav>
        </header>
    );
}