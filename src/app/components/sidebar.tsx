'use client'

import Link from "next/link";

export default function Sidebar() {
    return (
        <nav style={{ backgroundColor: '#4125b0', padding: '1rem' }}>
            <ul>
                <li>
                    <Link href="/">Incio</Link>
                </li>
                <li>
                    <Link href="/Boton_cambiar">Boton Cambiar</Link>
                </li>
                <li>
                    <Link href="/hooks/effect">Contador</Link>
                </li>
                <li>
                    <Link href="/cv">CV</Link>
                </li>
            </ul>
        </nav>
    )
}