import cn from 'classnames';

const Card = ({ children, className }) => {
    return (
        <div className={cn('shadow-md bg-white rounded-md', className)}>{children}</div>
    );
};

export default Card;