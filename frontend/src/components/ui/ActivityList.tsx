import type { ActivityItem } from '../../mock/dashboard';
import './ActivityList.css';

interface ActivityListProps {
  items: ActivityItem[];
  title: string;
}

export default function ActivityList({ items, title }: ActivityListProps) {
  return (
    <div className="activity-list">
      <div className="activity-header">
        <h3 className="activity-title">{title}</h3>
        <button className="activity-more">查看全部</button>
      </div>
      <div className="activity-items">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="activity-item"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="activity-avatar">{item.avatar}</div>
            <div className="activity-content">
              <p className="activity-text">
                <strong>{item.user}</strong> {item.action}{' '}
                <span className="activity-target">{item.target}</span>
              </p>
              <span className="activity-time">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
