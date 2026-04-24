import cn from 'classnames'
import React from 'react'
import styles from './Button.module.css'

// eslint-disable-next-line react/display-name

const Button = React.forwardRef((props, ref) => {
  const {
    className,
    variant = 'flat',
    children,
    active,
    width,
    loading = false,
    disabled = false,
    style = {},
    Component = 'button',
    ...rest
  } = props
 

  const rootClassName = cn(
    styles.root,
    {
      [styles.ghost]: variant === 'ghost',
      [styles.slim]: variant === 'slim',
      [styles.loading]: loading,
      [styles.disabled]: disabled,
    },
    className
  )

  

  return (
    <Component
      aria-pressed={active}
      data-variant={variant}
      className={rootClassName}
      disabled={disabled}
      style={{
        width,
        ...style,
      }}
      ref={ref}
      {...rest}
    >
      {children}
      {loading && (
        <i className="pl-2 m-0 flex">
          <span className={styles.progress}>
            <span className={cn(styles['progress-inner'], 'animate-spin')}></span>
          </span>
        </i>
      )}
    </Component>
  )
});

export default Button
