import { Tooltip } from 'antd'
import './index.scss'

export default function AiCard({
  icon,
  name,
  description,
  url,
}: {
  icon: string
  name: string
  description: string
  url: string
}) {
  return (
    <Tooltip placement="bottom" title={description}>
      <div className="ai-card group" onClick={() => window.open(url)}>
        <div className="icon">
          <img src={icon} alt={name} />
        </div>
        <div className="info">
          <div className="name  group-hover:text-red-400">{name}</div>
          <div className="description">{description}</div>
        </div>
      </div>
    </Tooltip>
  )
}
