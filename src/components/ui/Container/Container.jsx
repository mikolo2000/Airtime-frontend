import cn from 'classnames'

const Container = ({
  children,
  className, 
  fullWidth,
}) => {
  const rootClassName = cn({
    'mx-auto max-w-[1200px] px-8 md:px-5': !fullWidth,
  }, className)

  
return <div className={rootClassName}>{children}</div>
}

export default Container