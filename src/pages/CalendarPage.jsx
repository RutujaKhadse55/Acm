import EventCalendar from '../components/EventCalendar';

export default function CalendarPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '88px',
        background: 'linear-gradient(180deg, #030712 0%, #071226 55%, #030712 100%)',
        position: 'relative',
        overflowX: 'hidden',
      }}
      aria-label="ACM RSCOE Academic Calendar Page"
    >
      <EventCalendar />
    </main>
  );
}
