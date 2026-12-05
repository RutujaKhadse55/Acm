import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Sparkles, Clock } from 'lucide-react';
import { ACADEMIC_CALENDAR_EVENTS, ACADEMIC_YEAR, CALENDAR_MONTHS } from '../data/calendarEvents';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function EventCalendar({ compact = false }) {
  const [monthIdx, setMonthIdx] = useState(1); // Default to August 2026 (has 2 highlighted events)
  const [selectedEventId, setSelectedEventId] = useState('sem1-2');

  const activeMonth = CALENDAR_MONTHS[monthIdx];

  const eventsInMonth = useMemo(
    () => ACADEMIC_CALENDAR_EVENTS.filter((ev) => ev.monthKey === activeMonth.key),
    [activeMonth.key]
  );

  const selectedEvent = useMemo(
    () => ACADEMIC_CALENDAR_EVENTS.find((ev) => ev.id === selectedEventId) || eventsInMonth[0] || ACADEMIC_CALENDAR_EVENTS[0],
    [selectedEventId, eventsInMonth]
  );

  const calendarCells = useMemo(() => {
    const firstDay = new Date(activeMonth.year, activeMonth.monthIndex, 1).getDay();
    const totalDays = new Date(activeMonth.year, activeMonth.monthIndex + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push({ type: 'empty', key: `empty-${i}` });
    }
    for (let day = 1; day <= totalDays; day++) {
      const dayEvents = eventsInMonth.filter((ev) => ev.day === day);
      cells.push({ type: 'day', day, dayEvents, key: `${activeMonth.key}-${day}` });
    }
    return cells;
  }, [activeMonth, eventsInMonth]);

  const handleSelectEvent = (ev) => {
    setSelectedEventId(ev.id);
    if (ev.monthKey) {
      const targetIdx = CALENDAR_MONTHS.findIndex((m) => m.key === ev.monthKey);
      if (targetIdx !== -1) setMonthIdx(targetIdx);
    }
  };

  const prevMonth = () => setMonthIdx((i) => (i - 1 + CALENDAR_MONTHS.length) % CALENDAR_MONTHS.length);
  const nextMonth = () => setMonthIdx((i) => (i + 1) % CALENDAR_MONTHS.length);

  const sem1Events = ACADEMIC_CALENDAR_EVENTS.filter((e) => e.semester === 'Semester I');
  const sem2Events = ACADEMIC_CALENDAR_EVENTS.filter((e) => e.semester === 'Semester II');

  return (
    <section
      id="calendar"
      aria-label="ACM RSCOE Academic Calendar 2026 to 2027"
      style={{
        position: 'relative',
        padding: compact ? '90px 0' : '40px 0 90px',
        overflow: 'hidden',
      }}
    >
      <div className="acm-cal-container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '999px', background: '#ffffff', color: '#030712', fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 800, marginBottom: '14px' }}>
            <CalendarDays size={14} color="#0284c7" />
            <span>Academic Year {ACADEMIC_YEAR}</span>
          </div>

          <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.7rem, 3.8vw, 2.8rem)', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fff', margin: 0 }}>
            UPCOMING EVENTS <span style={{ color: '#38bdf8', textShadow: '0 0 22px rgba(56,189,248,0.5)' }}>CALENDAR</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.64)', fontSize: '0.9rem', maxWidth: '640px', margin: '12px auto 0', lineHeight: 1.7 }}>
            Explore the official ACM RSCOE Academic Calendar for Semester I &amp; Semester II. Highlighted dates mark scheduled workshops, awareness sessions, and flagship competitions.
          </p>
        </div>

        {/* Main 2-column layout: Crisp White Calendar Sheet + Dark Glass Schedule */}
        <div className="acm-cal-grid">
          {/* LEFT: Crisp Frosted-White Visual Monthly Calendar */}
          <div
            className="acm-cal-sheet"
            style={{
              padding: '26px',
              borderRadius: '22px',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(241,245,249,0.96) 100%)',
              border: '1px solid rgba(56,189,248,0.4)',
              boxShadow: '0 24px 60px -20px rgba(2, 132, 199, 0.35)',
              color: '#0f172a',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {/* Month Header */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '11px',
                    background: '#e0f2fe',
                    border: '1px solid #7dd3fc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CalendarDays size={19} color="#0284c7" />
                </div>
                <div>
                  <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.18rem', fontWeight: 900, color: '#0f172a' }}>
                    {activeMonth.label}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#0284c7', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                    {activeMonth.semester} • {eventsInMonth.length} Event{eventsInMonth.length === 1 ? '' : 's'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  type="button"
                  onClick={prevMonth}
                  aria-label="Previous calendar month"
                  className="acm-cal-navBtn"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={nextMonth}
                  aria-label="Next calendar month"
                  className="acm-cal-navBtn"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Quick month tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {CALENDAR_MONTHS.map((m, idx) => {
                const isActive = idx === monthIdx;
                const count = ACADEMIC_CALENDAR_EVENTS.filter((e) => e.monthKey === m.key).length;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMonthIdx(idx)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: isActive ? '1px solid #0284c7' : '1px solid #cbd5e1',
                      background: isActive ? '#0284c7' : '#ffffff',
                      color: isActive ? '#ffffff' : '#334155',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span>{m.short}</span>
                    <span
                      style={{
                        padding: '1px 6px',
                        borderRadius: '999px',
                        fontSize: '0.62rem',
                        background: isActive ? '#ffffff' : '#e0f2fe',
                        color: isActive ? '#0284c7' : '#0369a1',
                        fontWeight: 800,
                      }}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Month-only notice for March 2027 (Logica 4.0) */}
            {eventsInMonth.some((e) => e.day === null) && (
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '12px',
                  background: '#e0f2fe',
                  border: '1px solid #7dd3fc',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#0c4a6e',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <Sparkles size={15} color="#0284c7" />
                <span>
                  Semester II Highlight: <strong>Logica 4.0</strong> is scheduled in March 2027 (exact day TBA)
                </span>
              </div>
            )}

            {/* Real Weekday Header */}
            <div className="acm-cal-weekdays">
              {WEEKDAYS.map((dayName) => (
                <div key={dayName} className="acm-cal-weekday">
                  {dayName}
                </div>
              ))}
            </div>

            {/* Real Monthly Calendar Day Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMonth.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="acm-cal-days"
              >
                {calendarCells.map((cell) => {
                  if (cell.type === 'empty') {
                    return <div key={cell.key} className="acm-cal-cell acm-cal-cell--empty" aria-hidden="true" />;
                  }

                  const hasEvent = cell.dayEvents.length > 0;
                  const ev = hasEvent ? cell.dayEvents[0] : null;
                  const isSelected = hasEvent && cell.dayEvents.some((item) => item.id === selectedEvent?.id);

                  return (
                    <button
                      key={cell.key}
                      type="button"
                      disabled={!hasEvent}
                      onClick={() => hasEvent && handleSelectEvent(ev)}
                      className={`acm-cal-cell ${hasEvent ? 'acm-cal-cell--event' : ''} ${isSelected ? 'acm-cal-cell--selected' : ''}`}
                      style={
                        hasEvent
                          ? {
                              borderColor: isSelected ? '#0284c7' : ev.accent,
                              background: isSelected
                                ? 'linear-gradient(155deg, #0f172a, #0369a1)'
                                : 'linear-gradient(155deg, #0f172a, #1e293b)',
                              boxShadow: isSelected
                                ? '0 10px 24px rgba(2, 132, 199, 0.45)'
                                : '0 6px 16px rgba(15, 23, 42, 0.22)',
                              color: '#ffffff',
                            }
                          : undefined
                      }
                      aria-label={hasEvent ? `${cell.day} ${activeMonth.label}: ${ev.title}` : `${cell.day} ${activeMonth.label}`}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        <span
                          className="acm-cal-dayNum"
                          style={{ color: hasEvent ? '#ffffff' : '#334155' }}
                        >
                          {cell.day}
                        </span>
                        {hasEvent && (
                          <span
                            className="acm-cal-pulseDot"
                            style={{ background: ev.accent, boxShadow: `0 0 8px ${ev.accent}` }}
                          />
                        )}
                      </div>

                      {hasEvent && (
                        <div
                          className="acm-cal-eventChip"
                          style={{
                            color: '#ffffff',
                            background: `${ev.accent}33`,
                            border: `1px solid ${ev.accent}`,
                          }}
                          title={ev.title}
                        >
                          {ev.title}
                        </div>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Selected Event Spotlight Bar */}
            {selectedEvent && (
              <div
                style={{
                  padding: '16px 18px',
                  borderRadius: '14px',
                  background: '#0f172a',
                  border: `1px solid ${selectedEvent.accent}88`,
                  color: '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.64rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: selectedEvent.accent }}>
                    {selectedEvent.semester} • {selectedEvent.category}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.74rem', color: '#fff', fontWeight: 700 }}>
                    <Clock size={13} color={selectedEvent.accent} />
                    {selectedEvent.dateLabel}
                  </span>
                </div>
                <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.02rem', fontWeight: 800, color: '#fff' }}>
                  {selectedEvent.title}
                </div>
                <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.82rem', lineHeight: 1.55, margin: 0 }}>
                  {selectedEvent.summary}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#bae6fd', fontSize: '0.74rem' }}>
                  <MapPin size={13} color={selectedEvent.accent} />
                  <span>{selectedEvent.location}</span>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Official Academic Calendar 2026-2027 Schedule (Semester I & Semester II) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Semester I */}
            <div
              className="glass-card"
              style={{
                padding: '22px',
                background: 'rgba(10, 15, 29, 0.78)',
                border: '1px solid rgba(56,189,248,0.22)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.92rem', fontWeight: 800, color: '#38bdf8', letterSpacing: '0.12em', margin: 0 }}>
                  SEMESTER I (2026)
                </h3>
                <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>
                  {sem1Events.length} Events
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {sem1Events.map((ev) => {
                  const isSelected = selectedEvent?.id === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => handleSelectEvent(ev)}
                      style={{
                        all: 'unset',
                        boxSizing: 'border-box',
                        cursor: 'pointer',
                        display: 'grid',
                        gridTemplateColumns: '32px 1fr auto',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        background: isSelected ? '#ffffff' : 'rgba(255,255,255,0.04)',
                        border: isSelected ? '1px solid #ffffff' : '1px solid rgba(255,255,255,0.09)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          background: isSelected ? '#0284c7' : `${ev.accent}22`,
                          color: isSelected ? '#ffffff' : ev.accent,
                          fontFamily: 'Orbitron, sans-serif',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {ev.num}
                      </span>

                      <div style={{ minWidth: 0 }}>
                        <div style={{ color: isSelected ? '#0f172a' : '#fff', fontSize: '0.86rem', fontWeight: 700, lineHeight: 1.3 }}>
                          {ev.title}
                        </div>
                        <div style={{ color: isSelected ? '#475569' : 'rgba(255,255,255,0.55)', fontSize: '0.72rem', marginTop: '2px' }}>
                          {ev.dateLabel} • Month: {ev.monthLabel}
                        </div>
                      </div>

                      <span
                        style={{
                          padding: '4px 9px',
                          borderRadius: '999px',
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          background: isSelected ? '#e0f2fe' : `${ev.accent}1c`,
                          color: isSelected ? '#0369a1' : ev.accent,
                          border: isSelected ? '1px solid #7dd3fc' : `1px solid ${ev.accent}44`,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {ev.dateLabel === 'TBA' ? 'TBA' : ev.monthLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Semester II */}
            <div
              className="glass-card"
              style={{
                padding: '22px',
                background: 'rgba(10, 15, 29, 0.78)',
                border: '1px solid rgba(56,189,248,0.22)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.92rem', fontWeight: 800, color: '#a78bfa', letterSpacing: '0.12em', margin: 0 }}>
                  SEMESTER II (2027)
                </h3>
                <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>
                  {sem2Events.length} Event{sem2Events.length === 1 ? '' : 's'}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {sem2Events.map((ev) => {
                  const isSelected = selectedEvent?.id === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => handleSelectEvent(ev)}
                      style={{
                        all: 'unset',
                        boxSizing: 'border-box',
                        cursor: 'pointer',
                        display: 'grid',
                        gridTemplateColumns: '32px 1fr auto',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        background: isSelected ? '#ffffff' : 'rgba(255,255,255,0.04)',
                        border: isSelected ? '1px solid #ffffff' : '1px solid rgba(255,255,255,0.09)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          background: isSelected ? '#0284c7' : `${ev.accent}22`,
                          color: isSelected ? '#ffffff' : ev.accent,
                          fontFamily: 'Orbitron, sans-serif',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {ev.num}
                      </span>

                      <div style={{ minWidth: 0 }}>
                        <div style={{ color: isSelected ? '#0f172a' : '#fff', fontSize: '0.86rem', fontWeight: 700, lineHeight: 1.3 }}>
                          {ev.title}
                        </div>
                        <div style={{ color: isSelected ? '#475569' : 'rgba(255,255,255,0.55)', fontSize: '0.72rem', marginTop: '2px' }}>
                          {ev.dateLabel} • Month: {ev.monthLabel}
                        </div>
                      </div>

                      <span
                        style={{
                          padding: '4px 9px',
                          borderRadius: '999px',
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          background: isSelected ? '#e0f2fe' : `${ev.accent}1c`,
                          color: isSelected ? '#0369a1' : ev.accent,
                          border: isSelected ? '1px solid #7dd3fc' : `1px solid ${ev.accent}44`,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {ev.monthLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .acm-cal-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr);
          gap: 24px;
          align-items: start;
        }
        .acm-cal-grid > * {
          min-width: 0;
        }
        .acm-cal-navBtn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #0284c7;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .acm-cal-navBtn:hover {
          background: #0284c7;
          border-color: #0284c7;
          color: #ffffff;
        }
        .acm-cal-weekdays {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 8px;
        }
        .acm-cal-weekday {
          text-align: center;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.62rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0284c7;
          padding: 4px 0;
        }
        .acm-cal-days {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 8px;
        }
        .acm-cal-cell {
          min-height: 76px;
          border-radius: 12px;
          padding: 8px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-start;
          text-align: left;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          cursor: default;
        }
        .acm-cal-cell--empty {
          background: transparent;
          border-color: transparent;
          pointer-events: none;
        }
        .acm-cal-cell--event {
          cursor: pointer;
        }
        .acm-cal-cell--event:hover {
          transform: translateY(-2px);
        }
        .acm-cal-dayNum {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.78rem;
          font-weight: 800;
        }
        .acm-cal-pulseDot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          animation: calPulse 1.8s ease-in-out infinite;
        }
        @keyframes calPulse {
          0%, 100% { transform: scale(1); opacity: 0.75; }
          50% { transform: scale(1.35); opacity: 1; }
        }
        .acm-cal-eventChip {
          width: 100%;
          font-size: 0.58rem;
          font-weight: 700;
          line-height: 1.25;
          padding: 3px 5px;
          border-radius: 6px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @media (max-width: 960px) {
          .acm-cal-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .acm-cal-container {
            padding: 0 12px !important;
          }
          .acm-cal-sheet {
            padding: 16px 12px !important;
            border-radius: 16px !important;
            gap: 14px !important;
          }
          .acm-cal-weekdays,
          .acm-cal-days {
            gap: 4px;
          }
          .acm-cal-weekday {
            font-size: 0.54rem;
            letter-spacing: 0.04em;
          }
          .acm-cal-cell {
            min-height: 52px;
            padding: 4px;
            border-radius: 8px;
          }
          .acm-cal-dayNum {
            font-size: 0.68rem;
          }
          .acm-cal-pulseDot {
            width: 5px;
            height: 5px;
          }
          .acm-cal-eventChip {
            font-size: 0.46rem;
            padding: 2px 3px;
            -webkit-line-clamp: 1;
          }
        }
      `}</style>
    </section>
  );
}
