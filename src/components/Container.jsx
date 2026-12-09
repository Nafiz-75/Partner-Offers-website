// One place that centres every section on the same measure.
export default function Container({ as: Tag = 'div', wide = false, className = '', children, ...rest }) {
  return <Tag className={`container${wide ? ' wide' : ''} ${className}`} {...rest}>{children}</Tag>
}
