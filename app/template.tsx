export default function RootTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="zui-page-transition">{children}</div>;
}
