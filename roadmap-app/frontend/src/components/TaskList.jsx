export default function TaskList({ list, onToggle }) {
  return (
    <ul className="divide-y">
      {list.map(t => (
        <li key={t.id} className="flex items-center py-2">
          <input
            type="checkbox"
            checked={t.status==="done"}
            onChange={() => onToggle(t.id)}
          />
          <span className={`ml-3 ${t.status==="done"?"line-through text-gray-400":""}`}>
            {t.title}
          </span>
        </li>
      ))}
    </ul>
  );
}
