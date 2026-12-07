import { Link } from "react-router";

export const Header = () => {
    return (
        <header className="flex items-center gap-10">
            <h2 className="text-[32px] font-bold">SHOP.CO</h2>
            <ul className="flex gap-6">
                <Link to={'/category/default'}>
                    <li>category</li>
                </Link>
                <Link to={'/cart'}>
                    <li>cart</li>
                </Link>
            </ul>
        </header>
    );
};
