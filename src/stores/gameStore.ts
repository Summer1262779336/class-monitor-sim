import { create } from 'zustand';
import { GameSave, GameEvent } from '../types';
import { QuarterEvent, QuarterEventOption } from '../types/events';
import { supabase } from '../lib/supabase';
import { getGameTime } from '../utils/timeUtils';
import { PROMOTION_REQUIREMENTS } from '../utils/constants';

// Mock events data (In a real app, this would come from a DB or separate config)
const MOCK_EVENTS: QuarterEvent[] = [
    {
        id: 'evt_001',
        sender: "纪律委员",
        role: "班级纪律负责人",
        avatar: "👮‍♂️",
        message: "同学，自习课上后排那几个男生一直在讲话，吵得大家都没法学习，我去说他们也不听，怎么办呀？",
        options: [
            {
                text: "我去把名字记下来，交给班主任处理。",
                tag: "铁面无私",
                tagColor: "red",
                effects: { trust: 5, support: -5, responsibility: 5 },
                reply: "好的同学！就该这样，不然他们太嚣张了。我现在就去拿本子记名字！"
            },
            {
                text: "我去跟他们聊聊，让他们小声点，给个面子。",
                tag: "以德服人",
                tagColor: "blue",
                effects: { support: 3, energy: -5, communicate_ability: 5 },
                reply: "行吧，希望能有用。你出马应该能镇得住他们。"
            },
            {
                text: "睁一只眼闭一只眼吧，快下课了，别把关系搞僵。",
                tag: "和稀泥",
                tagColor: "orange",
                effects: { support: 2, trust: -3, responsibility: -2 },
                reply: "哎...好吧。那我也不管了，反正我也管不动。"
            }
        ]
    },
    {
        id: 'evt_002',
        sender: "班主任",
        role: "班级管理者",
        avatar: "👩‍🏫",
        message: "下周一学校要搞大扫除，我们班负责操场那块区域，任务挺重的。你安排一下人员，务必打扫干净。",
        options: [
            {
                text: "放心吧老师，我亲自带队，保证完成任务！",
                tag: "身先士卒",
                tagColor: "blue",
                effects: { energy: -15, trust: 5, responsibility: 5, organize_ability: 2 },
                reply: "很好！我就欣赏你这种负责任的态度。辛苦了！"
            },
            {
                text: "我把任务分配给各个小组长，让他们负责。",
                tag: "统筹安排",
                tagColor: "orange",
                effects: { organize_ability: 5, support: -2 },
                reply: "也行，你要盯紧点，别到时候出了岔子。锻炼一下你的组织能力也好。"
            },
            {
                text: "能不能跟学校申请换个地方？操场太难扫了...",
                tag: "讨价还价",
                tagColor: "red",
                effects: { trust: -5, energy: 5, responsibility: -5 },
                reply: "这是学校的安排，怎么能说换就换？这点困难都克服不了吗？我很失望。"
            }
        ]
    },
    {
        id: 'evt_003',
        sender: "学渣 小明",
        role: "班级同学",
        avatar: "🎒",
        message: "老铁！昨晚数学作业太难了，借我抄一下呗？反正老师也不细看，求求你了！",
        options: [
            {
                text: "不行！抄作业是害了你，自己做，不会我教你。",
                tag: "原则问题",
                tagColor: "blue",
                effects: { energy: -10, support: 2, trust: 2, responsibility: 5 },
                reply: "切，不借就不借嘛，还上纲上线的... 算了，我自己瞎写吧。"
            },
            {
                text: "拿去吧，下不为例啊，别被老师发现了。",
                tag: "讲义气",
                tagColor: "orange",
                effects: { support: 5, trust: -5, score: -2, responsibility: -5 },
                reply: "哇！你太够意思了！放心，我肯定改几个错题，绝不连累你！"
            },
            {
                text: "告诉老师你想抄作业！",
                tag: "打小报告",
                tagColor: "red",
                effects: { trust: 3, support: -10, responsibility: 2 },
                reply: "你...！你也太狠了吧！行，我记住你了！"
            }
        ]
    },
    {
        id: 'evt_004',
        sender: "体育委员",
        role: "班级体委",
        avatar: "🏃",
        message: "3000米长跑根本没人报，老班说了，没人报就抽签。大家都在抱怨，这锅我背不动了啊！",
        options: [
            {
                text: "我来报！我不入地狱谁入地狱！",
                tag: "挺身而出",
                tagColor: "red",
                effects: { energy: -20, support: 10, trust: 5, responsibility: 5 },
                reply: "班长威武！太感动了，我一定带全班给你加油！"
            },
            {
                text: "按规矩办事，强制抽签。",
                tag: "公事公办",
                tagColor: "blue",
                effects: { support: -10, organize_ability: 5 },
                reply: "好吧...看来只能这样了，估计抽到的人会恨死我。"
            },
            {
                text: "动员大家，谁报我请谁喝奶茶！",
                tag: "物质激励",
                tagColor: "orange",
                effects: { score: -2, support: 5, organize_ability: 3 },
                reply: "好主意！重赏之下必有勇夫，我再去试试！"
            }
        ]
    },
    {
        id: 'evt_005',
        sender: "同桌",
        role: "吃瓜群众",
        avatar: "👀",
        message: "喂，我在小红课桌里发现这封信，粉红色的...好像是隔壁班那个谁写的...我们要不要拆开看看？",
        options: [
            {
                text: "绝对不行，放回去。这是隐私，别乱动。",
                tag: "尊重隐私",
                tagColor: "blue",
                effects: { trust: 2, responsibility: 5, support: 2 },
                reply: "呃...好吧，你是班长你说了算。真没劲。"
            },
            {
                text: "看一眼嘛，又不会少块肉。",
                tag: "八卦之心",
                tagColor: "orange",
                effects: { support: 5, trust: -5, responsibility: -5 },
                reply: "嘿嘿，我就知道你也好奇！来来来..."
            },
            {
                text: "没收！交给班主任处理。",
                tag: "上纲上线",
                tagColor: "red",
                effects: { trust: 10, support: -15 },
                reply: "啊？这...这也太狠了吧？小红会恨死你的！"
            }
        ]
    },
    {
        id: 'evt_006',
        sender: "生活委员",
        role: "后勤总管",
        avatar: "🍱",
        message: "大家都在骂今天的午饭难吃，还有虫子！几个男生要去校长室闹事，你快去劝劝！",
        options: [
            {
                text: "带头去校长室反映！民以食为天，不能忍！",
                tag: "带头冲锋",
                tagColor: "red",
                effects: { support: 10, trust: -10, responsibility: 5 },
                reply: "好！有班长带头我们就放心了，走！"
            },
            {
                text: "劝大家冷静，写书面建议，我负责递交。",
                tag: "理性维权",
                tagColor: "blue",
                effects: { organize_ability: 5, communicate_ability: 5, trust: 2 },
                reply: "还是班长想得周到，闹事确实容易被处分，听你的。"
            },
            {
                text: "别管闲事，忍忍吃泡面吧。",
                tag: "明哲保身",
                tagColor: "orange",
                effects: { energy: 5, support: -5, responsibility: -5 },
                reply: "哎...你也这么说。看来只能自认倒霉了。"
            }
        ]
    },
    {
        id: 'evt_007',
        sender: "生活委员",
        role: "小迷糊",
        avatar: "😨",
        message: "完了完了，班费好像少了50块钱！是不是我弄丢了...怎么办啊？老师知道会骂死我的！",
        options: [
            {
                text: "我帮你补上，别声张。下次小心点。",
                tag: "仗义疏财",
                tagColor: "blue",
                effects: { score: -5, support: 5, trust: 2 }, // score acts as money here loosely
                reply: "呜呜呜，班长你太好了！我发誓以后一定数三遍！"
            },
            {
                text: "彻查！搜查全班书包，必须抓出小偷！",
                tag: "雷霆手段",
                tagColor: "red",
                effects: { trust: -5, support: -20, organize_ability: 5 },
                reply: "这...动静会不会太大了？大家会很有意见的..."
            },
            {
                text: "向老师汇报，这不是小事。",
                tag: "按章办事",
                tagColor: "orange",
                effects: { trust: 5, support: -5 },
                reply: "好吧...我去自首。死就死吧。"
            }
        ]
    },
    {
        id: 'evt_008',
        sender: "新同学",
        role: "转校生",
        avatar: "🙋",
        message: "那个...班长，我刚来，不知道下节课要去哪个教室，也没人理我...",
        options: [
            {
                text: "跟我来，我带你去，顺便介绍几个朋友给你认识。",
                tag: "热情助人",
                tagColor: "blue",
                effects: { energy: -5, support: 5, communicate_ability: 5 },
                reply: "谢谢你！你人真好，我有救了！"
            },
            {
                text: "出门左转上楼，第三个教室就是。",
                tag: "公事公办",
                tagColor: "orange",
                effects: { energy: 2 },
                reply: "哦...好的，谢谢。"
            },
            {
                text: "找别人问吧，我正忙着呢。",
                tag: "冷漠拒绝",
                tagColor: "red",
                effects: { support: -5, communicate_ability: -5 },
                reply: "对不起...打扰了。"
            }
        ]
    },
    {
        id: 'evt_009',
        sender: "团支书",
        role: "活动策划",
        avatar: "🎉",
        message: "明天是班主任生日，我们要不要给个惊喜？比如全班唱生日歌？",
        options: [
            {
                text: "搞！买个蛋糕，大办一场！气氛搞起来！",
                tag: "大操大办",
                tagColor: "red",
                effects: { score: -5, support: 10, trust: 10 },
                reply: "太棒了！我就知道你会支持，我去收钱买蛋糕！"
            },
            {
                text: "上课喊“老师生日快乐”就行，简单温馨。",
                tag: "低调祝福",
                tagColor: "blue",
                effects: { organize_ability: 2, trust: 5 },
                reply: "也是，老师不喜欢太铺张，心意到了就行。"
            },
            {
                text: "别搞这些虚的，好好学习就是最好的礼物。",
                tag: "直男发言",
                tagColor: "orange",
                effects: { score: 5, support: -10, trust: 2 },
                reply: "呃...虽然你说得对，但你也太无趣了吧。"
            }
        ]
    },
    {
        id: 'evt_010',
        sender: "张三",
        role: "捣蛋鬼",
        avatar: "📱",
        message: "班长，我手机被没收了，在办公室抽屉里。你帮我拿回来吧，求你了，晚上要打团战！",
        options: [
            {
                text: "滚，好好反省。想都别想。",
                tag: "严词拒绝",
                tagColor: "blue",
                effects: { responsibility: 5, support: -5 },
                reply: "切，不帮拉倒，我自己想办法！"
            },
            {
                text: "我去帮你就情求求看，不保证成功。",
                tag: "尝试沟通",
                tagColor: "orange",
                effects: { communicate_ability: 5, energy: -5 },
                reply: "够兄弟！只要你开口，老师肯定给面子！"
            },
            {
                text: "偷偷帮你拿... 下不为例啊！",
                tag: "铤而走险",
                tagColor: "red",
                effects: { trust: -20, support: 10, responsibility: -10 },
                reply: "卧槽，你太猛了！以后你就是我大哥！"
            }
        ]
    },
    {
        id: 'evt_011',
        sender: "学习委员",
        role: "学霸",
        avatar: "📚",
        message: "最近有人传谣说小丽和隔壁班男生...小丽都在哭了，这影响太坏了。",
        options: [
            {
                text: "开班会澄清，严禁传谣。流言止于智者。",
                tag: "正面硬刚",
                tagColor: "blue",
                effects: { organize_ability: 5, responsibility: 5, trust: 5 },
                reply: "支持！必须刹住这股歪风邪气。"
            },
            {
                text: "私下安慰小丽，别理他们。",
                tag: "温柔安抚",
                tagColor: "orange",
                effects: { communicate_ability: 5, support: 5 },
                reply: "嗯，我去买点零食哄哄她。"
            },
            {
                text: "谁传的？我去揍他！",
                tag: "以暴制暴",
                tagColor: "red",
                effects: { energy: -10, support: 5, trust: -10 },
                reply: "别别别，班长你冷静点，打架要处分的！"
            }
        ]
    },
    {
        id: 'evt_012',
        sender: "宣传委员",
        role: "美术生",
        avatar: "🎨",
        message: "这期黑板报明天要检查了，但我还没画完，大家都不肯留下来帮忙...",
        options: [
            {
                text: "我来帮你画！我画画还凑合。",
                tag: "亲力亲为",
                tagColor: "blue",
                effects: { energy: -15, support: 5, responsibility: 5 },
                reply: "呜呜呜，救星！今晚请你吃烤肠！"
            },
            {
                text: "强制指派几个人留下，这是班级任务。",
                tag: "行政命令",
                tagColor: "red",
                effects: { organize_ability: 5, support: -5 },
                reply: "好吧，希望能叫得动他们。"
            },
            {
                text: "随便画两笔交差算了，差不多就行。",
                tag: "敷衍了事",
                tagColor: "orange",
                effects: { score: -2, responsibility: -5 },
                reply: "哎，也只能这样了，希望别扣分太狠。"
            }
        ]
    },
    {
        id: 'evt_013',
        sender: "同桌",
        role: "哨兵",
        avatar: "😴",
        message: "(戳你) 喂，后面小胖睡着了，呼噜声好大！老师快看在这个方向了！",
        options: [
            {
                text: "赶紧把他叫醒！快醒醒！",
                tag: "紧急救援",
                tagColor: "blue",
                effects: { support: 2, responsibility: 2 },
                reply: "(小胖惊醒) 啊？下课了吗？...吓死我了。"
            },
            {
                text: "假装掉笔，弄出动静掩护。",
                tag: "机智掩护",
                tagColor: "orange",
                effects: { communicate_ability: 5, support: 5 },
                reply: "班长反应真快！牛逼！"
            },
            {
                text: "不管他，让他被抓。自作孽不可活。",
                tag: "冷眼旁观",
                tagColor: "red",
                effects: { trust: 2, support: -5 },
                reply: "(老师发现了小胖，扔了一根粉笔头) 啪！"
            }
        ]
    },
    {
        id: 'evt_014',
        sender: "内心独白",
        role: "观察者",
        avatar: "👁️",
        message: "考试中，你发现前排的好朋友在偷偷看小抄...",
        options: [
            {
                text: "咳嗽提醒他收起来。咳咳！",
                tag: "善意提醒",
                tagColor: "orange",
                effects: { support: 5, trust: -2 },
                reply: "(朋友哆嗦了一下，赶紧把小抄收了起来)"
            },
            {
                text: "举手举报！老师，有人作弊！",
                tag: "大义灭亲",
                tagColor: "red",
                effects: { trust: 10, support: -20, responsibility: 5 },
                reply: "(全班震惊地看着你，朋友投来绝望的眼神)"
            },
            {
                text: "装作没看见，我只管自己。",
                tag: "独善其身",
                tagColor: "blue",
                effects: { score: 2, responsibility: -5 },
                reply: "(你继续低头答题，不管风云变幻)"
            }
        ]
    },
    {
        id: 'evt_015',
        sender: "学生会干部",
        role: "检查员",
        avatar: "📋",
        message: "你们班今天有5个人没穿校服，按规定要扣量化分了。你看怎么办？",
        options: [
            {
                text: "求情：通融一下吧，大哥，下次一定改。",
                tag: "拉关系",
                tagColor: "orange",
                effects: { communicate_ability: 10, energy: -5 },
                reply: "行吧，看在你面子上，这次记个警告，下不为例。"
            },
            {
                text: "认罚：是我们没做好，扣吧。",
                tag: "诚恳认错",
                tagColor: "blue",
                effects: { responsibility: 5, score: -2 },
                reply: "态度不错。扣5分，回去整顿一下。"
            },
            {
                text: "甩锅：他们自己不穿，扣个人的分，别扣班级的。",
                tag: "丢车保帅",
                tagColor: "red",
                effects: { support: -10, trust: 2 },
                reply: "规定就是规定，集体扣分。不过我会备注一下。"
            }
        ]
    },
    {
        id: 'evt_016',
        sender: "死党",
        role: "狐朋狗友",
        avatar: "🎮",
        message: "今晚晚自习老师不在，咱们溜出去上网吧？听说新出了个游戏特好玩！",
        options: [
            {
                text: "去！放松一下！走起！",
                tag: "堕落",
                tagColor: "red",
                effects: { energy: 10, score: -10, trust: -10, responsibility: -10 },
                reply: "这就对了嘛！今晚通宵！"
            },
            {
                text: "不去，我要学习。你们去吧，我掩护。",
                tag: "纵容",
                tagColor: "orange",
                effects: { score: 5, support: -5 }, // support down because you're boring? Or maybe up? "support -5" as in "not joining in"? Let's say support +5 from friends but trust -5. Actually "I cover" implies support +5.
                reply: "真没劲...行吧，老师来了发短信啊。"
            },
            {
                text: "你们也不许去，给我坐好。谁敢走我记谁名字。",
                tag: "严格管理",
                tagColor: "blue",
                effects: { organize_ability: 5, support: -10, responsibility: 5 },
                reply: "靠，拿着鸡毛当令箭... 不去就不去。"
            }
        ]
    },
    {
        id: 'evt_017',
        sender: "李四",
        role: "冒失鬼",
        avatar: "⚽",
        message: "刚才踢球不小心把玻璃踢碎了...班长，你能不能说是风吹的？我怕赔钱挨骂。",
        options: [
            {
                text: "实话实说，勇于承担。是男人就承认。",
                tag: "正直",
                tagColor: "blue",
                effects: { responsibility: 5, support: -5 },
                reply: "哎...好吧，我去办公室自首。"
            },
            {
                text: "帮他隐瞒：可能是风吹的吧...这风真大。",
                tag: "包庇",
                tagColor: "orange",
                effects: { support: 5, trust: -10 },
                reply: "谢了班长！以后有事说话！"
            },
            {
                text: "用班费偷偷修好。嘘，我搞定。",
                tag: "暗箱操作",
                tagColor: "red",
                effects: { score: -5, support: 10 },
                reply: "班长万岁！你简直是我的再生父母！"
            }
        ]
    },
    {
        id: 'evt_018',
        sender: "文艺委员",
        role: "艺术家",
        avatar: "🎵",
        message: "大家排练都无精打采的，这样下去班歌比赛肯定倒数第一。怎么办啊？",
        options: [
            {
                text: "激情演讲动员大家！为了班级的荣誉！",
                tag: "精神激励",
                tagColor: "blue",
                effects: { communicate_ability: 10, energy: -5 },
                reply: "大家好像被你点燃了！声音大了很多！"
            },
            {
                text: "买点零食慰劳大家。吃饱了再唱！",
                tag: "物质激励",
                tagColor: "orange",
                effects: { score: -5, support: 10 },
                reply: "有吃的早说嘛！来来来，大家提起劲来！"
            },
            {
                text: "爱唱不唱，倒数就倒数。摆烂了。",
                tag: "放弃治疗",
                tagColor: "red",
                effects: { responsibility: -10, energy: 5 },
                reply: "既然班长都这么说了...那解散吧。"
            }
        ]
    },
    {
        id: 'evt_019',
        sender: "卫生委员",
        role: "洁癖",
        avatar: "🧹",
        message: "大扫除在清洁柜后面发现一堆漫画书，不知道是谁藏的。",
        options: [
            {
                text: "没收，交给老师。违禁品充公。",
                tag: "公事公办",
                tagColor: "blue",
                effects: { trust: 5, support: -10 },
                reply: "好吧，虽然有点可惜..."
            },
            {
                text: "放在班级图书角共享。独乐乐不如众乐乐。",
                tag: "资源利用",
                tagColor: "orange",
                effects: { support: 10, trust: -5 },
                reply: "哇，这几本可是绝版！大家会爱死你的！"
            },
            {
                text: "自己偷偷看。真好看...",
                tag: "监守自盗",
                tagColor: "red",
                effects: { energy: 5, responsibility: -5 },
                reply: "(你津津有味地看了起来，忘了大扫除)"
            }
        ]
    },
    {
        id: 'evt_020',
        sender: "数学老师",
        role: "学科老师",
        avatar: "📐",
        message: "体育老师生病了，这节课上数学。大家把书拿出来，做卷子。",
        options: [
            {
                text: "代表全班抗议！我们要上体育课！",
                tag: "据理力争",
                tagColor: "red",
                effects: { support: 15, trust: -10 },
                reply: "胡闹！快坐回去！(虽然被骂了，但同学们视你为英雄)"
            },
            {
                text: "默默拿出卷子。学吧学吧。",
                tag: "顺从",
                tagColor: "blue",
                effects: { score: 5, support: -5 },
                reply: "这就对了，高三了每一分钟都很宝贵。"
            },
            {
                text: "跟老师商量：上一半玩一半？折中方案。",
                tag: "谈判",
                tagColor: "orange",
                effects: { communicate_ability: 10, support: 5 },
                reply: "行吧，那就讲半节课，剩下半节课自习。"
            }
        ]
    }
];

interface GameState {
  currentGame: GameSave | null;
  isLoading: boolean;
  error: string | null;
  currentEvent: GameEvent | null;
  
  // Actions
  setCurrentGame: (game: GameSave | null) => void;
  updateStats: (stats: Partial<GameSave>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  triggerEvent: (event: GameEvent) => void;
  clearEvent: () => void;
  saveToCloud: () => Promise<void>;
  loadGame: (userId: string) => Promise<boolean>;
  advanceQuarter: () => void;
  
  // New actions for quarter decisions
  showQuarterDecision: boolean;
  pendingEvents: QuarterEvent[];
  eventHistory: { event: QuarterEvent, choice: QuarterEventOption }[];
  gameOverReason: string | null;
  isGameOver: boolean;
  completedTasks: string[]; // Track task IDs completed in current quarter
  
  // Promotion
  isPromotion: boolean;
  promotionPosition: string | null;

  setShowQuarterDecision: (show: boolean) => void;
  handleQuarterDecision: (option: QuarterEventOption) => void;
  actionPoints: number;
  decrementActionPoints: (taskId?: string) => boolean; // Optional taskId to track
  restartGame: () => void;
  clearPromotion: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentGame: null,
  isLoading: false,
  error: null,
  currentEvent: null,
  showQuarterDecision: false,
  pendingEvents: [],
  eventHistory: [],
  actionPoints: 3,
  gameOverReason: null,
  isGameOver: false,
  completedTasks: [],
  
  isPromotion: false,
  promotionPosition: null,

  setCurrentGame: (game) => set({ currentGame: game }),
  
  updateStats: (stats) => set((state) => {
    if (!state.currentGame) return {};
    
    const newStats = { ...state.currentGame, ...stats };
    let isGameOver = false;
    let gameOverReason = null;

    if (newStats.energy <= 0) {
        isGameOver = true;
        gameOverReason = "精力耗尽！你因为过度劳累病倒了，不得不休学治疗。";
    } else if (newStats.score <= 60) {
        isGameOver = true;
        gameOverReason = "学业荒废！因为成绩太差（低于60分），你被家长勒令退出班委竞选，专心补课。";
    } else if (newStats.support <= 30) {
        isGameOver = true;
        gameOverReason = "众叛亲离！因为支持率过低（低于30%），你被同学们联名弹劾，失去了竞选资格。";
    }

    return {
        currentGame: newStats,
        isGameOver,
        gameOverReason
    };
  }),

  setShowQuarterDecision: (show) => set({ showQuarterDecision: show }),

  handleQuarterDecision: (option) => set((state) => {
    if (!state.currentGame) return {};

    // Apply effects
    const newStats = { ...state.currentGame };
    let isGameOver = false;
    let gameOverReason = null;

    if (option.effects) {
        Object.entries(option.effects).forEach(([key, value]) => {
            if (typeof value === 'number') {
                const currentVal = (newStats as any)[key] || 0;
                (newStats as any)[key] = Math.min(100, currentVal + value);
            }
        });
    }

    // Check Game Over in Events too
    if (newStats.energy <= 0) {
        isGameOver = true;
        gameOverReason = "精力耗尽！你因为过度劳累病倒了，不得不休学治疗。";
    } else if (newStats.score <= 60) {
        isGameOver = true;
        gameOverReason = "学业荒废！因为成绩太差（低于60分），你被家长勒令退出班委竞选，专心补课。";
    } else if (newStats.support <= 30) {
        isGameOver = true;
        gameOverReason = "众叛亲离！因为支持率过低（低于30%），你被同学们联名弹劾，失去了竞选资格。";
    }

    // Record history
    const currentEvent = state.pendingEvents[0];
    const newHistory = currentEvent ? [...state.eventHistory, { event: currentEvent, choice: option }] : state.eventHistory;

    // Remove the handled event (always remove the first one)
    const newPendingEvents = state.pendingEvents.slice(1);
    
    return {
        showQuarterDecision: newPendingEvents.length > 0, 
        pendingEvents: newPendingEvents,
        eventHistory: newHistory,
        currentGame: newStats,
        isGameOver,
        gameOverReason
    };
  }),

  advanceQuarter: () => set((state) => {
    if (!state.currentGame) return {};
    
    // We increment the game_quarter index, which now represents a month in the semester sequence
    const newQuarter = state.currentGame.game_quarter + 1;
    const gameTime = getGameTime(newQuarter);
    
    // Recovery Logic: REMOVED as per request
    // const energyRecovery = 50; 
    
    // Generate 3 random events for the new month
    const newEvents = [...MOCK_EVENTS].sort(() => 0.5 - Math.random()).slice(0, 3);
    
    // Promotion Logic
    let isPromotion = false;
    let promotionPosition = null;
    let newPosition = state.currentGame.current_position;

    const currentStats = state.currentGame;
    
    // Check all requirements
    for (const req of PROMOTION_REQUIREMENTS) {
        // Skip if already at this level or higher (simple string check for now, ideally needs rank order)
        // For simplicity, we just check if we qualify for a "better" position than current.
        // Assuming the list is ordered from lowest to highest rank.
        
        // Find current rank index
        const currentRankIndex = PROMOTION_REQUIREMENTS.findIndex(r => r.position === currentStats.current_position);
        const targetRankIndex = PROMOTION_REQUIREMENTS.findIndex(r => r.position === req.position);
        
        // Only promote to the immediate next level (or handle skipping levels if desired, but immediate next is safer)
        if (targetRankIndex === currentRankIndex + 1) {
             const meetsSupport = currentStats.support >= req.support;
             const meetsTrust = currentStats.trust >= req.trust;
             const meetsOrganize = !req.organize_ability || currentStats.organize_ability >= req.organize_ability;
             const meetsCommunicate = !req.communicate_ability || currentStats.communicate_ability >= req.communicate_ability;
             const meetsResponsibility = !req.responsibility || currentStats.responsibility >= req.responsibility;
             const meetsScore = !req.score || currentStats.score >= req.score;
             
             if (meetsSupport && meetsTrust && meetsOrganize && meetsCommunicate && meetsResponsibility && meetsScore) {
                 isPromotion = true;
                 promotionPosition = req.position;
                 newPosition = req.position;
                 break; // Promote to the next level then stop
             }
        } else if (currentStats.current_position === '普通成员' && req.position === '副组级') {
             // Initial promotion logic
             const meetsSupport = currentStats.support >= req.support;
             const meetsTrust = currentStats.trust >= req.trust;
             if (meetsSupport && meetsTrust) { // Simplified check for first level
                 isPromotion = true;
                 promotionPosition = req.position;
                 newPosition = req.position;
                 break;
             }
        }
    }
    
    return {
        pendingEvents: newEvents,
        eventHistory: [], 
        actionPoints: 3, 
        completedTasks: [], // Reset completed tasks for new month
        isPromotion,
        promotionPosition,
        currentGame: {
            ...state.currentGame,
            game_quarter: newQuarter,
            current_position: newPosition,
            // energy: Math.min(100, state.currentGame.energy + energyRecovery) // No auto recovery
        }
    };
  }),

  decrementActionPoints: (taskId?: string) => {
      const state = get();
      if (state.actionPoints > 0) {
          const newCompleted = taskId ? [...state.completedTasks, taskId] : state.completedTasks;
          set({ 
              actionPoints: state.actionPoints - 1,
              completedTasks: newCompleted
          });
          return true;
      }
      return false;
  },
  
  clearPromotion: () => set({ isPromotion: false, promotionPosition: null }),
  
  restartGame: () => set({
      currentGame: null, // Will trigger useEffect to reset
      isGameOver: false,
      gameOverReason: null,
      pendingEvents: [],
      eventHistory: [],
      actionPoints: 3,
      completedTasks: [],
      isPromotion: false,
      promotionPosition: null
  }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  triggerEvent: (event) => set({ currentEvent: event }),
  
  clearEvent: () => set({ currentEvent: null }),

  saveToCloud: async () => {
    const { currentGame } = get();
    if (!currentGame) return;

    set({ isLoading: true });
    try {
      // Upsert game save
      const saveData = {
        ...currentGame,
        updated_at: new Date().toISOString()
      };
      
      // If it's a mock ID, remove it to let DB generate one
      if (saveData.id === 'mock-id') {
         console.warn('Saving mock data to cloud might fail if not authenticated');
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
         delete (saveData as any).id; 
      }

      const { data, error } = await supabase
        .from('game_saves')
        .upsert(saveData)
        .select()
        .single();

      if (error) throw error;
      
      if (data) {
        set({ currentGame: data as GameSave });
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        set({ error: err.message });
      } else {
        set({ error: 'An unknown error occurred' });
      }
    } finally {
      set({ isLoading: false });
    }
  },

  loadGame: async (userId: string) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase
        .from('game_saves')
        .select('*')
        .eq('player_id', userId)
        .order('updated_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 is no rows found
      
      if (data) {
        set({ currentGame: data as GameSave });
        return true;
      }
      return false;
    } catch (err: unknown) {
      if (err instanceof Error) {
        set({ error: err.message });
      } else {
        set({ error: 'An unknown error occurred' });
      }
      return false;
    } finally {
      set({ isLoading: false });
    }
  }
}));
