const V = { orange: "orange-btn", light: "light-btn", ghost: "ghost" };
/** One button for the whole site. Pass href for a link, onClick for an action. */
export default function Button({ variant = "orange", size, href, onClick, children, ...rest }) {
  const cls = `btn ${V[variant]} ${size === "lg" ? "big" : ""}`;
  return href ? (
    <a className={cls} href={href} {...rest}>{children}</a>
  ) : (
    <button className={cls} onClick={onClick} {...rest}>{children}</button>
  );
}
