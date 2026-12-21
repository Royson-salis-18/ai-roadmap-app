import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function Calendar({ tasks, onDateClick }) {
  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      events={tasks.map(t => ({
        title: t.title,
        date: t.date,
        color: t.status==="done"?"#22c55e":"#e5e7eb"
      }))}
      dateClick={info => onDateClick(info.dateStr)}
    />
  );
}
