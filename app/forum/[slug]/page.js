import cfw from '@/app/component/cfw';

export default function Page({ params }) {
  const { slug } = params; // ✅ no need to await
  return <cfw slug={slug} />;
}
