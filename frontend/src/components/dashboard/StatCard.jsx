
function StatCard({ title, value, change, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-500/10 text-blue-400",
    green: "bg-emerald-500/10 text-emerald-400",
    purple: "bg-purple-500/10 text-purple-400",
    orange: "bg-orange-500/10 text-orange-400"
  };

  return (
    <div className="bg-[#111C30] border border-white/[0.08]
      rounded-2xl p-5 hover:border-blue-500/30
      transition duration-300">

      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <h3 className="text-white text-3xl font-bold mt-3">
            {value}
          </h3>
        </div>

        <div className={`w-11 h-11 rounded-xl flex
          items-center justify-center ${colors[color]}`}>
          <Icon size={21} />
        </div>
      </div>

      {change && (
        <p className="text-xs text-gray-500 mt-4">
          <span className="text-emerald-400 font-semibold">
            {change}
          </span>
          {" "}compared to last month
        </p>
      )}
    </div>
  );
}

export default StatCard;
