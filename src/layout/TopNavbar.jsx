import Link from "next/link";

export default function TopNavbar() {
    return (
        <nav>
            <div>LOGO</div>

            {/* Menu */}
            <div>
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
            </div>

            <div>
                <button>Sign in</button>
                <button>Register</button>
            </div>
        </nav>
    )
}