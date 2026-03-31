
import { Link } from 'react-router-dom';

const variantClasses = {
    primary: 'bg-zinc-900 text-zinc-500 hover:bg-zinc-700',
    secondary: 'bg-zinc-50 text-zinc-900 hover:bg-zinc-200',
};

const Button =  ({
    children,
    to,
    type = 'button',
    variant = 'secondary',
    classname = '',
}) => {
    const classes = [
        'inline-flex items-center justify-center rounded-full border-2 border-zinc-900 px-4 px-2 text-[10px] font-semibold uppercase tracking-[0.24em] transition ',
        variantClasses[variant] ?? variantClasses.secondary,
        classname,
    ]
    .join(' ')
    .trim();

    if (to) {
        return (
            <Link to={to} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={classes}>
            {children}
        </button>
    );
}

export default Button;