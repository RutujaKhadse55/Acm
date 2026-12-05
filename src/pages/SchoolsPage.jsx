import WinterSummerSchools from '../components/WinterSummerSchools';

export default function SchoolsPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '72px',
        background: 'linear-gradient(180deg, #030712 0%, #071226 50%, #030712 100%)',
        position: 'relative',
        overflowX: 'hidden',
      }}
      aria-label="ACM India Winter and Summer Schools Page"
    >
      <WinterSummerSchools />
    </main>
  );
}
