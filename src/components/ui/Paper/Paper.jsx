import cn from 'classnames';

const Paper = ({children, className}) => {
    return (<div className={cn('bg-white rounded-md shadow-sm', className)}>
        {children}
    </div>)
}

export default Paper;