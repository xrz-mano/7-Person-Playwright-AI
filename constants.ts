import { Users, Drama, Smile, Skull, Briefcase, Zap, Clock, BookOpen } from 'lucide-react';

export const GENRES = [
  { id: 'comedy', label: '爆笑喜剧', icon: Smile, desc: '轻松幽默，让人捧腹大笑' },
  { id: 'drama', label: '现实剧情', icon: Drama, desc: '反映生活，引人深思' },
  { id: 'suspense', label: '悬疑推理', icon: BookOpen, desc: '剧情反转，扣人心弦' },
  { id: 'fantasy', label: '古装/奇幻', icon: Zap, desc: '天马行空，创意无限' },
  { id: 'workplace', label: '职场风云', icon: Briefcase, desc: '办公室里的爱恨情仇' },
  { id: 'tragedy', label: '感人悲剧', icon: Skull, desc: '催人泪下，情感真挚' },
];

export const TONES = [
  { id: 'witty', label: '机智幽默' },
  { id: 'serious', label: '严肃深刻' },
  { id: 'absurd', label: '荒诞无厘头' },
  { id: 'warm', label: '温馨治愈' },
  { id: 'satirical', label: '讽刺批判' },
];

export const DURATIONS = [
  { id: 'short', label: '短小精悍 (5-8分钟)' },
  { id: 'medium', label: '标准时长 (10-15分钟)' },
  { id: 'long', label: '深度演绎 (20+分钟)' },
];
