import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';

interface GameRulesProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GameRules({ isOpen, onClose }: GameRulesProps) {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-4 md:p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title
                  as="h3"
                  className="text-xl md:text-2xl font-bold leading-6 text-gray-900 mb-3 md:mb-4 text-center text-primary-600"
                >
                  🏫 班干部晋升指南
                </Dialog.Title>
                
                <div className="mt-2 max-h-[70vh] overflow-y-auto pr-2 space-y-6">
                  {/* 1. 核心目标 */}
                  <section>
                    <h4 className="text-lg font-bold text-gray-800 mb-2 border-b pb-1">🏆 核心目标</h4>
                    <p className="text-sm text-gray-600">
                      你的目标是从一名普通同学，通过不断的努力和晋升，最终成为<span className="font-bold text-primary-600">正班级（班长）</span>。
                    </p>
                  </section>

                  {/* 2. 关键资源 */}
                  <section>
                    <h4 className="text-lg font-bold text-gray-800 mb-2 border-b pb-1">🔑 关键资源</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li><span className="font-bold">📚 学业成绩 (Score)</span>: 晋升的基础门槛，太低会被老师谈话。</li>
                      <li><span className="font-bold">💡 精力值 (Energy)</span>: 行动的燃料，归零会导致生病。</li>
                      <li><span className="font-bold">😊 同学支持度 (Support)</span>: 群众基础，影响投票和活动成功率。</li>
                      <li><span className="font-bold">👨‍🏫 班主任信任度 (Trust)</span>: 决定你能否获得任命。</li>
                      <li><span className="font-bold">⚙️ 能力值 (Ability)</span>: 组织力、沟通力、责任感，影响任务效果。</li>
                      <li><span className="font-bold">📊 任务积分 (Points)</span>: 晋升的硬通货，通过完成任务获得。</li>
                    </ul>
                  </section>

                  {/* 2.5 职级对应岗位 */}
                  <section>
                    <h4 className="text-lg font-bold text-gray-800 mb-2 border-b pb-1">👔 职级与岗位对照</h4>
                    <p className="text-sm text-gray-600 mb-3">
                        游戏中的“职级”对应现实班级中的具体岗位。你的每一次晋升，都意味着解锁了更高级别的职位选择权。
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="border rounded-lg p-3 bg-orange-50 border-orange-200">
                            <div className="font-bold text-orange-800 mb-1">👑 正班级</div>
                            <div className="text-gray-700">班长</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-yellow-50 border-yellow-200">
                            <div className="font-bold text-yellow-800 mb-1">⭐ 副班级</div>
                            <div className="text-gray-700">副班长</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-blue-50 border-blue-200">
                            <div className="font-bold text-blue-800 mb-1">🥇 正委级</div>
                            <div className="text-gray-700">学习委员、纪律委员</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-indigo-50 border-indigo-200">
                            <div className="font-bold text-indigo-800 mb-1">🥈 副委级</div>
                            <div className="text-gray-700">文娱委员、劳动委员、体育委员、宣传委员</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-purple-50 border-purple-200">
                            <div className="font-bold text-purple-800 mb-1">📚 正科级</div>
                            <div className="text-gray-700">班主任科目课代表（如语文/数学）</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-pink-50 border-pink-200">
                            <div className="font-bold text-pink-800 mb-1">📖 副科级</div>
                            <div className="text-gray-700">其他各科目课代表</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-green-50 border-green-200">
                            <div className="font-bold text-green-800 mb-1">👥 正组级</div>
                            <div className="text-gray-700">各组组长</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-teal-50 border-teal-200">
                            <div className="font-bold text-teal-800 mb-1">🔍 副组级</div>
                            <div className="text-gray-700">各管理员、卫生监督长、眼保健操检查长</div>
                        </div>
                        <div className="border rounded-lg p-3 bg-gray-50 border-gray-200 md:col-span-2">
                            <div className="font-bold text-gray-800 mb-1">🌱 普通成员</div>
                            <div className="text-gray-700">灯光师、风扇小管家、黑板美容师、电脑小能手、体温计量员、体温登记员、黑板报创作者</div>
                        </div>
                    </div>
                  </section>

                  {/* 3. 晋升条件表 */}
                  <section>
                    <h4 className="text-lg font-bold text-gray-800 mb-2 border-b pb-1">📈 晋升条件速查</h4>
                    <p className="text-sm text-gray-600 mb-3">
                        <span className="bg-blue-100 text-blue-800 px-1 rounded text-xs font-bold mr-1">ℹ️ 说明</span>
                        晋升需要同时满足<strong>所有条件</strong>。每个月度结算时，系统会自动评估你的能力。如果达标，你将自动晋升到下一职级！
                    </p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-xs text-left border-collapse border border-gray-200">
                        <thead className="bg-gray-100 font-bold text-gray-700">
                          <tr>
                            <th className="px-3 py-2 border border-gray-200">目标职级</th>
                            <th className="px-3 py-2 border border-gray-200">能力要求 (组织/沟通/责任)</th>
                            <th className="px-3 py-2 border border-gray-200">人际关系 (支持度/信任度)</th>
                            <th className="px-3 py-2 border border-gray-200">特殊条件</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          <tr className="hover:bg-gray-50">
                            <td className="px-3 py-2 border border-gray-200 font-semibold text-gray-800">副组级</td>
                            <td className="px-3 py-2 border border-gray-200">任一项能力 <span className="text-blue-600 font-bold">≥40</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥35</span> / 信任 <span className="text-purple-600 font-bold">≥45</span></td>
                            <td className="px-3 py-2 border border-gray-200 text-gray-500">无</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-3 py-2 border border-gray-200 font-semibold text-gray-800">正组级</td>
                            <td className="px-3 py-2 border border-gray-200">任一项能力 <span className="text-blue-600 font-bold">≥65</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥55</span> / 信任 <span className="text-purple-600 font-bold">≥55</span></td>
                            <td className="px-3 py-2 border border-gray-200">担任副组级满2个月</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-3 py-2 border border-gray-200 font-semibold text-gray-800">副科级</td>
                            <td className="px-3 py-2 border border-gray-200">组织能力 <span className="text-blue-600 font-bold">≥75</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥45</span> / 信任 <span className="text-purple-600 font-bold">≥65</span></td>
                            <td className="px-3 py-2 border border-gray-200">学业成绩大于等于80</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-3 py-2 border border-gray-200 font-semibold text-gray-800">正科级</td>
                            <td className="px-3 py-2 border border-gray-200">沟通能力 <span className="text-blue-600 font-bold">≥75</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥55</span> / 信任 <span className="text-purple-600 font-bold">≥75</span></td>
                            <td className="px-3 py-2 border border-gray-200">无教学事故</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-3 py-2 border border-gray-200 font-semibold text-gray-800">副委级</td>
                            <td className="px-3 py-2 border border-gray-200">责任感 <span className="text-blue-600 font-bold">≥75</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥65</span> / 信任 <span className="text-purple-600 font-bold">≥75</span></td>
                            <td className="px-3 py-2 border border-gray-200">组织过大型活动</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-3 py-2 border border-gray-200 font-semibold text-gray-800">正委级</td>
                            <td className="px-3 py-2 border border-gray-200">组织能力 <span className="text-blue-600 font-bold">≥85</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥75</span> / 信任 <span className="text-purple-600 font-bold">≥85</span></td>
                            <td className="px-3 py-2 border border-gray-200">获“优秀班干部”称号</td>
                          </tr>
                          <tr className="hover:bg-gray-50 bg-yellow-50">
                            <td className="px-3 py-2 border border-gray-200 font-semibold text-gray-800">副班级</td>
                            <td className="px-3 py-2 border border-gray-200">三项能力均 <span className="text-blue-600 font-bold">≥85</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥85</span> / 信任 <span className="text-purple-600 font-bold">≥92</span></td>
                            <td className="px-3 py-2 border border-gray-200">获校级表彰，无违纪</td>
                          </tr>
                          <tr className="hover:bg-gray-50 bg-orange-50 border-2 border-orange-200">
                            <td className="px-3 py-2 border border-gray-200 font-bold text-orange-700">🏆 正班级</td>
                            <td className="px-3 py-2 border border-gray-200">三项能力均 <span className="text-blue-600 font-bold">≥95</span></td>
                            <td className="px-3 py-2 border border-gray-200">支持 <span className="text-green-600 font-bold">≥95</span> / 信任 <span className="text-purple-600 font-bold">≥98</span></td>
                            <td className="px-3 py-2 border border-gray-200 font-medium">全班投票通过率≥80%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>

                  {/* 4. 失败条件 */}
                  <section>
                    <h4 className="text-lg font-bold text-gray-800 mb-2 border-b pb-1">💀 失败/退出条件</h4>
                    <ul className="text-sm text-gray-600 list-disc pl-4 space-y-1">
                      <li><span className="font-bold">精力耗尽</span>: 精力值归零（累倒请假）。</li>
                      <li><span className="font-bold">成绩滑坡</span>: 连续2次大考排名大幅下降。</li>
                      <li><span className="font-bold">信任危机</span>: 班主任信任度≤10 且 同学支持度≤20。</li>
                      <li><span className="font-bold">严重违纪</span>: 被记过或撤职。</li>
                    </ul>
                  </section>
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors shadow-sm"
                    onClick={onClose}
                  >
                    明白了，开始奋斗！
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
