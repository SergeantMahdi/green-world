import { Link } from "@/libraries/i18n/navigation"

export default function ResourceLink({ children, href, onNewTap = false }) {

    return (
        <li>
            {
                !onNewTap ?
                    <Link
                        className="sm:hover:text-white transition-colors"
                        href={href}>
                        {children}
                    </Link>
                    :
                    <a
                        className="sm:hover:text-white transition-colors"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer">
                        {children}
                    </a>
            }
        </li>
    )
};
