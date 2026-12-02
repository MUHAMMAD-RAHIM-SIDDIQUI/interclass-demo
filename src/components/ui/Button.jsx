export default function Button({
  as: Comp = 'button',
  variant = 'primary',
  className = '',
  ...props
}) {
  const styles = {
    primary: 'btn-primary',
    gold: 'btn-gold',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
  };
  return <Comp className={`${styles[variant]} ${className}`} {...props} />;
}
