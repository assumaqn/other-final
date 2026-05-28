function StatCard({ stat }) {
  return (
    <div className="rounded-xl border bg-card  shadow p-5 flex items-start gap-4">
      <div className="rounded-full grid item-center justify-center  p-3 bg-slate-300 ">
        {stat.icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider">{stat.title}</p>
        <p className=" text-3xl mt-1 leading-none">{stat.number}</p>
      </div>
    </div>
  );
}

export default StatCard;
