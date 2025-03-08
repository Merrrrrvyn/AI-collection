import AiCard from '@/components/AiCard'
import './index.scss'
// 引入assets/data.json
import DATA from '@/assets/data.json'
import {
  AppstoreFilled,
  CheckCircleFilled,
  CodeFilled,
  CodeSandboxCircleFilled,
  DashboardFilled,
  DropboxCircleFilled,
  FireFilled,
  HighlightFilled,
  PictureFilled,
  QuestionCircleFilled,
  RocketFilled,
  SecurityScanFilled,
  SoundFilled,
  SwitcherFilled,
  ToolFilled,
  TrophyFilled,
  VideoCameraFilled,
  WechatFilled,
  ZhihuCircleFilled,
} from '@ant-design/icons'
import React, { useEffect } from 'react'

type CategoryKey = keyof typeof iconMap

interface AiItem {
  category: CategoryKey
  ai_list: {
    icon: string
    name: string
    desc: string
    link: string
  }[]
}

const iconMap = {
  热门工具: FireFilled,
  AI工具集: AppstoreFilled,
  AI写作工具: HighlightFilled,
  AI图像工具: PictureFilled,
  AI视频工具: VideoCameraFilled,
  AI办公工具: ToolFilled,
  AI设计工具: DashboardFilled,
  AI对话聊天: WechatFilled,
  AI编程工具: CodeFilled,
  AI搜索引擎: SecurityScanFilled,
  AI音频工具: SoundFilled,
  AI开发平台: CodeSandboxCircleFilled,
  AI训练模型: DropboxCircleFilled,
  AI内容检测: CheckCircleFilled,
  AI语言翻译: SwitcherFilled,
  AI法律助手: ZhihuCircleFilled,
  AI提示指令: QuestionCircleFilled,
  AI模型评测: RocketFilled,
  AI学习网站: TrophyFilled,
  常用AI图像工具: PictureFilled,
  AI图片插画生成: PictureFilled,
  AI图片背景移除: PictureFilled,
  AI图片无损放大: PictureFilled,
  AI图片优化修复: PictureFilled,
  AI图片物体抹除: PictureFilled,
  AI商品图生成: PictureFilled,
  'AI 3D模型生成': PictureFilled,
  AI幻灯片和演示: ToolFilled,
  AI表格数据处理: ToolFilled,
  AI文档工具: ToolFilled,
  AI思维导图: ToolFilled,
  AI会议工具: ToolFilled,
  AI效率提升: ToolFilled,
} as const

export default function AiList() {
  useEffect(() => {
    console.log(DATA.length)
  }, [])

  return (
    <div className="ai-list">
      {(DATA as AiItem[]).map((item) => (
        <div id={item.category} className="category" key={item.category}>
          <div className="title">
            {React.createElement(iconMap[item.category])}
            <span className="ml-1">{item.category}</span>
          </div>
          <div className="list">
            {item.ai_list.map((ai) => (
              <div className="card" key={ai.name}>
                <AiCard icon={ai.icon} name={ai.name} description={ai.desc} url={ai.link} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
