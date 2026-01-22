export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-2xl font-bold mb-6">角色档案</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
             <h3 className="text-lg font-semibold mb-4">基本信息</h3>
             {/* Info content */}
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">能力雷达图</h3>
            {/* Chart placeholder */}
            <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-400">
              Chart Area
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
